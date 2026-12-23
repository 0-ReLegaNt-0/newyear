window.initScreen3 = function() {
  const statsList = document.getElementById('statsList');
  const statLine = document.getElementById('statLine');
  const statsProgress = document.getElementById('statsProgress');
  const characterLine = document.getElementById('characterLine');
  const characterWrap = document.getElementById('characterWrap');

  const stats = window.TEXTS.yearStats;
  let statIndex = 0;
  let statBusy = false;

  // Показ первой строки
  statLine.textContent = stats[0];
  statLine.classList.add('show');
  statsProgress.textContent = `1 / ${stats.length}`;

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

  statsList.addEventListener('click', nextStat);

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

  // Первая фраза
  characterLine.textContent = lines[0];

  characterWrap.addEventListener('click', () => {
    lineIndex = (lineIndex + 1) % lines.length;
    showCharLine(lineIndex);
  });
};
