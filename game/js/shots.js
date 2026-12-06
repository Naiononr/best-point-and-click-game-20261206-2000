// Mara and the Moonlight Loaf — screenshot presets (?shot=1..4).
// Each preset is a real game state, set through the same state object the player
// builds by clicking; the game then renders itself exactly as it would in play.
// (Same pattern as the kit starter's shots.json: a query string picks the state.)
import { freshState, addItem } from './state.js';

export function presetFor(shot) {
  const state = freshState();
  switch (shot) {
    case '1': // Cover: mid-game, rich scene — moonbeam in, oven lit, two items in hand.
      state.flags.recipeRead = true;
      state.flags.flourTaken = true;
      state.flags.moonlitFlour = true;
      state.flags.moonbeam = true;
      state.flags.ovenLit = true;
      addItem(state, 'moonlit-flour');
      addItem(state, 'ember');
      state.catPets = 1;
      state.lastLine = { speaker: 'Mara', text: 'The oven is lit and the flour drinks the moonlight. Now the bowl — then the loaf, before dawn.' };
      break;
    case '2': // Early game: Pip gives his first hint, flour in the bag.
      state.flags.recipeRead = true;
      state.flags.flourTaken = true;
      addItem(state, 'flour');
      state.catPets = 1;
      state.lastLine = { speaker: 'Pip', text: 'Mrrp. The recipe says moonlight, Mara. The window, not the lamp. I have read this book. With my paws.' };
      break;
    case '3': // Dough in the bowl, oven roaring, ready to bake.
      state.flags.recipeRead = true;
      state.flags.flourTaken = true;
      state.flags.moonlitFlour = true;
      state.flags.moonbeam = true;
      state.flags.ovenLit = true;
      state.flags.doughMade = true;
      addItem(state, 'dough');
      addItem(state, 'moonlit-flour');
      state.catPets = 2;
      state.lastLine = { speaker: 'Mara', text: 'The dough rests in the bowl, silver and soft. Into the warm oven it goes.' };
      break;
    case '4': // The win: golden loaf, dawn breaking, Pip supervising.
      state.flags.recipeRead = true;
      state.flags.flourTaken = true;
      state.flags.moonlitFlour = true;
      state.flags.moonbeam = true;
      state.flags.emberTaken = true;
      state.flags.ovenLit = true;
      state.flags.doughMade = true;
      state.flags.doughInOven = true;
      state.flags.loafBaked = true;
      state.flags.won = true;
      addItem(state, 'loaf');
      state.catPets = 3;
      state.clicks = 14;
      state.lastLine = { speaker: 'Mara', text: 'Golden crust, silver crumb — the Moonlight Loaf! We did it, Pip. We really did it.' };
      break;
    default:
      return null;
  }
  return state;
}
