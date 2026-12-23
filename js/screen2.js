window.initScreen2 = function() {
  const choiceButtons = document.querySelectorAll('#elementsGrid .element-choice');
  const reactionLine1 = document.getElementById('reactionLine1');
  const reactionLine2 = document.getElementById('reactionLine2');
  const btnNext = document.getElementById('btnNext');

  document.getElementById('screen2Title').textContent = window.TEXTS.screen2.title;
  document.getElementById('screen2Subtitle').textContent = window.TEXTS.screen2.subtitle;

  let selectedElement = null;

  choiceButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      choiceButtons.forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');

      const el = btn.dataset.element;
      selectedElement = el;

      reactionLine1.textContent = window.TEXTS.elementReactions[el];
      reactionLine2.textContent = window.TEXTS.elementSecondLines[el];

      btnNext.classList.remove('hidden');
      btnNext.textContent = window.TEXTS.screen2.nextButton;
    });
  });

  btnNext.addEventListener('click', () => {
    window.selectedElement = selectedElement;
    console.log('Выбран элемент:', selectedElement);
    // Пока заглушка. Позже: window.showScreen(3);
    alert('Экран 3 (заглушка). Выбран: ' + selectedElement);
  });
};
