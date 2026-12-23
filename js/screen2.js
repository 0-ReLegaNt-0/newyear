window.initScreen2 = function() {
  const grid = document.getElementById('elementsGrid');
  const choiceButtons = grid.querySelectorAll('.element-choice');
  const reactionLine1 = document.getElementById('reactionLine1');
  const reactionLine2 = document.getElementById('reactionLine2');
  const btnNext = document.getElementById('btnNext');

  document.getElementById('screen2Title').textContent = window.TEXTS.screen2.title;
  document.getElementById('screen2Subtitle').textContent = window.TEXTS.screen2.subtitle;

  const total = choiceButtons.length;
  const radius = 130; // радиус круга

  // Расставляем кнопки по кругу
  choiceButtons.forEach((btn, i) => {
    const angle = (i / total) * Math.PI * 2 - Math.PI / 2; // старт сверху
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    btn.dataset.x = x;
    btn.dataset.y = y;
    btn.style.transform = `translate(${x}px, ${y}px)`;
  });

  let selectedElement = null;
  let selectedBtn = null;

  choiceButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // если уже выбран этот же — ничего не делаем
      if (selectedBtn === btn) return;

      // Вернуть предыдущий на его место
      if (selectedBtn) {
        selectedBtn.classList.remove('selected');
        selectedBtn.style.transform = `translate(${selectedBtn.dataset.x}px, ${selectedBtn.dataset.y}px)`;
      }

      // Новый — в центр
      btn.classList.add('selected');
      btn.style.transform = `translate(0px, 0px) scale(1.35)`;

      selectedBtn = btn;
      selectedElement = btn.dataset.element;

      reactionLine1.textContent = window.TEXTS.elementReactions[selectedElement];
      reactionLine2.textContent = window.TEXTS.elementSecondLines[selectedElement];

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
