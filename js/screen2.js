window.initScreen2 = function() {
  const grid = document.getElementById('elementsGrid');
  const choiceButtons = grid.querySelectorAll('.element-choice');
  const reactionLine1 = document.getElementById('reactionLine1');
  const reactionLine2 = document.getElementById('reactionLine2');
  const btnNext = document.getElementById('btnNext');

  document.getElementById('screen2Title').textContent = window.TEXTS.screen2.title;
  document.getElementById('screen2Subtitle').textContent = window.TEXTS.screen2.subtitle;

  const total = choiceButtons.length;
  const radius = 120;

  // Скрываем до расстановки, чтобы не видеть столбик
  grid.style.opacity = '0';

  choiceButtons.forEach((btn, i) => {
    const angle = (i / total) * Math.PI * 2 - Math.PI / 2;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    btn.dataset.x = x;
    btn.dataset.y = y;
    btn.style.transform = `translate(${x}px, ${y}px)`;
  });

  // Показываем после расстановки
  requestAnimationFrame(() => {
    grid.style.opacity = '1';
  });

  let selectedBtn = null;
  let selectedElement = null;

  choiceButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      if (selectedBtn === btn) return;

      if (selectedBtn) {
        selectedBtn.classList.remove('selected');
        selectedBtn.style.transform = `translate(${selectedBtn.dataset.x}px, ${selectedBtn.dataset.y}px)`;
      }

      btn.classList.add('selected');
      btn.style.transform = `translate(0px, 0px) scale(1.4)`;

      selectedBtn = btn;
      selectedElement = btn.dataset.element;

      reactionLine1.textContent = window.TEXTS.elementReactions[selectedElement];
      reactionLine2.textContent = window.TEXTS.elementSecondLines
        ? window.TEXTS.elementSecondLines[selectedElement]
        : '';

      btnNext.classList.remove('hidden');
      btnNext.textContent = window.TEXTS.screen2.nextButton;
    });
  });

  btnNext.addEventListener('click', () => {
    window.selectedElement = selectedElement;
    console.log('Выбран элемент:', selectedElement);
    // window.showScreen(3);
    alert('Экран 3 (заглушка). Выбран: ' + selectedElement);
  });
};
