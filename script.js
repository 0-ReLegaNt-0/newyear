const app = document.getElementById('app');

const screens = {
  1: { html: 'screens/screen1.html', init: () => window.initScreen1 && window.initScreen1() },
  2: { html: 'screens/screen2.html', init: () => window.initScreen2 && window.initScreen2() },
};

async function showScreen(num) {
  const cfg = screens[num];
  if (!cfg) return;

  try {
    const res = await fetch(cfg.html + '?v=' + Date.now()); // сброс кэша
    if (!res.ok) throw new Error('Не загрузился ' + cfg.html);
    const html = await res.text();

    app.innerHTML = html;

    const screenEl = app.querySelector('.screen');
    if (screenEl) screenEl.classList.add('active');

    if (cfg.init) cfg.init();
  } catch (err) {
    console.error(err);
    app.innerHTML = '<p style="padding:20px;color:#a00;">Ошибка загрузки: ' + err.message + '</p>';
  }
}

window.showScreen = showScreen;

// Старт
showScreen(1);
