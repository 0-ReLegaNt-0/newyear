window.initScreen1 = function() {
  const elementIcons = document.querySelectorAll('#elementsRow .element-icon');
  const logLine = document.getElementById('logLine');
  const progressFill = document.getElementById('progressFill');
  const loadingHint = document.getElementById('loadingHint');

  let currentLineIndex = 0;
  let progress = 0;
  let lineTimer = null;
  let progressInterval = null;
  let lineLocked = false;
  let finished = false; // защита от повторного запуска

  const lines = window.TEXTS.loadingLines;

  function startElementsAnimation() {
    elementIcons.forEach((icon, index) => {
      setTimeout(() => icon.classList.add('lit'), index * 400);
    });
  }

  function updateProgress(target) {
    progress = target;
    progressFill.style.width = `${progress}%`;
  }

  function showLine(index) {
    if (finished) return;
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

    // Заморозка на 3-й строке
    if (index === 3) {
      clearInterval(progressInterval);
      progressInterval = null;
      progressFill.style.transition = 'none';
    }

    // Глитч на 7-й
    if (index === 7) {
      logLine.classList.add('glitch');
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
        logLine.textContent = window.TEXTS.shadersOff;
        logLine.classList.remove('glitch');

        // Резкий добег до 100
        progressFill.style.transition = 'none';
        progressFill.style.width = `${progress}%`;
        void progressFill.offsetWidth;
        progressFill.style.transition = 'width 0.6s ease';
        progressFill.style.width = '100%';

        finished = true;
        setTimeout(finishLoading, 1500);
      } else {
        showLine(index + 1);
      }
    }, delay);
  }

  function finishLoading() {
    if (progressInterval) clearInterval(progressInterval);
    clearTimeout(lineTimer);
    window.showScreen(2);
  }

  function onClick() {
    if (lineLocked || finished) return;
    clearTimeout(lineTimer);
    showLine(currentLineIndex + 1);
  }

  document.addEventListener('click', onClick);

  startElementsAnimation();
  showLine(0);

  progressInterval = setInterval(() => {
    if (progress < 90) {
      const step = progress < 50 ? 1 : 0.5;
      progress += step;
      updateProgress(progress);
    }
  }, 400);
};
