window.initScreen9 = function() {
  const userNameEl = document.getElementById('userName');
  const congratsText = document.getElementById('congratsText');
  const btnNext = document.getElementById('btnToScreen10');

  // Имя (заглушка — потом заменишь в texts.js или прямо здесь)
  userNameEl.textContent = window.TEXTS.congratsName || 'Друг';

  // Текст поздравления
  congratsText.textContent = window.TEXTS.congratsText || 'Поздравление (заглушка).';

  btnNext.addEventListener('click', () => {
    window.showScreen(10);
  });
};
