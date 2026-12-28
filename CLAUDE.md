# Native Nomad Lab website

Website for Native Nomad Lab (NNL), an independent perfumery, education and experimentation space in Al Seef, Dubai, founded by Mouza Al Mehairi. Justin builds it; Mouza is the client.

The client's brief is `NNL_Website_Brief- final.pdf` (11 pages). Read it before changing content or design. **Follow what she says: she is the client.** Where the brief is silent, keep the existing site's choices.

## The live site now: the pre-opening landing page

Since 28 December 2026 the published site is one landing page in each language, plus Privacy and the not-found page. Its wording and photos come from the landing page Justin supplied (`nnl-landing`).
- Copy: `content/landing.ts`. Sections: `components/landing.tsx`. Form: `components/waitlist-form.tsx` (sends to `/api/join`). Photos: `public/img/landing/`, those files only, no AI photos.
- Order: Loader, Hero (pearl ground, no photo; the wordmark above the headline, the NNL mark in the navbar), five offer cards (Roasted), About with three tall photos, Opening 03 / 2027 (Roasted), Waitlist and contact, Footer (Charcoal).
- The four marks sit small under the hero buttons, under 03 / 2027 and in the footer; a short Caramel line sits under the About heading.
- **No olive green:** Charcoal `#222014` is used only as the footer's ground, as in the supplied page (Justin asked for it there). Other dark grounds, bars and the loader are Roasted. The footer is the small ivory wordmark, the four marks and one line, centred.
- The orange buttons here say "Join the waitlist" and "Waitlist".
- The full site as it last ran (navbar, cart, shop, courses, calendar and all pages) is saved on the branch `full-site` (commit `64a46ba`, also on GitHub). Don't change that branch.
- The full site is also online for Mouza at `https://justindiango-hype.github.io/native-nomad-lab/full-site/`, from the branch `full-site-preview`: the same site with Roasted in place of the olive green. The Pages workflow on `main` builds both, so after changing that branch, run the workflow again.
- The full site below (courses, shop, cart, calendar and the rest) is hidden for Phase 2, not deleted: its routes are in `app/[lang]/_phase2/` and `home.tsx` there says how to bring it back.
- The project lives in `~/Projects/Native Nomad Lab`, outside iCloud. Don't move it back into Documents or Desktop: iCloud offloads its files, which breaks builds and Git.

## Phase

We are in **Phase 1: the pre-opening landing page**, plus placeholder pages for the full site. Booking, payments, member login, the real shop and a way for her team to edit everything on the site (including uploading Instagram posts) are Phase 2. Placeholders must read as real content that can be swapped later (sample dates, prices, policy text), never "to follow", "coming soon", "sample" or "draft".

## Rules from Justin (always apply)

- **English and Arabic together.** Every change to English goes into Arabic in the same pass, without asking. Arabic is RTL, on its own URLs (`/en/`, `/ar/`), uses Arabic-Indic digits, and never gets letter-spacing or uppercase.
- **No AI slop.** Never use: tags or pills (except the "I am curious about" choices in the waitlist form, which Justin asked for: Dune, Roasted once chosen), excessive italics, Instrument Serif, negative letter-spacing, over-detailed UI, too many dividers, extra colour shades and opacities, bordered containers (except the brief's Dune hairline cards with four-dot corners), detailed diagrams, verbose or redundant text, code breadcrumbs, section numbers, eyebrows, dithering, ASCII images, squircles, mono fonts, ALL CAPS subtitles, gradient backgrounds, periods at the end of titles.
- **Wording:** use her words from the brief where she has them. Sentence case for section headings and buttons. Names of courses, events, programmes, packages, products and services are in Title Case wherever they appear as a title ("Introduction to Technical Perfumery", "Fragrance Exhibition", "Bergamot Oil"). Small spaced capitals only for nav and small labels, as the brief specifies.
- **No black text.** Text is Roasted `#5B493B`; Charcoal `#222014` is used only for the footer's ground: elsewhere Justin sees it as olive green. Logos are Caramel gold, except the ivory footer wordmark.
- **Orange `#B65A2E` is for Book and the one main action only.** The orange button says "Book". Secondary steps use the quiet ivory button.
- **One edge:** logos, headings, text, form and buttons share the same visible edge, right in Arabic. Large headings are pulled back by their first letter's side space ("One edge down the page" in `app/globals.css`): if a heading's first letter changes, adjust its value.
- **Card titles stay on one line**, sized to their card. **Phone spacing** (end of `app/globals.css`): 40px side margins, 64px clear above and below each section's content, 48px between cards. In every photo card the photo and the words share one inset (20px on phones, 16–22px wider), so the words line up with the photo's edges, with the same space under the last line.
- **Every section fills at least one full screen**, on every device. Mobile must look as good as desktop. Buttons stay small with negative space, never full width on phones.
- **Motion stays gentle:** fades only. Keep the loading screen (her four wall shapes lighting up, then blurring into the hero) on every arrival and reload of the homepage, not when coming back to it from another page of the site and the word-by-word blur-in on headings. No tilt, hover zoom, parallax or draw-in animations.
- **Don't touch the hero** unless asked; Justin is happy with it.
- **Don't end replies with suggestions** or "want me to…" offers. Ask a closing question only when the decision is genuinely Justin's.
- **Commit and push only when asked.** Repo: `github.com/justindiango-hype/native-nomad-lab` (private), branch `main`. The saved GitHub login on this Mac works for that account.
- Verify changes yourself in the built-in browser (desktop and phone, English and Arabic) before reporting.

## Brand

- Palette: Sand `#E9DDCD`, Dune `#CCC0A6`, Pebble `#AAA798` (muted text on dark, disabled, hairlines), Caramel `#BB9E6C`, Roasted `#5B493B`, Charcoal `#222014`, Ivory `#F4EEE3`, Burnt Orange `#B65A2E`, Grey-blue `#7C93A4` (hover and small markers only).
- Fonts: headings use the closest free matches to her brand fonts, Lexend Exa (for Grange Light Extended) and Noto Naskh Arabic (for Courier New's Arabic). Body text is Readex Pro, Lexend's sister family with Arabic. Her real fonts are on Adobe Fonts: set `NEXT_PUBLIC_ADOBE_FONTS_KIT` to her web project ID and headings switch to Grange and Courier New.
- Logos are in `public/brand/` (`mark.png` is the NNL mark from her Instagram profile). Never retype the wordmark.
- Backgrounds: the animated pearl shader (`components/iridescence.tsx`, via `HeroBackdrop`) in pearl and roasted tones. Light and dark sections alternate down the page.

## Navigation and pages

- Hero header: NNL mark, the seven brief items (Courses, Membership Lab, Shop, Community, Services, Calendar, About), EN | AR, Cart, Book.
- Past the hero: a glass island showing the full NATIVE NOMAD LAB wordmark; clicking it opens the menu.
- Nav hover: the other links fade back and a small Caramel dot rises under the hovered link.
- Round back-to-top button with an up arrow, bottom right (bottom left in Arabic).
- Homepage order: Loader, Hero, What the Lab offers (on desktop three columns: the six choices, the chosen one's words, its framed photo; hover or click swaps them; phones stack choices, photo, words), Coming up (three events), About (roasted), Instagram, Sign-up, Visit (Sadu-style map), Footer.
- Section headings come from her brief: "What the Lab offers" is from her Services purpose line ("Present what the Lab offers"). Don't invent section names.
- Cards in a row line up: shared details such as date and place sit at the bottom of each card, so they align whatever the title length.
- Placeholder pages live in `app/[lang]/[slug]/` with content in `content/pages.ts` (including legal pages and checkout). Each starts with an arrow and "Home" (`components/back-home.tsx`), and most end in a next step (`forms` in that file): the sign-up with the page's interest chosen, or an enquiry form (on Services one form with a small switch between the services above it; each service block's orange Enquire opens it with that service chosen; also private sessions and contact).
- Courses shows the brief's four formats as cards (`courses` in `content/pages.ts`); Community shows the three programmes as cards (`community`). About is the intro, the founder on Roasted, then Visit (`about`, `AboutPage` in `components/sections.tsx`); the founder photo `public/img/founder.jpg` is a stand-in from her Al Seef set until her portrait arrives. Calendar has list and month views, a type filter, Book for Lab entries and Add to calendar (`content/calendar.ts`, `components/calendar-view.tsx`).
- The shop has categories, search and size options; each size is its own cart line (`content/shop.ts`). Its product photos in `public/img/shop/` are generated samples (Canva), to be replaced with her product shots.
- The six homepage entry points link to their pages. Membership Lab's Book cards land on that page's sign-up until booking exists.
- Page not found: `app/[lang]/404/`, copied to `out/404.html`, `out/en/404.html` and `out/ar/404.html` by `scripts/postbuild.mjs`.

## Where things are

- Copy for both languages: `content/copy.ts`. Pages: `content/pages.ts`. Sample shop products and prices: `content/shop.ts`.
- Cart: `components/cart.tsx` (localStorage, quantities, subtotal, checkout page; Pay now is disabled until Phase 2).
- Instagram: her saved posts in `public/img/ig/`. The live feed is `functions/api/instagram.ts`; it switches on with `INSTAGRAM_TOKEN` on Cloudflare plus `NEXT_PUBLIC_INSTAGRAM_LIVE=1`. We won't get access to her Instagram account: in Phase 2 her team uploads the posts themselves.
- Sign-up form: `components/join-form.tsx`, one question at a time (interests, name, email, language; no phone). Backend: `functions/api/join.ts` (Supabase + Resend; keys go on Cloudflare).
- Placeholder contact details: WhatsApp +971 55 366 5526, hours 9 AM to 9 PM (to confirm with Mouza).
- Raw photos are in `assets/` (not committed). Resized site photos are in `public/img/`.

## Build and check

- Static export: `npm run build` writes `out/`. Tests: `npm test` (12 tests).
- Clean rebuild: `rm -rf .next out && npm run build`.
- Preview: start `nnl-static` from `.claude/launch.json` (port 3055, serves `out/`). Add `?v=N` to bust the cache.
- `/api/*` routes are Cloudflare Pages Functions and don't run on the local preview.
- Preview for Mouza: GitHub Pages at `https://justindiango-hype.github.io/native-nomad-lab/`, built by `.github/workflows/pages.yml` on every push to `main` with `NEXT_PUBLIC_BASE_PATH=/native-nomad-lab`. Root paths in links, images and fetches go through `withBase` (`lib/base.ts`); the logo masks use the `--logotype` and `--mark` variables set in the layout. Forms and the Instagram feed can't work there (no `/api`).

## Still open (waiting on Mouza)

Final English and Arabic copy, the Arabic logo lockup, real photography, opening times, package details and lab rules, the exact map pin, a mailing tool account (Brevo or MailerLite), hosting and domain setup, and access to her Google Analytics (GA4) property. Analytics is GA4: set `NEXT_PUBLIC_GA_ID` to its measurement ID, and the Privacy page switches to its Google Analytics paragraph on its own.
