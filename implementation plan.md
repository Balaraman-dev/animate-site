Build a premium, scroll-driven landing page for a luxury flower-delivery brand called "Petal & Post". The concept: every bouquet is a "letter", a feeling you send. Stack: React + Vite + Tailwind + GSAP ScrollTrigger + Lenis smooth scroll. Optional: Three.js / React Three Fiber for the petals.

OVERALL FEEL
Editorial and cinematic, like a fashion-magazine spread. One huge photoreal bouquet sits centre stage. The page scrolls through 6 full-screen "letters". Each has its own background colour and bouquet, and petals burst between them. Slow, elegant motion with no bounce. Ease: power3/expo.

LAYOUT (every letter section, 100vh, pinned)
- Top-right nav, small sans-serif: Letters · Atelier · Write a bouquet · Delivery · Bag.
- Left column:
  - Eyebrow in small spaced mono caps: "Nº 01 ——— THE CONFESSION"
  - Giant headline in a high-contrast serif (e.g. "Instrument Serif" / "Gloock"), all caps, 2 lines
  - Third line in a large italic serif in an accent colour that matches the bouquet
  - One-line subtitle in a small serif
  - CTA in small mono caps: "SEND THIS LETTER  €86  ⟶" with a long thin arrow
- Centre: a cutout bouquet image (transparent PNG) wrapped in paper with a satin ribbon, about 60% of viewport height. A circular outlined "SHAKE" button overlaps the stems; clicking it wiggles the bouquet and releases petals.
- Right column, in small mono labels with em-dashes:
  "— IN THE LETTER" (flower list separated by ·), "— SENT FOR" (occasions), "— THE CARD READS" (an italic quote).
- Behind everything: the flower's name in a huge, very faint italic serif watermark (e.g. "Ranunculus") with slow parallax.
- Bottom-right: a rotated circular postage-stamp badge. Bottom-left: a large faint section number "01" and a thin progress bar.

THE 6 LETTERS (background / bouquet / copy)
1. Deep bottle-green #17302C, red ranunculus + anemone, coral-red accent.
   "Nº 01 THE CONFESSION": SAY IT / BEFORE THE / *petals fall.* · "Some things are braver said in scarlet." · Card: "I should have said it sooner." · €86
2. Blush/dusty pink #E9D6CF, peach dahlias + lisianthus, rose accent.
   "Nº 02 THE APOLOGY": SOFTER / THAN / *sorry.* · Card: "Let me make it up to you."
3. Pale icy blue #D7E0E6, orange/yellow Iceland poppies + craspedia, amber accent.
   "Nº 03 THE THANK-YOU": GRATITUDE / IN FULL / *colour.* · Card: "Thank you for all of it."
4. Midnight navy #141A4A, blue hydrangea + delphinium, periwinkle accent.
   "Nº 04 THE GOODNIGHT": SLEEP / WELL / *my dear.* · Card: "Sweet dreams, I'm still here."
5. Sage/mint #DDE5DC, white anemones + lisianthus + olive branch, olive accent.
   "Nº 05 THE CONGRATULATIONS": TO ALL / YOU'VE / *become.* · Card: "Look at you."
6. Candy pink #E8B9CB, sweet pea + scabiosa + jasmine, magenta accent.
   "Nº 06 THE BIRTHDAY": ANOTHER / YEAR, / *more you.* · Card: "More of you, always."

INTRO (before letter 1)
Warm off-white #EEEAE4 background with a single red ranunculus head, seen from above, centred and slowly rotating. On scroll it scales up and "blooms" open into letter 1's bouquet while the background crossfades to green.

TRANSITIONS (the signature effect)
Between letters, the current bouquet explodes into hundreds of 3D petals in that bouquet's colours. They fly toward the camera with motion blur, depth of field, random spin and curl. A long satin ribbon streaks diagonally across the screen. The background crossfades to the next colour, and the next bouquet assembles from the petal storm, scaling from 0.85 to 1 with a slight rotation. Headline letters fade up with a slight blur-to-sharp and a 30ms stagger per line. The italic third line slides in from the left. Side text fades in last. A few petals keep falling gently while a section is idle. The cursor pushes nearby petals.

FINALE
"SIX LETTERS. / *Every feeling.*" (black serif plus a gold italic line) over cream #F1ECE4. The final petal storm clears to reveal all six bouquets in a row along the bottom, with hover lift. Below it: a "Write a bouquet" builder CTA, delivery info, and a footer.

DETAILS
- Film-grain noise overlay at 4% and a soft vignette on every section.
- Petals: instanced planes with a petal-shaped alpha texture tinted per section. Fall back to Canvas 2D on mobile.
- Respect prefers-reduced-motion: crossfades only, no petal storm.
- Fully responsive. On mobile, stack text above the bouquet, hide the right column behind a "Read the card" toggle, and use a shorter pin.
- Use AI-generated or stock cutout bouquet PNGs, one per letter, with placeholders named bouquet-01.png … bouquet-06.png.