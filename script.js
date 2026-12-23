const app = document.getElementById('app');

const screens = {
  1: { html: 'screens/screen1.html', init: 'initScreen1' },
  2: { html: 'screens/screen2.html', init: 'initScreen2' },
};

async function showScreen(num) {
  const cfg = screens[num];
  if (!cfg) return;

  try {
    const res = await fetch(cfg.html + '?v=' + Date.now());
    if (!res.ok) throw new Error('Не загрузился ' + cfg.html);
    const html = await res.text();

    app.innerHTML = html;

    const screenEl = app.querySelector('.screen');
    if (screenEl) screenEl.classList.add('active');

    // ждём, пока функция появится в window (на случай порядка загрузки)
    let tries = 0;
    const waitInit = setInterval(() => {
      if (typeof window[cfg.init] === 'function') {
        clearInterval(waitInit);
        window[cfg.init]();
      } else if (++tries > 50) {
        clearInterval(waitInit);
        console.error('Не дождались функции ' + cfg.init);
      }
    }, 50);

  } catch (err) {
    console.error(err);
    app.innerHTML = '<p style="padding:20px;color:#a00;">Ошибка загрузки: ' + err.message + '</p>';
  }
}

window.showScreen = showScreen;

// Старт, когда DOM готов
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => showScreen(1));
} else {
  showScreen(1);
}
