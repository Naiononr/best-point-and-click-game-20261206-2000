// Mara and the Moonlight Loaf — game state and the puzzle rules.
// One room, one recipe, one cat who remembers. Every click goes through useHotspot().
import { lineFor, pipLine, INTRO_LINE, WIN_LINE } from './dialogue.js';
import { playPickup, playError, playMoon, playWhoosh, playPurr, playBake, playWin, playClick } from './audio.js';

export function freshState() {
  return {
    flags: {
      recipeRead: false,
      flourTaken: false,
      moonlitFlour: false,
      moonbeam: false,
      emberTaken: false,
      ovenLit: false,
      doughMade: false,
      doughInOven: false,
      loafBaked: false,
      won: false,
    },
    inventory: [],
    selected: null,
    catPets: 0,
    clicks: 0,
    startedAt: Date.now(),
    lastLine: INTRO_LINE,
  };
}

// onEvent is called by main.js after every change: { type, line, state }.
// type: 'line' | 'pickup' | 'transform' | 'lit' | 'baked' | 'win' | 'reset'
export function useHotspot(state, hotspot, onEvent) {
  state.clicks++;
  const f = state.flags;
  const selected = state.selected;
  let line = lineFor(state, hotspot, selected);
  let type = 'line';

  if (hotspot === 'book') {
    f.recipeRead = true;
    playClick();
  } else if (hotspot === 'sack') {
    if (!f.flourTaken && selected !== 'ember') {
      f.flourTaken = true;
      addItem(state, 'flour');
      type = 'pickup';
      playPickup();
    } else playError();
  } else if (hotspot === 'window') {
    if (selected === 'flour') {
      f.moonlitFlour = true;
      replaceItem(state, 'flour', 'moonlit-flour');
      type = 'transform';
      playMoon();
    } else if (!f.moonbeam) {
      f.moonbeam = true;
      playMoon();
    } else playClick();
  } else if (hotspot === 'kindling') {
    if (!f.emberTaken) {
      f.emberTaken = true;
      addItem(state, 'ember');
      type = 'pickup';
      playPickup();
    } else playError();
  } else if (hotspot === 'oven') {
    if (selected === 'ember' && !f.ovenLit) {
      f.ovenLit = true;
      removeItem(state, 'ember');
      state.selected = null;
      type = 'lit';
      playWhoosh();
    } else if (selected === 'dough' && f.ovenLit && !f.doughInOven) {
      f.doughInOven = true;
      removeItem(state, 'dough');
      state.selected = null;
      type = 'baked';
      playBake();
      // The loaf finishes baking a few seconds later.
      setTimeout(() => {
        if (state.flags.doughInOven && !state.flags.loafBaked) {
          state.flags.loafBaked = true;
          onEvent({ type: 'loaf-ready', line: { speaker: 'Mara', text: 'That smell! Golden, warm, perfect — the loaf is ready. Take it out of the oven!' }, state });
        }
      }, 2600);
    } else if (f.loafBaked && !f.won) {
      // Taking the finished loaf out of the oven wins the game.
      f.won = true;
      addItem(state, 'loaf');
      line = WIN_LINE;
      type = 'win';
      playWin();
    } else playClick();
  } else if (hotspot === 'bowl') {
    if (selected === 'moonlit-flour') {
      f.doughMade = true;
      replaceItem(state, 'moonlit-flour', 'dough');
      type = 'transform';
      playPickup();
    } else playClick();
  } else if (hotspot === 'cat') {
    state.catPets++;
    line = pipLine(state);
    playPurr();
  }

  state.lastLine = line;
  onEvent({ type, line, state });
  return line;
}

export function selectItem(state, itemId) {
  if (!state.inventory.includes(itemId)) return false;
  state.selected = state.selected === itemId ? null : itemId;
  playClick();
  return true;
}

export function addItem(state, itemId) {
  if (!state.inventory.includes(itemId)) state.inventory.push(itemId);
}

export function removeItem(state, itemId) {
  state.inventory = state.inventory.filter((id) => id !== itemId);
  if (state.selected === itemId) state.selected = null;
}

export function replaceItem(state, fromId, toId) {
  const i = state.inventory.indexOf(fromId);
  if (i >= 0) state.inventory[i] = toId;
  if (state.selected === fromId) state.selected = toId;
}

export function objectiveText(state) {
  const f = state.flags;
  if (f.won) return 'The Moonlight Loaf is baked — dawn can come now.';
  if (f.loafBaked) return 'The loaf is ready! Take it out of the oven.';
  if (f.doughInOven) return 'The dough is baking… listen for the smell of golden crust.';
  if (f.doughMade) return 'Dough made! Into the warm oven it goes.';
  if (f.ovenLit && f.moonlitFlour) return 'Oven lit, flour moonlit — mix them in the bowl.';
  if (f.ovenLit) return 'The oven is warm. Now moonlight the flour.';
  if (f.moonlitFlour) return 'Moonlit flour! Now light the oven with an ember.';
  if (f.moonbeam) return 'Moonbeam in! Hold the flour up to the window.';
  if (f.recipeRead) return 'Recipe read. First: flour from the sack, then moonlight.';
  return 'Goal: bake the Moonlight Loaf before dawn';
}
