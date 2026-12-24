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
