window.MUSIC_TRACKS = {
  2: 'assets/music/track1.mp3', // i dont know erika
  3: 'assets/music/track2.mp3', // Kawaikute Gomen
  4: 'assets/music/track3.mp3', // я живу - шоколадный торт
  5: 'assets/music/track4.mp3', // Sonne Rammstein
  6: 'assets/music/track5.mp3', // Zoloto - Не произошло
  7: 'assets/music/track6.mp3', // так мило - докури
  8: 'assets/music/track7.mp3'  // ангелочек
};

let musicAudio = null;
let musicScreen = null;
let musicUnlocked = false;

function unlockMusic() {
  if (musicUnlocked) return;
  musicUnlocked = true;
  if (musicScreen && window.MUSIC_TRACKS[musicScreen]) {
    playTrackForScreen(musicScreen);
  }
}

document.addEventListener('click', unlockMusic, { once: true });
document.addEventListener('touchstart', unlockMusic, { once: true });

function playTrackForScreen(screenNum) {
  musicScreen = screenNum;
  if (!musicUnlocked) return;

  const src = window.MUSIC_TRACKS[screenNum];

  if (!src) {
    stopMusic();
    return;
  }

  if (musicAudio && musicAudio.src.endsWith(src)) return;

  stopMusic();
  musicAudio = new Audio(src);
  musicAudio.loop = true;
  musicAudio.volume = 0.5;
  musicAudio.play().catch(err => console.warn('Music play blocked:', err));
}

function stopMusic() {
  if (musicAudio) {
    musicAudio.pause();
    musicAudio.currentTime = 0;
    musicAudio = null;
  }
}

window.playMusicForScreen = playTrackForScreen;
window.stopMusic = stopMusic;
