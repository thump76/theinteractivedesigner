// Clients and employers, shown as a type-only strip on the home page and
// marked up as an ItemList in the same page's schema. Keep the two in step:
// anything in the schema must be visible on the page.
//
// Names only, no logos: other firms' logos need their permission, and
// Google reads the text either way. Damien Hirst, Magnum and the Saatchi
// Gallery were eyestorm's artists and partners, not clients, so they stay off.
//
// kind: 'employer' (in-house) or 'client' (freelance and agency work).
export const clients = [
  { name: 'Which?', url: 'https://www.which.co.uk', kind: 'employer', years: '2018 to 2026' },
  { name: 'John Lewis', url: 'https://www.johnlewis.com', kind: 'employer', years: '2011 to 2017' },
  { name: 'Expedia', url: 'https://www.expedia.co.uk', kind: 'client', years: '2001 to 2006' },
  { name: 'PhotoBox', url: 'https://www.photobox.co.uk', kind: 'employer', years: '2006 to 2008' },
  { name: 'Ogilvy', url: 'https://www.ogilvy.com', kind: 'client', years: '2001 to 2006' },
  { name: 'M&C Saatchi', url: 'https://mcsaatchi.com', kind: 'client', years: '2001 to 2006' },
  { name: 'JWT', kind: 'client', years: '2001 to 2006' },
  { name: 'Phaidon', url: 'https://www.phaidon.com', kind: 'client', years: '2001 to 2006' },
  { name: 'Wallpaper*', url: 'https://www.wallpaper.com', kind: 'client', years: '2001 to 2006' },
  { name: 'Arcadia', kind: 'client', years: '2001 to 2006' },
  { name: 'WGSN', url: 'https://www.wgsn.com', kind: 'client', years: '2001 to 2006' },
  { name: 'LBi', kind: 'client', years: '2001 to 2006' },
  { name: 'Dare', kind: 'client', years: '2001 to 2006' },
  { name: 'Proximity', kind: 'client', years: '2001 to 2006' },
  { name: 'Dods', kind: 'employer', years: '2009 to 2010' },
  { name: 'Steak Media', kind: 'client', years: '2008 to 2009' },
  { name: 'eyestorm', kind: 'employer', years: '1999 to 2001' },
];
