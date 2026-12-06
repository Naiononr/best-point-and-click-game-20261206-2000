# STRATEGY.md — Mara and the Moonlight Loaf

## The game
An original point-and-click adventure in one painted night-bakery scene. Mara, a
baker's apprentice, must bake the Moonlight Loaf before dawn. The puzzle is a short
story-driven chain, not combine-everything-with-everything:

1. Read the recipe book (learns the three needs: moonlit flour, lit oven, dough).
2. Take flour from the sack.
3. Open the shutters — moonlight pours in (the scene visibly changes).
4. Hold the flour up to the window: it becomes Moonlit Flour.
5. Take a glowing ember from the kindling basket.
6. Use the ember on the brick oven: fire wakes (visual + sound).
7. Mix the moonlit flour in the bowl: Moonlight Dough.
8. Put the dough in the warm oven; it bakes in real time, then take the loaf out — win.

## How it meets each requirement
- **Complete point-and-click game, shown in screenshots:** the cover shot shows the
  painted scene, Mara, seven pulsing hotspot rings, a dialogue line, and an inventory
  strip with two objects (Moonlit Flour + Ember). Four real browser renders cover the
  arc: mid-game, Pip's hint, dough ready, the win.
- **Fun and depth:** the puzzle follows the recipe's story; wrong combinations get
  specific funny rejections ("An ember in the flour? That would bake the sack.").
  Pip the cat remembers progress — his hints change at every stage, and he wakes up
  when first petted/talked to. The scene re-reads: moonbeam, fire and dough all change
  the picture as you play.
- **Feel and polish:** hover/focus makes hotspots glow with labels; the cursor changes
  when an item is in hand; dialogue types out (click to skip); actions answer at once
  with synthesized sound (pickup chime, moon shimmer, oven whoosh, win arpeggio).
  Full keyboard play: Tab cycles hotspots, Enter uses one, 1–4 selects inventory,
  Esc puts an item back, M toggles sound.
- **Look and originality:** all art is hand-drawn inline SVG (no borrowed images):
  night-blue bakery, round moon window, brick oven, Mara in a teal dress and apron,
  orange tabby Pip. All names, characters, lines and sounds are original.
- **Structure:** one clear job per file — `config.js` (data), `dialogue.js` (lines),
  `state.js` (puzzle rules), `render.js` (what the player sees), `audio.js` (WebAudio
  synth), `shots.js` (screenshot presets), `main.js` (wiring). No libraries vendored;
  the only vendor file is the kit's `makefun-game.ts`, unchanged.

## Validation performed
- Play-tested end-to-end in headless Chromium via CDP: full puzzle chain, win state,
  play-again reset, keyboard selection — zero console errors, zero failed requests.
- Screenshots are real renders of the game's own code at 1280×480 (JPEG, 51–65 KiB).
- `main.ts` run twice; the two `/output` trees compared byte-for-byte (see BUILD_LOG).
