# The Dog Friendly Guide

Madrid expanded to 39 places on 10 December 2026 with 18 direct Instagram confirmations and four venues confirmed by the Ficus group team. The eight previously excluded venues remain excluded, and Coco Social House remains pending confirmation. One address is listed per named venue or brand. BEIK BEIK’s calm-behaviour request, NUDES’ takeaway-only format, Mama Pottery Café’s indoor access and water bowls, and Jack’s Club’s small-dog confirmation are stated in the visible descriptions. The existing 17 Madrid entries and every other city remain unchanged. `madrid-additions-2026-12-10.json` records DM provenance, address and coordinate evidence, and real photograph sources. All 22 images were reviewed in the shared 4:5 card frame.

Static multi-page GitHub Pages website. Upload the contents of this folder to the root of the existing repository.

## Included

- `index.html` — page structure and editorial content
- `link-in-bio.html` — Instagram link-in-bio page
- `paris-guide.html` — editorial Paris city guide
- `paris-places.json` — canonical machine-readable catalogue for the Paris website and Flōq app
- `paris-map-google.html` — parallel Google Maps comparison; add a browser-restricted key in `google-maps-config.js` to activate it
- `maps-paris.html` — saved-map collection experience
- `styles.css` — responsive desktop/mobile design
- `script.js` — mobile menu and newsletter form feedback
- `guide.js` — guide filters and save buttons
- `assets/` — local photography used by the page

The newsletter form currently confirms submissions in the browser. Connect it to your preferred email platform when ready.

## Paris catalogue sync

The Flōq app should use `paris-places.json` as the canonical list of Paris recommendations. The catalogue contains the stable place key, name, category, area, editorial description, Instagram URL, Maps URL and image list for every place shown by the Paris guide.

Repository: `https://github.com/byfloq/thedogfriendlyguide`

Production catalogue: `https://thedogfriendlyguide.com/paris-places.json`

Update the catalogue whenever a Paris recommendation is added, removed or edited so the website and app remain aligned.

## Café photography

Paris café galleries were visually reviewed on 2 October 2026 at 1280px desktop and 390px mobile widths. All 14 cafés and all 42 selected slides were checked, including carousel navigation.

Use complete, clear photographs from the existing source collection rather than cropped social-media thumbnails. Review each image in the actual 4:5 card frame, including its focal point, before adding it. Do not add filler just to reach three slides. Keep the gallery arrays in `city-guide.js` and `paris-places.json` in sync, and update the descriptive alt text when replacing a photo.

The approved third photographs for Mardi and WHITE Coffee were added after a desktop/mobile card review:

- `assets/places/mardi-interior-approved.jpg` — interior, published by [Architectural Digest](https://www.admagazine.com/articulos/paris-cafes-tres-chic-que-no-te-puedes-perder), credited “Cortesía Mardi”.
- `assets/places/white-marais-coffee-selection.jpg` — coffee bags, from [WHITE Coffee’s official Marais gallery](https://cafes.white-coffee.com/en/restaurant-coffee-shop/rue-vieille-du-temple-paris-4/).

## Restaurant, hotel and dog-shop photography

On 2 October 2026, all 45 gallery slides across five restaurants, two hotels and eight dog shops were reviewed at 1280px desktop and 390px mobile widths. Paris cards share a native image element with a 4:5 cover frame and individually reviewed focal points. Each remaining place retains three photos. The catalogue contains 29 places; removed recommendations are also removed from route suggestions.

Replacement photo sources:

- `griffon-dining-room.jpg` and `griffon-interior-sign.jpg`: [Griffon official gallery](https://griffon.paris/), source files `DSC_0458-scaled-e1678733150410.jpg` and `Diapo-1.png`.
- `cafe-charlot-vintage-sign.jpg`: [Café Charlot official website](https://www.lecharlot-paris.com/en/), `img_8894-550x550.jpg`.
- `hoy-guest-room.jpg`: [HOY official room gallery](https://www.hoyparis.com/hotel), Sophia van den Hoek / @un_fold_ed (8).
- `cayu-knitwear-dog.jpg`: [CAYU official journal](https://www.cayucanidesclub.com/blogs/infos/cayu-canides-club-le-dog-cafe-et-boutique-incontournable-de-paris-19e), `Home_495b58d0-67b9-4647-a51e-009bf756269d.jpg`.
- `cayu-window-accessories.jpg` and `cayu-patterned-collar.jpg`: [CAYU official collection](https://www.cayucanidesclub.com/), `787E762F-CF9C-4E4E-B39E-88F381F15B0A.jpg` and `FullSizeRender_7be07d1b-419e-4afc-bbb1-3fee8b1d813a.jpg`.
- `parisien-colourful-interior.jpg`: [Lump, Parisien Tête de Chien](https://www.lumpmedia.fr/lieux/parisien-tete-de-chien-tiers-lieu-dog-friendly-paris17), Canelle & Paupiette, `IMG_4231.jpg`.

## Barcelona restoration and photography

Restored the eight existing Barcelona recommendations on 2 October 2026: Mono Café, El Tribut, Les Filles, Jaç Hi-Fi Café, Grand Hyatt Barcelona, Onis Coffee, LOT Roasters and M.A.M.I. Café. Each has three locally hosted WebP photographs, a consistent 4:5 frame, descriptive alt text and reviewed focal points. No venues were invented or added to the recovered selection.

`barcelona-places.json` records the selection, image paths, original source filenames and source pages. Keep it aligned with the static cards in `barcelona-guide.html` and the photo descriptions/positions in `city-guide.js`. Existing first photographs are retained for Mono, El Tribut, Les Filles, Hyatt and LOT. M.A.M.I.’s existing drinks and breakfast photos are retained; the DJ detail comes from its official carousel. Jaç uses the project designer’s gallery, Onis uses In & Out Barcelona’s venue feature, and the remaining additions use official venue websites or Instagram posts.

All 24 slides were visually reviewed in desktop (1280px) and mobile (390px) layouts. Images are at most 1600px, never upscaled, and total approximately 3.3 MiB across all eight galleries. Checked category and area filters, carousel navigation and favourite persistence. Barcelona is available in the homepage city selector and indexed in the sitemap.

## Madrid, London and Berlin restoration

On 2 October 2026, restored the existing eight Madrid, four London and seven Berlin recommendations to the homepage city selector. These recovered collections have one existing principal photograph per venue. They do not pretend to have three-image galleries. All 19 originals are locally hosted WebP assets, reviewed at desktop and mobile sizes in the shared 4:5 frame. Sources and descriptive subjects are recorded in the city photography JSON files. Goodlyfe’s former generic Unsplash photo was replaced with the real storefront photograph from https://thegoodlyfe.de/assets/storefront-entry-CB3TXolt.jpg. Existing place selections and London’s district filters/map remain available.

## Place recommendations and business introductions

The footer section below each city’s recommendations mirrors the app’s `src/components/PlaceSuggestion.tsx`: visitor and business entry points, prefilled city, place name and Instagram, an optional note, plus website/contact email/dog policy for businesses. Both links lead to `submit.html`, with their mode and city in the query string.

The website continues to use its existing email delivery channel (`byfloq@gmail.com`), without requiring an account. `place-submission.js` prepares an encoded email draft; the visitor must send it from their mail application. It does not claim the suggestion was received, insert into the app’s Supabase review queue, or send mail automatically. The shared app review queue remains a separate integration requiring a decision on web sign-in.

Validation covers Instagram handles/profile links, required trimmed fields, business-only fields and email/URL formats. Verified both modes, city prefill, hidden-field exclusion and email payload encoding without sending any messages.

## Shared app and website selection

`mobile-catalogue.v1.json` is now the editorial source of truth for both clients.
Edit its selection explicitly when approving places. Publication validates it,
then `scripts/align-website-catalogue.py _site` renders every city guide, homepage
city count/highlight and the public park directory from that exact selection.
`check-catalogue-alignment.py _site` blocks publication on a place-ID mismatch.

The full 1,503-record `parks-catalogue.v1.json` and legacy guide HTML remain in
this source repository for recovery and future curation. Only selected parks
are copied into the published park JSON. Additional legacy cards are not rendered.
`scripts/import-legacy-website-catalogue.py` preserves the former importer for
reference; it is not part of publication. Do not run it to approve new places.

Local QA: copy this repository into a separate preview directory, then run the
alignment and check scripts with that directory as their argument. Never run
alignment against the source checkout: it deliberately refuses that operation.

## Berlin additions — 25 November 2026

Added 17 physical-location entries from the requested Berlin selection, including
separate active branches of Studio Natura, Lucy’s and ACID. Zacharias Tagesbar
is distinct from the existing Kaffeebar. The duplicate 25hours link produces one
hotel entry. Studio Natura’s announced Alte Schönhauser branch is not published
while it remains marked coming soon.

The shared catalogue supplies the app, website and map. Existing place IDs,
records, park selection and other cities are preserved. Each new location has
an address-matched OpenStreetMap pin and one visually reviewed, locally hosted
WebP photograph. No additional images are added to imply a larger gallery.
Photo subjects, original source pages, credits and coordinate evidence are in
`berlin-additions-2026-11-25.json`. The catalogue’s optional `imageAlt` provides
descriptive alternative text in generated city cards. Specific dog amenities
are marked only where confirmed; no visit by Coco is implied.


## Vienna — 6 December 2026

Vienna is published through the existing shared catalogue, with SiL, Puro, Hafi Books + Coffee, Mi’s Booknook, Birbs Bagel & Matcha, Cosmotheca Vienna and Hotel MOTTO. All seven venues confirmed dog access directly by Instagram DM. Detailed conditions remain in each entry; inclusion does not imply a Coco visit.

The responsive guide, homepage chooser, all-city directory, sitemap and shared web/app map include Vienna. Venue addresses were checked against public business sources and OpenStreetMap address points. The municipal map boundary is OpenStreetMap relation 109166. Source pages and photo credits are recorded in `vienna-sources-20261206.json`.

The installed app already refreshes `mobile-catalogue.v1.json` on launch and when returning to the foreground; this content publication does not require a new TestFlight binary. Its existing parser was checked against the new city and all seven entries. Native distance calculations retain their existing handling of new cities with unbundled coordinate rules.

Vienna expanded to 17 places with the ten additional venues approved on 6 December: Sophie7, Hotel Zeitgeist Vienna, Cucina Itameshi, Maka Ramen, Wildkaffee Vienna, Café Exchange, Kaffätscherl, Duft & Kultur, Ali Juus and Kaffee Alt Wien. Each has a visually reviewed photograph and an address-matched map pin. Sophie7 and Hotel Zeitgeist are separate locations confirmed by the same team. Published Hotel Zeitgeist house rules supplement the DM; its advance registration, charges and breed restrictions are retained. The shared catalogue updates desktop, mobile and the installed app without a binary release.

Vienna expanded to 55 address-specific places on 10 December 2026, adding 38 entries from directly confirmed dog-friendly replies. The shared catalogue serves desktop, mobile and the app. Schani’s group-wide confirmation covers six Vienna hotels; Chasen Brew has three Vienna branches. Small Batch and Collina am Berg are excluded because they explicitly asked not to be listed. Beef & Glory is an independent editorial listing with its small-dog/table-fit restriction; no collaboration is implied. Gerstner refers only to Palais Todesco, never Schönbrunn. No unconfirmed Habyt, Mini Mayr or Josua listing is added. Detailed dog conditions and photo/address provenance are retained in the catalogue and vienna-sources-20261210.json.
