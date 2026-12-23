window.PRELOAD_ASSETS = [
  'assets/elements/pyro.png',
  'assets/elements/hydro.png',
  'assets/elements/anemo.png',
  'assets/elements/electro.png',
  'assets/elements/dendro.png',
  'assets/elements/cryo.png',
  'assets/elements/geo.png',
  'assets/characters/main.png',
  'assets/characters/main_letter.png'
  'assets/backgrounds/letter-bg.png',
  // сюда добавляй новые арты по мере появления
];

window.preloadImages = function() {
  window.PRELOAD_ASSETS.forEach(src => {
    const img = new Image();
    img.src = src;
  });
};
