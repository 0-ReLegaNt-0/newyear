const elementsRow = document.getElementById('elementsRow');
const elementIcons = elementsRow.querySelectorAll('.element-icon');
const logLine = document.getElementById('logLine');
const progressFill = document.getElementById('progressFill');
const loadingHint = document.getElementById('loadingHint');
const screenLoading = document.getElementById('screen-loading');

let currentLineIndex = 0;
let progress = 0;
let lineTimer = null;
let progressInterval = null;
let lineLocked = false;

const lines = [
  'Проверяем примогемы…',
  'Загружаем снег в Мондштадте…',
  'Будим Паймон…',
  'Загружаем шейдеры…',
  'Ну они точно загрузятся…',
  'Они же всегда грузились, вот и сегодня…',
  'Это же Геншин…',
  'Ну ладно, в честь праздников я отключу тебе шейдеры'
];

function startElementsAnimation() {
  elementIcons.forEach((icon, index) => {
    setTimeout(() => {
      icon.classList.add('lit');
    }, index * 400);
  });
}

function updateProgress(target) {
  progress = target;
  progressFill.style.width = `${progress}%`;
}

function showLine(index) {
  if (index >= lines.length) {
    finishLoading();
    return;
  }

  logLine.textContent = lines[index];
  logLine.classList.remove('glitch');

  if (index >= 3) {
    lineLocked = true;
    loadingHint.style.display = 'none';
  }

  // На строке 7 — замираем (transition off), чтобы «не грузилось»
  if (index === 7) {
    logLine.classList.add('glitch');
    progressFill.style.transition = 'none';
  }

  let delay = 2000;
  if (index === 3) delay = 3000;
  if (index === 4) delay = 3000;
  if (index === 5) delay = 4000;
  if (index === 6) delay = 3000;
  if (index === 7) delay = 4000;

  currentLineIndex = index;

  lineTimer = setTimeout(() => {
    if (index === 7) {
  logLine.textContent = 'Шейдеры отключены. Загрузка завершена.';
  logLine.classList.remove('glitch');

  // Принудительно применяем текущую ширину, чтобы transition сработал
  progressFill.style.transition = 'none';
  progressFill.style.width = `${progress}%`;
  void progressFill.offsetWidth; // форсируем reflow

  // Теперь включаем transition и добегаем до 100
  progressFill.style.transition = 'width 0.6s ease';
  progressFill.style.width = '100%';

  setTimeout(finishLoading, 1500);
} else {
      showLine(index + 1);
    }
  }, delay);
}

function finishLoading() {
  clearInterval(progressInterval);
  clearTimeout(lineTimer);
  screenLoading.classList.remove('active');
  console.log('Загрузка завершена — переход на экран 2 (заглушка)');
}

document.addEventListener('click', () => {
  if (lineLocked) return;
  clearTimeout(lineTimer);
  showLine(currentLineIndex + 1);
});

startElementsAnimation();
showLine(0);

// Прогресс «ползёт» медленно до 90% (имитация загрузки шейдеров)
progressInterval = setInterval(() => {
  if (progress < 90) {
    const step = progress < 50 ? 1 : 0.5;
    progress += step;
    updateProgress(progress);
  }
}, 400);
