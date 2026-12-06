// Mara and the Moonlight Loaf — every line of dialogue, chosen by game state.
// Pip the cat remembers what Mara has already done and changes his hints.
import { RECIPE_TEXT } from './config.js';

export function lineFor(state, hotspot, selected) {
  const f = state.flags;
  switch (hotspot) {
    case 'book':
      if (!f.recipeRead) return { speaker: 'Mara', text: RECIPE_TEXT };
      return { speaker: 'Mara', text: 'The recipe again, so I don’t forget: moonlit flour, a lit oven, dough, then bake. Simple — if the night cooperates.' };
    case 'sack':
      if (f.flourTaken) return { speaker: 'Mara', text: 'The sack is empty now. One scoop was all the recipe needed.' };
      if (selected === 'ember') return { speaker: 'Mara', text: 'An ember in the flour? That would bake the sack, not the loaf.' };
      return { speaker: 'Mara', text: 'Good flour, white as fresh snow. Into my bag it goes — one scoop for the loaf.' };
    case 'window':
      if (selected === 'flour') return { speaker: 'Mara', text: 'Hold the flour up to the moonbeam… there! It drinks the light and shimmers silver. Moonlit flour, just like the recipe says.' };
      if (!f.moonbeam) return { speaker: 'Mara', text: 'The shutters are closed. But the moon is out there — I can feel it. Let’s open them and let the night in.' };
      if (selected) return { speaker: 'Mara', text: 'The moonbeam is lovely, but the ' + selected + ' doesn’t need moonlight.' };
      return { speaker: 'Mara', text: 'Moonlight pours through the round window, silver as spilled milk. The recipe says the flour must drink it.' };
    case 'kindling':
      if (f.emberTaken) return { speaker: 'Mara', text: 'Only damp twigs left. The good dry sticks are already in my bag — or in the oven.' };
      return { speaker: 'Mara', text: 'Dry kindling, and one ember still glowing from the evening fire. That will wake the oven.' };
    case 'oven':
      if (f.loafBaked) return { speaker: 'Mara', text: 'The oven did its work. The loaf is out, and it smells like honey and moonlight.' };
      if (selected === 'ember' && !f.ovenLit) return { speaker: 'Mara', text: 'In goes the ember… and — whoosh! — the oven wakes, warm and roaring. Now we can bake.' };
      if (selected === 'dough' && f.ovenLit) return { speaker: 'Mara', text: 'Into the warm oven with you, little dough. Now we wait — and listen for the smell of baking.' };
      if (selected === 'dough' && !f.ovenLit) return { speaker: 'Mara', text: 'Not yet — the oven is cold as a winter cellar. It needs an ember first.' };
      if (selected) return { speaker: 'Mara', text: 'That doesn’t go in the oven. The oven wants dough, and only when it’s warm.' };
      if (!f.ovenLit) return { speaker: 'Mara', text: 'The oven sits cold and dark. It needs a live ember from the kindling basket before anything will bake.' };
      if (f.doughInOven) return { speaker: 'Mara', text: 'Shh… the dough is baking. Can you smell it yet? Almost golden.' };
      return { speaker: 'Mara', text: 'The oven is warm and waiting. All it needs now is the dough.' };
    case 'bowl':
      if (selected === 'moonlit-flour') return { speaker: 'Mara', text: 'Moonlit flour into the bowl, a little water, a little patience… and there — soft silver dough, ready for the oven.' };
      if (selected === 'flour') return { speaker: 'Mara', text: 'Plain flour in the bowl would make plain bread. The recipe wants moonlit flour — hold it up to the window first.' };
      if (selected) return { speaker: 'Mara', text: 'That doesn’t belong in the mixing bowl. The bowl is for flour and dough.' };
      if (f.doughMade) return { speaker: 'Mara', text: 'The dough rests in the bowl, silver and soft. Into the warm oven it goes.' };
      return { speaker: 'Mara', text: 'An empty mixing bowl, waiting. It wants moonlit flour — flour that has drunk the moonbeam.' };
    case 'cat':
      return pipLine(state);
    default:
      return { speaker: 'Mara', text: 'Hmm.' };
  }
}

// Pip remembers: his hints track exactly how far the loaf has come.
export function pipLine(state) {
  const f = state.flags;
  const pets = state.catPets;
  if (f.loafBaked) return { speaker: 'Pip', text: 'Mrrrp. Told you the moonbeam mattered. Now — does the Moonlight Loaf come with cream? Asking for a cat.' };
  if (f.doughInOven) return { speaker: 'Pip', text: 'Mrrp. Baking. I can smell it. I shall guard the oven, in exchange for one (1) crumb.' };
  if (f.doughMade) return { speaker: 'Pip', text: 'Mrrp! The dough is ready and the oven is warm. What are you waiting for — dawn?' };
  if (f.ovenLit && f.moonlitFlour) return { speaker: 'Pip', text: 'Mrrp. Oven lit, flour moonlit. Mix them in the bowl, Mara. Even I know that part.' };
  if (f.ovenLit) return { speaker: 'Pip', text: 'Mrrp. The oven is warm, but your flour is still plain. Moonlight first, then the bowl.' };
  if (f.moonlitFlour) return { speaker: 'Pip', text: 'Mrrp! The flour shimmers! Now the oven — it is cold, Mara. The kindling basket has an ember.' };
  if (f.moonbeam) return { speaker: 'Pip', text: 'Mrrp. Moonbeam’s in. Hold the flour up to it, and watch it drink the light.' };
  if (f.flourTaken) return { speaker: 'Pip', text: 'Mrrp. You have flour. The window, Mara — the moon does the magic, not the lamp.' };
  if (f.recipeRead) return { speaker: 'Pip', text: 'Mrrp. The recipe says moonlight, Mara. The window, not the lamp. I have read this book. With my paws.' };
  if (pets > 0) return { speaker: 'Pip', text: 'Mrrp… again with the ears. Fine. Read the recipe book, then talk to me. I supervise.' };
  return { speaker: 'Pip', text: 'Mrrp? Oh — it’s you. The Moonlight Loaf won’t bake itself, Mara. Read the recipe book on the counter.' };
}

export const INTRO_LINE = {
  speaker: 'Mara',
  text: 'Midnight already… and the Moonlight Loaf still isn’t baked. The recipe book is on the counter — let’s see what it says.',
};

export const WIN_LINE = {
  speaker: 'Mara',
  text: 'Golden crust, silver crumb — the Moonlight Loaf! We did it, Pip. We really did it.',
};
