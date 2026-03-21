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

  function getBlackKeyLeft(noteIndex, base) {
    switch (noteIndex) {
      case 1:
        return base + 13;
      case 3:
        return base + 40;
      case 6:
        return base + 79.5;
      case 8:
        return base + 105.5;
      case 10:
        return base + 131.5;
    }
  }

  function generateKeyboard() {
    const keyboard = document.getElementById("keyboard");
    const whiteOrder = [0, 2, 4, 5, 7, 9, 11];

    for (let i = 21; i < 109; i++) {
      const key = document.createElement("div");
      const noteIndex = i % 12;
      const octave = Math.floor(i / 12);
      let base = 0;

      if (is61Key && (i < 36 || i > 96)) continue;
      key.dataset.note = i;

      if (whiteOrder.includes(noteIndex)) {
        key.classList.add("white");
      }
      else {
        key.classList.add("black");
        if (is61Key) {
          base = (octave - 3) * 157.5;
        }
        else {
          base = 45 + (octave - 2) * 157.5;
        }
        const left = getBlackKeyLeft(noteIndex, base);
        key.style.left = `${left}px`;
      }
      keyboard.appendChild(key);
    }
  }

  const is61Key = false;//81鍵盤ならfalse
  generateKeyboard();
}