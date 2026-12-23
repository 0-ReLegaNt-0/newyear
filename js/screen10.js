window.initScreen10 = function() {
  const finalText = document.getElementById('finalText');
  const btnClose = document.getElementById('btnCloseApp');

  const el = window.selectedElement || 'pyro';
  const texts = window.TEXTS.finalByElement || {};

  finalText.textContent = texts[el] || 'С Новым годом! Удачи на крутках!';

  btnClose.addEventListener('click', () => {
    // Если открыто в Telegram Mini App и SDK доступен — закрываем
    if (window.Telegram && window.Telegram.WebApp && window.Telegram.WebApp.close) {
      window.Telegram.WebApp.close();
    } else {
      // Запасной вариант для обычного браузера
      document.body.innerHTML = '<div style="display:flex;height:100vh;align-items:center;justify-content:center;font-family:sans-serif;color:#4a2a2a;">Спасибо, что был с нами! ✨</div>';
    }
  });
};
