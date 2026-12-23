window.initScreen6 = function() {
  const starAnim = document.getElementById('starAnim');
  const bannerArt = document.getElementById('bannerArt');
  const gachaNumber = document.getElementById('gachaNumber');
  const gachaMessage = document.getElementById('gachaMessage');
  const btnRoll = document.getElementById('btnRoll');
  const btnNext = document.getElementById('btnToScreen7');

  const TEXTS = window.TEXTS.gacha;
  let rollCount = 0;
  let rolling = false;

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function doRoll() {
    if (rolling) return;
    rolling = true;

    btnRoll.disabled = true;
    gachaNumber.classList.remove('show');
    gachaMessage.classList.remove('show');

    // Скрываем арт баннера на время анимации
    if (bannerArt) bannerArt.classList.add('hidden-art');

    // Определяем результат
    let result;
    if (rollCount === 2) {
      result = 90; // третья — гарант
    } else if (rollCount === 0) {
      result = randInt(8, 30); // плохое
    } else {
      result = randInt(35, 60); // среднее
    }

    // Анимация звезды: 5★ если 90, иначе 4★
    starAnim.classList.remove('play-4', 'play-5');
    void starAnim.offsetWidth;
    starAnim.classList.add(result >= 90 ? 'play-5' : 'play-4');

    setTimeout(() => {
      gachaNumber.textContent = result;
      gachaNumber.classList.add('show');

      if (rollCount === 2) {
        gachaMessage.textContent = TEXTS.guaranteed;
      } else if (rollCount === 0) {
        gachaMessage.textContent = TEXTS.bad;
      } else {
        gachaMessage.textContent = TEXTS.average;
      }
      gachaMessage.classList.add('show');

      // Возвращаем арт баннера
      if (bannerArt) bannerArt.classList.remove('hidden-art');

      rollCount++;

      if (rollCount >= 3) {
        btnRoll.classList.add('hidden');
        btnNext.classList.remove('hidden');
      } else {
        btnRoll.disabled = false;
        btnRoll.textContent = TEXTS.rollAgain;
      }

      rolling = false;
    }, 2000);
  }

  btnRoll.addEventListener('click', doRoll);

  btnNext.addEventListener('click', () => {
    window.showScreen(7);
  });
};
