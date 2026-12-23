// Роутер: загружает HTML экрана и вызывает его init-функцию
const app = document.getElementById('app');

const screens = {
  1: { html: 'screens/screen1.html', init: () => window.initScreen1 && window.initScreen1() },
  2: { html: 'screens/screen2.html', init: () => window.initScreen2 && window.initScreen2() },
  // 3: { html: 'screens/screen3.html', init: () => window.initScreen3 && window.initScreen3() },
};

let currentScreen = null;

async function showScreen(num) {
  if (currentScreen === num) return;
  const cfg = screens[num];
  if (!cfg) return;

  const res = await fetch(cfg.html);
  const html = await res.text();
  app.innerHTML = html;

  // Добавляем класс active
  const screenEl = app.querySelector('.screen');
  if (screenEl) screenEl.classList.add('active');

  // Показываем индикатор прогресса
  const indicator = document.getElementById('progressIndicator');
  if (indicator) indicator.textContent = `${num}/8`;

  currentScreen = num;

  // Вызываем init экрана (логика)
  cfg.init();
}

window.showScreen = showScreen;

// Старт
showScreen(1);
