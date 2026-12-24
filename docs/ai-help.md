# AI help notes

## AI Studio (Gemini Hydrogen, free, no API key, 2026-12-24)

- Tokens: sage #dce3d5, sage-light #e7ede1, deep green #143326,
  forest #204935, cream #f5f2e8; serif Cormorant/Playfair, sans Jakarta/DM;
  ease cubic-bezier(0.22,1,0.36,1); pill radius 9999, card 28, modal 32.
- Preloader: counter 0-100 in 2.0s power2.inOut, grass rises, exit curtain
  0.85s expo.inOut, hero starts 0.3s before curtain ends.
- Nav: fixed pill, entrance y-28, 0.7s power3.out; active pill slides 0.35s.
- Hero: headline lines masked y110% 0.9s stagger 0.11 power4.out; plants
  y80 scale .94 1.05s stagger .12; grass y30% 0.85s; parallax headline/
  plants/grass different speeds.
- Cards: entrance y50 0.75s stagger .09; hover plant y-8 scale1.03 0.4s;
  Buy now deep-green to forest scale1.04; plant overlaps card top.
- Overlay: backdrop blur fade .35s; sheet y48 scale.96 .5s expo.out;
  inner stagger .05; close .32s; Esc/backdrop close; qty 1-10.
- Feature: dark green, huge plant scrub y60 to -40, text y36 0.8s.
- Mobile: compact/scrollable pill nav, 82vw snap cards, overlay bottom
  sheet 92dvh, less parallax.
- Images: Unsplash/Pexels free, cutout WebP alpha, SVG grass layers.

ChatGPT and Gemini web answers: below.

## ChatGPT (free, no private data, 2026-12-24)

- Motion: ease-organic cubic-bezier(.22,1,.36,1); fast 200, normal 350,
  slow 700, entrance 1000-1200ms. No bounce/spring, no autoplay carousel.
- Preloader counter ~1800ms, grass rise 1000ms + 3s sway, exit 600ms.
- Hero delays: nav 150/650, headline 250/900 y45, plant 350/1200 y70
  scale.92, grass 700/1000.
- Reveal once at 15% viewport, cards y45 800ms stagger 100ms.
- Product rail: overflow-x snap mandatory, gap24, card 280px, no autoplay.
- Hover: card y-7 300ms, image scale1.045 500ms, badge 1.04, button 250ms.
- Overlay open 450ms scale.94 y25, close 250-300ms, Esc/outside, focus back.
- Parallax plant .12, grass .22, rAF; sway .5deg 6s separate wrapper.
- Reduced motion: no counter/parallax/sway, show all immediately.
- Mobile shorter: plant 850, headline 700, reveal 650, overlay 350.

## Gemini web (Helium free, subscription-ended banner dismissed, no pay)

- Tokens cream #F6F4EC sage #DFE6DA deep #163022 ink #122319 muted #4A5B50.
- Hero H1 clamp(3.25rem,6.8vw,6.5rem) lh.98; preloader counter huge serif;
  grass 18-26vh bottom; nav fixed pill blur cream, active deep pill.
- Hero plants clamp(280px,34vw,520px) flanks overflow edges, grass z4.
- Cards min 320-380, plant breaks top 40-72px, price badge top-right,
  title left + Buy now right.
- Overlay max1120 cream radius24, 55/45, care callouts hairline+pill.
- Feature deep band plant overflow 48-80px, 48/52 split.
- Cutouts transparent WebP 1200-1600 tall <250KB drop-shadow leaf shape.
- Motion Lenis lerp.08 + GSAP ScrollTrigger; preloader 1.6-2s, exit .85s
  cubic(.76,0,.24,1), headline masked .9s, parallax scrub, cards .75s
  stagger.09, hover plant y-10 scale1.04 .45s, overlay .48s.
- QA 390/768/1280/1440 no h-scroll, reduced motion.

## Claude (free, 2026-12-24) — honest limit

Claude said plain: cannot watch video, did not open LinkedIn link, saw no
frames, and would not make exact-copy master prompt for Barui design. It gave
general cursor-grass technique + a different original master prompt (not used
as design; Keneni wants reference layout).

Grass numbers to use: Canvas 2D individual blades, 3 layers, ~550 blades
1440px / ~150 at 390px, heights 35-130px, two quadratic curves/blade.
Spring a''=k(target-a)-c v, k60-130 c7-11 slight overshoot. Cursor radius
110px, strength (1-d/110)^2, max bend .9rad, bend away, pointer velocity kick.
Layers: #8FA876 spacing9 h70-130 w5 k60 c7 push.5; #5D7F46 spacing8
h55-105 w6 k90 c9 push.75; #33552D spacing7 h35-80 w7 k130 c11 push1.
Wind sin(t*1.3+x*.012+phase*.3)*.07+sin(t*2.7+x*.031+phase)*.025.
Integrate 1/120 steps, DPR cap2, dt cap50ms, pause offscreen/hidden,
pointer-events none, touch release/scroll, reduced-motion still.
Canvas height 160px mobile / 220px >=700px, hero relative overflow hidden,
content above grass but buttons clickable.
Check: slow cursor parts grass, fast pass kicks, settles ~2s, swipe scrolls,
mid phone >=45fps, reduced motion still.

## Contrast round 2026-12-24 afternoon
Keneni: grass works, not real; some sections also not.
Inspection: flat cartoon spikes 3 colours straight baseline; hero cut-off/
floating/white box; cards photo boxes/hand/Buy wrap; dark white chair arch,
grass invisible. Physics/nav/rail/overlay work.
Gemini: cannot watch LinkedIn video, all video contrast UNVERIFIED. Fix ideas:
WebGL instanced textured blades or sprite tufts, 1800-3200 desktop blades,
clumping noise, per-blade gradient #132217->olive->#8aa05a/#b2be73, hue/light
random, back blur 2.5px, cursor radius180 Gaussian velocity, contact+cast
shadows, radial light+grain .035, frosted overlay, lerp parallax.
