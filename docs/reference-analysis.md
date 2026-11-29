# Reference Analysis: ladies.de

Research was performed on the publicly accessible homepage and `/sex-anzeigen` on 21 November 2026. This is a layout and interaction study only. Nachtkarte is an independent fictional project, is not affiliated with Ladies.de, and does not reuse its logo, copy, or photography.

## Observed Homepage

- First visit shows a large cookie/privacy preferences dialog and a separate 18+ confirmation. The consent interface offers essential, analytics/statistics, and map-service choices, plus accept-selected and accept-all actions.
- The header is location-led: a prominent all-caps prompt, a place/postcode field, a primary search action, and an accessibility toggle. The logo sits toward the left.
- The page starts with a free-account promotion and account/login link, followed by an H1 and explanatory paragraph.
- The next visible feature is a branded editorial/featured carousel, followed by promotional panels, a mobile-use panel, and a collection of city-image links.
- Lower content includes dense city/category link columns and a final call to action. Legal and privacy links are present in the footer.

## Observed Listings Page

- A dark blue navigation bar has a left-aligned logo, Home / Anzeigen / News / Mehr links, a short reassurance line, then utility links for Suche, Merkzettel, gespeicherte Suchen, and Anmelden.
- A location strip sits below the nav. Its first field is city/region/postcode, with additional region-address and radius controls.
- Four prominent filter groups are shown: Rubriken, Merkmale, Service, and Kontakt. A save-search action is nearby.
- A breadcrumb precedes the result count. Grid/list view links, page selection, and previous/next pagination are visible. The page uses a restrained light-gray background with compact, dense controls.

## Reconstruction Decisions

- Preserve the hierarchy, location-first search, dark masthead, orange action color, compact filter controls, result metadata, image-led cards, and city discovery.
- Use a distinct fictional brand, fictional adult profiles (all represented as adults), neutral non-explicit descriptions, and licensed Unsplash stock photographs as replacements. No original site assets or claims of affiliation are included.
- Mobile behavior was not conclusively observable in this browser session. The implementation therefore uses conventional responsive transformations: collapsed navigation, stacked location search, horizontally scrollable filter chips, and a one-column card list on narrow screens.
- Auth, posting, saved items, and dashboard state are frontend simulations persisted in LocalStorage; there is no server or account verification.