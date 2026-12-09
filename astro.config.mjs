import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync, existsSync } from 'node:fs';

const site = 'https://theinteractivedesigner.co.uk';

// --- Sitemap lastmod -------------------------------------------------
// Posts, press and case studies: the `updated` or `date` in frontmatter.
// Index pages: the newest item they list. Hand-written pages (CV,
// services, apps, contact) get no lastmod rather than a made-up one.

const slugify = (s) =>
  s.normalize('NFKD').toLowerCase().replace(/[^\w\s-]/g, '').trim().replace(/[\s_]+/g, '-').replace(/-+/g, '-');

function frontmatterDates(dir, prefix) {
  const out = {};
  if (!existsSync(dir)) return out;
  for (const file of readdirSync(dir).filter((f) => f.endsWith('.md'))) {
    const text = readFileSync(`${dir}/${file}`, 'utf8');
    const fm = text.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
    const date = fm.match(/^updated:\s*['"]?([\d-]+)/m)?.[1] ?? fm.match(/^date:\s*['"]?([\d-]+)/m)?.[1];
    if (date) out[`${site}${prefix}${slugify(file.replace(/\.md$/, ''))}/`] = date;
  }
  return out;
}

// /work/ stays out of the sitemap (and is noindex) until a case study is live.
const hasPublishedWork = existsSync('src/content/work') &&
  readdirSync('src/content/work').some((f) =>
    f.endsWith('.md') && /^draft:\s*false/m.test(readFileSync(`src/content/work/${f}`, 'utf8')));

const newest = (dates) => Object.values(dates).sort().at(-1);
const posts = frontmatterDates('src/content/posts', '/');
const press = frontmatterDates('src/content/press', '/press/');
const work = frontmatterDates('src/content/work', '/work/');

const lastmods = {
  ...posts,
  ...press,
  ...work,
  [`${site}/`]: newest(posts),
  [`${site}/press/`]: newest(press),
  [`${site}/work/`]: newest(work),
};

export default defineConfig({
  site,
  integrations: [
    sitemap({
      filter: (page) => hasPublishedWork || page !== `${site}/work/`,
      serialize(item) {
        const lastmod = lastmods[item.url];
        if (lastmod) item.lastmod = new Date(lastmod).toISOString();
        return item;
      },
    }),
  ],
  markdown: {
    shikiConfig: { theme: 'github-light' },
  },
});
