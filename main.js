'use strict'

{
  navigator.requestMIDIAccess().then(setupMIDI);

  function setupMIDI(midiAccess) {

    for (let input of midiAccess.inputs.values()) {
      input.onmidimessage = handleMIDIMessage;
    }
  }

  function handleMIDIMessage(event) {
    const status = event.data[0];
    const note = event.data[1];
    const velocity = event.data[2];

    console.log(status, note, velocity);

    const key = document.querySelector(`[data-note="${note}"]`);

    if (!key) return;

    if (status === 144 && velocity > 0) {
      key.classList.add("active");
    }

    if (status === 128 || velocity === 0) {
      key.classList.remove("active");
    }
  }

  function setBlackKeyPosition(noteIndex, octave, i, is61Key, key) {
    if (is61Key) {
      const base = (octave - 3) * 157.5;
      switch (noteIndex) {
        case 1:
          key.style.left = `${base + 13}px`;
          break;
        case 3:
          key.style.left = `${base + 40}px`;
          break;
        case 6:
          key.style.left = `${base + 79.5}px`;
          break;
        case 8:
          key.style.left = `${base + 105.5}px`;
          break;
        case 10:
          key.style.left = `${base + 131.5}px`;
          break;
      }
    }
    else {
      const base = 45 + (octave - 2) * 157.5;
      switch (noteIndex) {
        case 1:
          key.style.left = `${base + 13}px`;
          break;
        case 3:
          key.style.left = `${base + 40}px`;
          break;
        case 6:
          key.style.left = `${base + 79.5}px`;
          break;
        case 8:
          key.style.left = `${base + 105.5}px`;
          break;
        case 10:
          key.style.left = `${base + 131.5}px`;
          break;
      }
      if (i === 22) {
        key.style.left = "13px"
      }
    }
  }

  function generateKeyboard() {
    const keyboard = document.getElementById("keyboard");
    const whiteOrder = [0, 2, 4, 5, 7, 9, 11];

    for (let i = 21; i < 109; i++) {
      const key = document.createElement("div");
      const noteIndex = i % 12;
      const octave = Math.floor(i / 12);

      if (is61Key && (i < 36 || i > 96)) continue;
      key.dataset.note = i;

      if (whiteOrder.includes(noteIndex)) {
        key.classList.add("white");
      } else {
        key.classList.add("black");
        setBlackKeyPosition(noteIndex, octave, i, is61Key, key);
      }
      keyboard.appendChild(key);
    }
  }

  const is61Key = true;//81鍵盤ならfalse
  generateKeyboard();
}