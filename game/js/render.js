// Mara and the Moonlight Loaf — everything the player sees change: dialogue,
// inventory strip, scene visuals (moonbeam, fire, dough, Pip's eyes) and the win card.
import { ITEMS } from './config.js';
import { objectiveText } from './state.js';

const $ = (id) => document.getElementById(id);
let typeTimer = null;

export function showDialogue(speaker, text) {
  const speakerEl = $('speaker');
  const textEl = $('dialogueText');
  speakerEl.textContent = speaker;
  if (typeTimer) { clearInterval(typeTimer); typeTimer = null; }
  textEl.textContent = '';
  let i = 0;
  typeTimer = setInterval(() => {
    i += 2;
    textEl.textContent = text.slice(0, i);
    if (i >= text.length) { clearInterval(typeTimer); typeTimer = null; textEl.textContent = text; }
  }, 14);
}

export function finishDialogue(state) {
  if (typeTimer) {
    clearInterval(typeTimer);
    typeTimer = null;
    $('dialogueText').textContent = state.lastLine.text;
  }
}

export function renderInventory(state) {
  const slots = $('slots');
  slots.innerHTML = '';
  for (let i = 0; i < 4; i++) {
    const slot = document.createElement('div');
    slot.className = 'slot';
    const itemId = state.inventory[i];
    if (itemId) {
      const item = ITEMS[itemId];
      slot.classList.add('filled');
      if (state.selected === itemId) slot.classList.add('selected');
      slot.dataset.item = itemId;
      slot.title = item.name + ' — ' + item.blurb;
      slot.innerHTML = '<span class="itemIcon">' + item.icon + '</span>' +
        '<span class="keyHint">' + (i + 1) + '</span>' +
        '<span class="itemName">' + item.name + '</span>';
    }
    slots.appendChild(slot);
  }
  const hint = $('selectedHint');
  if (state.selected) {
    const item = ITEMS[state.selected];
    hint.textContent = item.name + ' in hand — click where to use it (Esc to put it back).';
  } else if (state.inventory.length === 0) {
    hint.textContent = 'Nothing selected — click an item, then click where to use it.';
  } else {
    hint.textContent = 'Click an item to pick it up, then click where to use it.';
  }
}

export function renderScene(state) {
  const f = state.flags;
  $('moonbeam').style.opacity = f.moonbeam ? '0.55' : '0';
  $('ovenFire').style.opacity = f.ovenLit ? '1' : '0';
  $('doughInBowl').style.opacity = f.doughMade && !f.doughInOven ? '1' : '0';
  $('sackSparkle').style.opacity = f.moonbeam && f.flourTaken && !f.moonlitFlour ? '0.9' : '0';
  // Pip wakes up the first time Mara talks to him, and stays awake.
  $('pipEyesOpen').style.opacity = state.catPets > 0 ? '1' : '0';
  $('pipEyesClosed').style.opacity = state.catPets > 0 ? '0' : '1';
  $('objective').textContent = objectiveText(state);
}

export function showWin(state) {
  const mins = Math.max(1, Math.round((Date.now() - state.startedAt) / 60000));
  $('winStats').textContent = 'Baked in ' + state.clicks + ' clicks, about ' + mins + ' minute' +
    (mins === 1 ? '' : 's') + ' of night — with ' + state.catPets + ' pat' +
    (state.catPets === 1 ? '' : 's') + ' for Pip.';
  $('winOverlay').hidden = false;
}

export function hideWin() { $('winOverlay').hidden = true; }

// Cursor feedback: when an item is in hand, hotspots show the "use" cursor.
export function renderCursor(state) {
  document.querySelectorAll('.hotspot').forEach((h) => {
    h.style.cursor = state.selected ? 'cell' : 'pointer';
  });
}

export function renderAll(state) {
  renderScene(state);
  renderInventory(state);
  renderCursor(state);
}
