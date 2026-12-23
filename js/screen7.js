window.initScreen7 = function() {
  const ids = {
    textHealth: 'health',
    textLuck: 'luck',
    textStudy: 'study',
    textMoney: 'money',
    textLove: 'love'
  };

  const P = window.TEXTS.predictions;

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  Object.entries(ids).forEach(([elId, key]) => {
    const el = document.getElementById(elId);
    if (el && P[key]) el.textContent = pick(P[key]);
  });

  const btnNext = document.getElementById('btnToScreen8');
  btnNext.addEventListener('click', () => {
    window.showScreen(8);
  });
};
