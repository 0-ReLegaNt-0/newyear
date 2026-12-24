window.MUSIC_TRACKS = {
  2: 'assets/music/track1.mp3', // i dont know erika
  3: 'assets/music/track2.mp3', // Kawaikute Gomen
  4: 'assets/music/track3.mp3', // я живу - шоколадный торт
  5: 'assets/music/track4.mp3', // Sonne Rammstein
  6: 'assets/music/track5.mp3', // Zoloto - Не произошло
  7: 'assets/music/track6.mp3', // так мило - докури
  8: 'assets/music/track7.mp3'  // ангелочек
};

let currentAudio = null;
let currentScreen = null;
let musicUnlocked = false;

// Разблокировка звука по первому клику
function unlockMusic() {
  if (musicUnlocked) return;
  musicUnlocked = true;
  if (currentScreen && window.MUSIC_TRACKS[currentScreen]) {
    playTrackForScreen(currentScreen);
  }
}

document.addEventListener('click', unlockMusic, { once: true });
document.addEventListener('touchstart', unlockMusic, { once: true });

function playTrackForScreen(screenNum) {
  currentScreen = screenNum;
  if (!musicUnlocked) return;

  const src = window.MUSIC_TRACKS[screenNum];

  if (!src) {
    stopMusic();
    return;
  }

  if (currentAudio && currentAudio.src.endsWith(src)) return; // уже играет

  stopMusic();
  currentAudio = new Audio(src);
  currentAudio.loop = true;
  currentAudio.volume = 0.5;
  currentAudio.play().catch(err => console.warn('Music play blocked:', err));
}

function stopMusic() {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
  }
}

window.playMusicForScreen = playTrackForScreen;
window.stopMusic = stopMusic;
