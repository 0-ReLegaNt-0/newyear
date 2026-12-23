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

      if (statIndex > 0) {
        btnPrev.classList.remove('hidden');
      } else {
        btnPrev.classList.add('hidden');
      }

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

  statLine.textContent = stats[0];
  statLine.classList.add('show');
  statsProgress.textContent = `1 / ${stats.length}`;

  btnNext.addEventListener('click', () => {
    if (statBusy) return;
    statBusy = true;

    if (statIndex >= stats.length - 1) {
      window.showScreen(4); // если 4-й ещё нет — поставь заглушку ниже
      // alert('Экран 4 (заглушка)');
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
