window.initScreen3 = function() {
  const lineEl = document.getElementById('characterLine');
  const charWrap = document.querySelector('.character-wrap');
  const btnNext = document.getElementById('btnToScreen4');

  const lines = window.TEXTS.characterLines;
  let index = 0;

  function showLine(i) {
    lineEl.classList.add('fade');
    setTimeout(() => {
      lineEl.textContent = lines[i % lines.length];
      lineEl.classList.remove('fade');
    }, 200);
  }

  showLine(0);

  charWrap.addEventListener('click', () => {
    index = (index + 1) % lines.length;
    showLine(index);
  });

  btnNext.addEventListener('click', () => {
    // window.showScreen(4);
    alert('Экран 4 (заглушка)');
  });
};
