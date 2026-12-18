# Binaa Real Estate

Demo website for Binaa Real Estate (Instagram: binaa.realestate), a real estate developer in Saida.
Static site, no build step: open `index.html` or deploy the folder as it is (Vercel: framework "Other", no build command).

Built on the Serop Kizirian Development engine (same routing, forms, shortlist, map, Arabic and English),
with a design of its own drawn from Binaa's posts.

## What is real and what is a placeholder

Real, taken from Binaa's Instagram profile and project announcement:

- Project **Binaa 46, 47** in Majdelyoun, next to Zaydaniyeh. Sizes: 3 bed and 3 bed + maid. Starting from $180,000. Bookings open.
- Phones 71 050 444 and 07 722 078, Instagram handle, "Real estate development", Saida, "By Rabih Charife".
- The campaign lines used as headlines (Upgrade your living standard, From blueprint to reality,
  Give your dreams a destination, A home that grows with you, Designed for those who see beyond the ordinary,
  Ready for your dream home?).
- Every picture: cropped from their own posts, cleaned of the post text and enlarged.

Placeholders to replace or confirm with the client:

- The two project cards marked **Sample** (`sample: true` in `assets/js/data.js`). Delete them or fill them in.
- The logo mark is redrawn by hand as an SVG. Swap in the original logo file when they send it.
- The mobile number is assumed to be the WhatsApp line.
- The map pin for Majdelyoun is approximate, and the Google Maps link searches for "Majdelyoun, Lebanon".
- The Arabic spelling of Zaydaniyeh (الزيدانية). The owner's name is kept in Latin letters in Arabic.
- The three "highlights" on the project page describe what the render shows, not a specification.
- The building drawing on the Booking page is an illustration, not the real elevation.
- Pictures are enlarged from Instagram, so they are soft at large sizes. Ask for the original renders:
  drop them into `assets/media/` under the same file names and nothing else needs to change.

## Files

- `index.html` the page: Home, Projects, Project, Booking, About, Contact
- `assets/css/site.css` the design
- `assets/js/data.js` pictures, projects and contact details (edit this to change content)
- `assets/js/i18n.js` the Arabic dictionary
- `assets/js/site.js` the engine
- `assets/fonts/` Poppins, Cinzel and Alexandria, self-hosted
- `assets/media/` pictures (`name.webp` and a smaller `name-900.webp`)

## Adding a project

Copy the first entry in `BN_PROJECTS` in `assets/js/data.js`, change the `slug`, texts and picture ids, and set
`status` to "Now booking", "Coming soon" or "Delivered". Add the new English strings to `assets/js/i18n.js` with their Arabic.

## Animations

- Opening intro, once per visit: the tower rises, the three stripes sweep in, BINAA and بناء slide out, the roofline draws, the curtain lifts.
- Hero: four pictures with four campaign headlines that change together.
- "From blueprint to reality": a paint roller turns the pencil drawing into the render as you scroll.
- Rooflines that draw themselves over the project cards, section reveals, a pulsing map pin, the floors lighting up on the Booking page.
- All of it is switched off for visitors who ask their device for reduced motion.
