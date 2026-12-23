window.initScreen8 = function() {
  const glitchStep = document.getElementById('glitchStep');
  const textStep = document.getElementById('textStep');
  const btnShowAlt = document.getElementById('btnShowAlt');
  const altText = document.getElementById('altText');
  const btnToScreen9 = document.getElementById('btnToScreen9');

  // Подставляем текст-заглушку из texts.js
  altText.textContent = window.TEXTS.altPersonText || 'Текст для второй личности (заглушка).';

  btnShowAlt.addEventListener('click', () => {
    glitchStep.classList.remove('active');
    textStep.classList.add('active');
  });

  btnToScreen9.addEventListener('click', () => {
    window.showScreen(9);
  });
};
