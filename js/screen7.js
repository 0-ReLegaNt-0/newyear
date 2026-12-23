window.initScreen7 = function() {
  const map = {
    textHealth: 'health',
    textLuck: 'luck',
    textStudy: 'study',
    textMoney: 'money',
    textLove: 'love'
  };

  const P = window.TEXTS.predictions || {};

  function pick(arr) {
    if (!Array.isArray(arr) || !arr.length) return 'Скоро здесь появится предсказание.';
    return arr[Math.floor(Math.random() * arr.length)];
  }

  Object.entries(map).forEach(([elId, key]) => {
    const el = document.getElementById(elId);
    if (el) el.textContent = pick(P[key]);
  });

  const btnNext = document.getElementById('btnToScreen8');
  btnNext.addEventListener('click', () => {
    window.showScreen(8);
  });
};
