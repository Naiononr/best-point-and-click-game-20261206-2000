// Mara and the Moonlight Loaf — wiring: clicks, keyboard, sound, help, win, scaling.
import { freshState, useHotspot, selectItem } from './state.js';
import { showDialogue, finishDialogue, renderAll, renderInventory, renderCursor, showWin, hideWin } from './render.js';
import { presetFor } from './shots.js';
import { setSoundOn, startPad } from './audio.js';
import { INTRO_LINE } from './dialogue.js';

const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
const shot = params.get('shot');

let state = shot ? presetFor(shot) || freshState() : freshState();
let soundOn = true;

function handleEvent(ev) {
  renderAll(ev.state);
  if (ev.type === 'win') {
    showDialogue(ev.line.speaker, ev.line.text);
    showWin(ev.state);
  } else if (ev.type === 'loaf-ready') {
    showDialogue(ev.line.speaker, ev.line.text);
  } else {
    showDialogue(ev.line.speaker, ev.line.text);
  }
}

function onHotspot(id) {
  startPad();
  useHotspot(state, id, handleEvent);
}

document.querySelectorAll('.hotspot').forEach((el) => {
  const id = el.dataset.hotspot;
  el.addEventListener('click', () => onHotspot(id));
  el.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onHotspot(id); }
  });
  el.addEventListener('focus', () => el.classList.add('kb-focus'));
  el.addEventListener('blur', () => el.classList.remove('kb-focus'));
});

$('slots').addEventListener('click', (e) => {
  const slot = e.target.closest('.slot.filled');
  if (!slot) return;
  startPad();
  if (selectItem(state, slot.dataset.item)) {
    renderInventory(state);
    renderCursor(state);
  }
});

$('dialogue').addEventListener('click', () => finishDialogue(state));

$('soundBtn').addEventListener('click', () => {
  soundOn = !soundOn;
  setSoundOn(soundOn);
  $('soundBtn').textContent = soundOn ? '♪ Sound: on' : '♪ Sound: off';
  if (soundOn) startPad();
});

$('helpBtn').addEventListener('click', () => { $('helpOverlay').hidden = false; });
$('helpClose').addEventListener('click', () => { $('helpOverlay').hidden = true; });

$('playAgain').addEventListener('click', () => {
  state = freshState();
  hideWin();
  renderAll(state);
  showDialogue(INTRO_LINE.speaker, INTRO_LINE.text);
});

// Keyboard: Tab cycles hotspots (native), Enter uses the focused one (wired above),
// 1-4 selects an inventory item, Esc puts the held item back, M toggles sound, H help.
document.addEventListener('keydown', (e) => {
  if (e.key >= '1' && e.key <= '4') {
    const itemId = state.inventory[Number(e.key) - 1];
    if (itemId && selectItem(state, itemId)) { renderInventory(state); renderCursor(state); }
  } else if (e.key === 'Escape') {
    if (state.selected) { state.selected = null; renderInventory(state); renderCursor(state); }
    $('helpOverlay').hidden = true;
  } else if (e.key === 'm' || e.key === 'M') {
    $('soundBtn').click();
  } else if (e.key === 'h' || e.key === 'H') {
    $('helpOverlay').hidden = !$('helpOverlay').hidden;
  }
});

// Fit the fixed 1280x480 stage into any desktop window, keeping its aspect.
function fitStage() {
  const scale = Math.min(window.innerWidth / 1280, window.innerHeight / 480, 1.6);
  $('stage').style.transform = 'scale(' + scale + ')';
}
window.addEventListener('resize', fitStage);
fitStage();

// First paint: the preset state (for ?shot=) or the opening line.
renderAll(state);
showDialogue(state.lastLine.speaker, state.lastLine.text);
if (shot === '4') showWin(state);

// Debug hook for automated play-tests (harmless in play): read-only view of the state.
window.__maraGame = { getState: () => state };
