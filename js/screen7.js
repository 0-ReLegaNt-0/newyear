window.initScreen7 = function() {
  const textStudy = document.getElementById('textStudy');
  const textMoney = document.getElementById('textMoney');
  const textLove = document.getElementById('textLove');
  const btnNext = document.getElementById('btnToScreen8');

  const P = window.TEXTS.predictions;

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  textStudy.textContent = pick(P.study);
  textMoney.textContent = pick(P.money);
  textLove.textContent = pick(P.love);

  btnNext.addEventListener('click', () => {
    window.showScreen(8);
  });
};
