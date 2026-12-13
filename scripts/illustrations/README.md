# The Atelier Editions

Four original digital collages for SS Code Hub’s **What we build** collection. The existing hero painting is not modified by this pipeline.

| Plate | Studio edition | Source reproduction | Inserted object |
|---|---|---|---|
| I | The Webmaker | [Court Lady Pouring Wine, c. 1760 — Cleveland Museum of Art, 2013.348.a](https://www.clevelandart.org/art/2013.348.a) | Laptop with a perspective-drawn keyboard and stippled lid, behind the original wrist and fingertips |
| II | The Messenger | [Portrait of a Princess, 17th–18th century — Art Institute of Chicago, 1929.890](https://www.artic.edu/artworks/3999/portrait-of-a-princess) | Twin-camera handset fitted to the painted grip |
| III | The Listener | [An African lyre player, c. 1640–60 — Cleveland Museum of Art, 2013.289.a](https://www.clevelandart.org/art/2013.289.a) | Fitted monitoring headphones, a speaking boom and a pointillist voice trace; the lyre is retained |
| IV | The Bookkeeper | [A Mughal courtier, c. 1575 — Cleveland Museum of Art, 2013.294](https://www.clevelandart.org/art/2013.294) | Portable receipt printer with three perspective-matched faces, a thermal paper ticket and registered finger masks |

The museum reproductions are open access (CC0). The devices, cutout arrangements, masks, grounds and printed details are contemporary adaptations, not part of the historical artworks. The website includes source titles, dates, accession numbers and links in its print room.

## Rendering

The Next.js app serves committed WebP files; **Python is not a production dependency**. To reproduce the assets, install Pillow, NumPy and opencv-python-headless in an isolated Python environment, then run `python3 scripts/illustrations/build-folios.py` from the project root. `--cache` optionally selects a source-image cache directory.

The script downloads the four museum reproductions, traces the figure edges, draws the devices in perspective, places original fingers over their surfaces, and exports the studio prints. The source studies use the same registration and scale, on a neutral mounting-paper ground. The wipe and magnification controls use identical transforms on both layers.

## Integration

- `public/art/folios/`: final editions, registered archive details and collage fragments.
- `src/lib/folios.ts`: alt text, artist’s notes, credits, landing-page mapping.
- `src/lib/folio-previews.ts`: small colour-matched previews generated from the final files.
- `src/components/folio/`: accessible print room, full/detail proofing and caption controls.
- `src/components/sections/services.tsx`: image-led service catalogue.

No third-party art or image API is called by a visitor’s browser. Reference images from Contra Labs are not included in the site.
