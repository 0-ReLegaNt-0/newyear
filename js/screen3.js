window.initScreen3 = function() {
  const statsList = document.getElementById('statsList');
  const statLine = document.getElementById('statLine');
  const statsProgress = document.getElementById('statsProgress');
  const speechBubble = document.getElementById('speechBubble');
  const characterLine = document.getElementById('characterLine');
  const characterWrap = document.getElementById('characterWrap');

  const stats = window.TEXTS.yearStats;
  let statIndex = -1;
  let statBusy = false;

  // Показ статистики по клику
  function nextStat() {
    if (statBusy) return;
    if (statIndex >= stats.length - 1) return;

    statBusy = true;
    statLine.classList.remove('show');

    setTimeout(() => {
      statIndex++;
      statLine.textContent = stats[statIndex];
      statLine.classList.add('show');
      statsProgress.textContent = `${statIndex + 1} / ${stats.length}`;
      statBusy = false;
    }, 250);
  }

  // Первая строка сразу
  statIndex = 0;
  statLine.textContent = stats[0];
  statLine.classList.add('show');
  statsProgress.textContent = `1 / ${stats.length}`;

  // Клик по левой панели листает статистику
  statsList.addEventListener('click', nextStat);

  // --- Реплики персонажа ---
  const lines = window.TEXTS.characterLines;
  let lineIndex = 0;
  let charTimer = null;

  function showCharLine(index) {
    characterLine.classList.add('fade');
    setTimeout(() => {
      characterLine.textContent = lines[index % lines.length];
      characterLine.classList.remove('fade');
    }, 200);
  }

  function startCharRotation() {
    showCharLine(lineIndex);
    charTimer = setInterval(() => {
      lineIndex = (lineIndex + 1) % lines.length;
      showCharLine(lineIndex);
    }, 2000);
  }

  // Клик по персонажу — сразу меняем фразу и сбрасываем таймер
  characterWrap.addEventListener('click', () => {
    clearInterval(charTimer);
    lineIndex = (lineIndex + 1) % lines.length;
    showCharLine(lineIndex);
    startCharRotation();
  });

  startCharRotation();
};
