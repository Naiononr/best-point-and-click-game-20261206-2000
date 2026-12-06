// Mara and the Moonlight Loaf — static game data: items, hotspots and the recipe.
export const GAME_TITLE = 'Mara and the Moonlight Loaf';

export const ITEMS = {
  flour: { id: 'flour', name: 'Flour', icon: '🌾', blurb: 'Plain white flour, fresh from the sack.' },
  'moonlit-flour': { id: 'moonlit-flour', name: 'Moonlit Flour', icon: '✨', blurb: 'Flour that drank a whole moonbeam. It shimmers faintly.' },
  ember: { id: 'ember', name: 'Glowing Ember', icon: '🔥', blurb: 'A hot ember from the kindling basket. Careful — it bites.' },
  dough: { id: 'dough', name: 'Moonlight Dough', icon: '🥖', blurb: 'Soft dough, silver as moonlight, ready for the oven.' },
  loaf: { id: 'loaf', name: 'Moonlight Loaf', icon: '🍞', blurb: 'Golden crust, silver crumb. The loaf of legend.' },
};

export const HOTSPOTS = ['sack', 'window', 'book', 'bowl', 'oven', 'kindling', 'cat'];

export const RECIPE_TEXT =
  'Moonlight Loaf — one loaf, baked at midnight. Take flour and let it drink the moonlight. ' +
  'Wake the oven with a live ember. Stir the moonlit flour into dough, then bake until golden. ' +
  'Serve before dawn. (Pip the cat may supervise.)';
