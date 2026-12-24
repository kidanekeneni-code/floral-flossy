# Floral Flossy — GitHub push phases

Repo: kidanekeneni-code/floral-flossy (public, main). $0, no deploy without Keneni's yes.

## Phase 1 — done
- `README.md` — reference checklist + build plan (commit 256e9cc)

## Phase 2 — Preloader + nav + hero
- `index.html` (hero + preloader + pill nav markup)
- `styles.css` (tokens, preloader, grass, nav, hero)
- `app.js` (grass SVG, preloader counter/curtain, nav indicator, pot choice)

## Phase 3 — Product cards + Monstera detail overlay
- `index.html` (scrolling rail, 5 plants + Monstera, overlay sheet)
- `styles.css` (rail/cards/badges, overlay, care callouts, qty)
- `app.js` (drag/wheel/arrows, overlay open/close/Esc/focus, quantity, toast)

## Phase 4 — Feature/about + how to order + contact
- `index.html` (dark-green feature, footer/contact)
- `styles.css` (feature grid, huge arch plant, footer)

## Phase 5 — Animation/transition polish + responsive check
- `styles.css` (reveal fade, parallax layers, mobile pill nav, bottom-sheet overlay, reduced motion)
- `app.js` (scroll reveal, parallax rAF, scrollspy)
- `docs/ai-help.md` (Gemini + ChatGPT + AI Studio timing notes)
- `PHASES.md` (this file)

## Phase 6 — Cursor-responsive grass
- `grass.js` (Canvas 2D, 3 layers, individual blades bend away from cursor
  within 110px, spring k60/90/130 c7/9/11, wind, touch release,
  reduced-motion still; numbers from Claude in `docs/ai-help.md`)
- `index.html` (load `grass.js` after `app.js`)
- `styles.css` (canvas grass layer, SVG fallback hidden when live,
  hero grass 160px mobile / 220px ≥700px)

Note: phases 2–5 currently live in the same three files, so each push
commits the current `index.html` / `styles.css` / `app.js` with the phase
message above, in order. No invented stats/ratings/sections.
Card prices other than Monstera 1899 are placeholders to confirm.

## Phase 7 — Photo-meadow rebuild (contrast-live.md)
- Grass is now a free photo meadow (Pexels 31961210: wildflowers, clover,
  depth of field), two back mounds + front layer occluding pot bases.
  Drawn canvas blades only in preloader strip; `grass.js` removed.
  Subtle lerped cursor displacement (±7px) on front photo layer only —
  live showed no cursor bend, so this is optional feel, not fidelity.
- Hero cream-pale-lime glow, logo pill left / nav right, italic serif +
  bold grotesque headline, See the plants, tall plants 52–68vh in meadow.
- Dark marquee, 3 square white featured cards 001–003 hairlines,
  manifesto sticky calathea (Pexels 9860593) leaf zoom to black,
  wild indoors moss/fog, Trending cream rounded-top rail 8 cards with
  green diagonal panels, overlay morph-ish FLIP + blurred backdrop +
  annotation pills + qty + Buy/Ask + prev/next + notch,
  footer Take one home + mint WhatsApp + giant mint wordmark in meadow.
- Sources: Pexels 31961210/9860593/2123482/1084199; Unsplash
  photo-1614594975525, 1520412099551, 1584589167171, 1614594895304,
  1545241047, 1611211232932. No live/reference assets hotlinked/copied.
- Monstera 1899 kept; other prices placeholders (labelled in overlay).
- Tested local: node --check OK, HTTP 200, headless 1440/390 screenshots
  (local-image copy; sandbox Chrome cannot load external photos),
  DOM test cards 8 / featured 3 / overlay Monstera 1,899 qty/next/close /
  rail scrollable / no horizontal overflow. Not pushed/deployed.

## Phase 8 — Hero beautify to reference screenshot
- Keneni: original hero much better, ours ugly (faint rectangles,
  snake/arch). Rebuilt hero only: dark-green logo/nav pills (Home
  active), centre italic-serif + bold-sans headline with italic
  "pots", WhatsApp subcopy, dark "See the plants" pill.
- Clean transparent cutouts made locally from free Pexels photos
  (no live assets copied): banana Pexels 29012623 left in white
  ribbed pot (pot recoloured from black), bonsai Pexels 1382195
  centre in shallow terracotta dish in meadow valley, skybird/
  bird-of-paradise Pexels 8769027 right tallest in beige pot.
  Saved as `assets/hero-left.png` / `hero-centre.png` /
  `hero-right.png` (quantized, ~90KB each). No photo boxes,
  multiply masks or arch panel; soft pot shadows, front meadow
  occludes pot bases.
- Meadow: single masked photo layer (two mounds + valley) +
  front layer, brighter/saturated, bottom ~third.
- Tested: node --check OK; headless screenshots 1440x1000 and
  390x844 inspected (local meadow copy; sandbox cannot load
  remote Pexels/fonts); DOM test cards 8 / featured 3 / overlay
  opens, qty/next/close work, mobile nav flex, overflow 0.
- Honest gaps: right plant darker/narrower than reference,
  left pot rim still dark, bonsai dish mostly buried in grass,
  mobile hero crowded, real-phone/fonts unverified.
  Not pushed/deployed.
