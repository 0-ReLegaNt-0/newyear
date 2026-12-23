window.initScreen3 = function() {
  const statLine = document.getElementById('statLine');
  const statsProgress = document.getElementById('statsProgress');
  const btnPrev = document.getElementById('btnStatPrev');
  const btnNext = document.getElementById('btnStatNext');
  const characterLine = document.getElementById('characterLine');
  const characterWrap = document.getElementById('characterWrap');

  const stats = window.TEXTS.yearStats;
  let statIndex = 0;
  let statBusy = false;

  function updateStatUI() {
    statLine.classList.remove('show');
    setTimeout(() => {
      statLine.textContent = stats[statIndex];
      statLine.classList.add('show');
      statsProgress.textContent = `${statIndex + 1} / ${stats.length}`;

      // Кнопка Назад появляется со 2-го итога
      if (statIndex > 0) {
        btnPrev.classList.remove('hidden');
      } else {
        btnPrev.classList.add('hidden');
      }

      // На последнем итоге меняем текст кнопки
      if (statIndex === stats.length - 1) {
        btnNext.textContent = 'Дальше →';
        btnNext.classList.add('finish');
      } else {
        btnNext.textContent = 'Далее →';
        btnNext.classList.remove('finish');
      }

      statBusy = false;
    }, 250);
  }

  // Первая строка
  statLine.textContent = stats[0];
  statLine.classList.add('show');
  statsProgress.textContent = `1 / ${stats.length}`;

  btnNext.addEventListener('click', () => {
    if (statBusy) return;
    statBusy = true;

    // Если дошли до конца — переключаем экран
    if (statIndex >= stats.length - 1) {
      // window.showScreen(4);
      alert('Переход на экран 4 (заглушка)');
      statBusy = false;
      return;
    }

    statIndex++;
    updateStatUI();
  });

  btnPrev.addEventListener('click', () => {
    if (statBusy) return;
    if (statIndex <= 0) return;
    statBusy = true;

    statIndex--;
    updateStatUI();
  });

  // --- Реплики персонажа (только по клику) ---
  const lines = window.TEXTS.characterLines;
  let lineIndex = 0;

  function showCharLine(index) {
    characterLine.classList.add('fade');
    setTimeout(() => {
      characterLine.textContent = lines[index % lines.length];
      characterLine.classList.remove('fade');
    }, 200);
  }

  characterLine.textContent = lines[0];

  characterWrap.addEventListener('click', () => {
    lineIndex = (lineIndex + 1) % lines.length;
    showCharLine(lineIndex);
  });
};
