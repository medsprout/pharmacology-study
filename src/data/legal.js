// Owner and legal details shown across the site. Edit these values only: every legal page,
// the footer and the copyright notice read from here.
//
// `owner` is the name that holds the rights. It is "MedSprout" until the owner provides a
// legal (personal or company) name to show instead.
// `contact` is where rights holders and users can reach the owner. Leave it null to fall
// back to the project's public issue tracker.
export const LEGAL = {
  product: "MedSprout",
  owner: "MedSprout",
  year: 2026,
  updated: "15 December 2026",
  contact: null,
  issues: "https://github.com/medsprout/pharmacology-study/issues",
};

export const COPYRIGHT = `© ${LEGAL.year} ${LEGAL.product}. All rights reserved.`;

export const LEGAL_DOCS = [
  { id: "terms", title: "Terms of Use" },
  { id: "copyright", title: "Copyright notice" },
  { id: "ip", title: "Intellectual property policy" },
  { id: "privacy", title: "Privacy notice" },
  { id: "licenses", title: "Credits and licences" },
];
