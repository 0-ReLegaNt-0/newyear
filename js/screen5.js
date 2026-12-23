window.initScreen5 = function() {
  const letterContent = document.getElementById('letterContent');
  const btn = document.getElementById('btnToScreen6');

  // Текст из texts.js
  letterContent.textContent = window.TEXTS.sincereText || 'Текст письма (заглушка).';

  // Кнопка появляется через 2 секунды
  setTimeout(() => {
    btn.classList.add('visible');
  }, 2000);

  btn.addEventListener('click', () => {
    window.showScreen(6);
  });
};
