window.initScreen4 = function() {
  const wrap = document.getElementById('letterCharacterWrap');

  wrap.addEventListener('click', () => {
    window.showScreen(5);
  });
};
