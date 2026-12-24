const app = document.getElementById('app');

const screens = {
  1: { html: 'screens/screen1.html', init: 'initScreen1' },
  2: { html: 'screens/screen2.html', init: 'initScreen2' },
  3: { html: 'screens/screen3.html', init: 'initScreen3' },
  4: { html: 'screens/screen4.html', init: 'initScreen4' },
  5: { html: 'screens/screen5.html', init: 'initScreen5' },
  6: { html: 'screens/screen6.html', init: 'initScreen6' },
  7: { html: 'screens/screen7.html', init: 'initScreen7' },
  8: { html: 'screens/screen8.html', init: 'initScreen8' },
  9: { html: 'screens/screen9.html', init: 'initScreen9' },
  10: { html: 'screens/screen10.html', init: 'initScreen10' }
};

let currentScreen = null;

// Предзагрузка ассетов (картинки, видео, музыка)
if (window.preloadImages) {
  window.preloadImages();
}

async function showScreen(num) {
  if (currentScreen === num) return;

  const cfg = screens[num];
  if (!cfg) return;

  try {
    const res = await fetch(cfg.html + '?v=' + Date.now());
    if (!res.ok) throw new Error('Не загрузился ' + cfg.html);
    const html = await res.text();

    app.innerHTML = html;

    const screenEl = app.querySelector('.screen');
    if (screenEl) screenEl.classList.add('active');

    if (window.playMusicForScreen) {
      window.playMusicForScreen(num);
    }

    currentScreen = num;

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

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => showScreen(1));
} else {
  showScreen(1);
}
