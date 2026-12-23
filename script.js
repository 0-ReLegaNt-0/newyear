// --- Экран 1: Загрузка ---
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
let canSkip = true; // можно ли пролистывать (до строки 4)
let lineLocked = false; // залочено ли на строке 4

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

// Запуск зажигания элементов
function startElementsAnimation() {
  elementIcons.forEach((icon, index) => {
    setTimeout(() => {
      icon.classList.add('lit');
    }, index * 400);
  });
}

// Обновление прогресса
function updateProgress(target) {
  progress = target;
  progressFill.style.width = `${progress}%`;
}

// Показ строки
function showLine(index) {
  if (index >= lines.length) {
    finishLoading();
    return;
  }

  logLine.textContent = lines[index];
  logLine.classList.remove('glitch');

  // На строке 4 (индекс 3) и дальше — блокируем пролистывание
  if (index >= 3) {
    lineLocked = true;
    canSkip = false;
    loadingHint.style.display = 'none';
  }

  // Глитч на последней строке (индекс 7)
  if (index === 7) {
    logLine.classList.add('glitch');
    progressFill.style.transition = 'none'; // стопаем прогресс
  }

  // Тайминги
  let delay = 2000;
  if (index === 3) delay = 3000;
  if (index === 4) delay = 3000;
  if (index === 5) delay = 4000;
  if (index === 6) delay = 3000;
  if (index === 7) delay = 4000;

  currentLineIndex = index;

  lineTimer = setTimeout(() => {
    if (index === 7) {
      // После глитча — «Шейдеры отключены»
      logLine.textContent = 'Шейдеры отключены. Загрузка завершена.';
      logLine.classList.remove('glitch');
      updateProgress(100);
      setTimeout(finishLoading, 1500);
    } else {
      showLine(index + 1);
    }
  }, delay);
}

// Завершение загрузки
function finishLoading() {
  clearInterval(progressInterval);
  clearTimeout(lineTimer);
  // Пока просто скрываем экран (потом добавим переход на экран 2)
  screenLoading.classList.remove('active');
  console.log('Загрузка завершена — переход на следующий экран (пока заглушка)');
  // TODO: показать экран 2
}

// Клик — пролистывание
document.addEventListener('click', () => {
  if (lineLocked) return;
  if (!canSkip) return;

  clearTimeout(lineTimer);
  showLine(currentLineIndex + 1);
});

// Запуск
startElementsAnimation();
showLine(0);

// Авто-прогресс (медленный)
progressInterval = setInterval(() => {
  if (progress < 90 && !lineLocked) {
    progress += 1;
    updateProgress(progress);
  }
}, 500);
