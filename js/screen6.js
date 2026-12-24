window.initScreen6 = function() {
  const starAnim = document.getElementById('starAnim');
  const bannerArt = document.getElementById('bannerArt');
  const gachaVideo = document.getElementById('gachaVideo');
  const gachaNumber = document.getElementById('gachaNumber');
  const gachaMessage = document.getElementById('gachaMessage');
  const btnRoll = document.getElementById('btnRoll');
  const btnNext = document.getElementById('btnToScreen7');

  const TEXTS = window.TEXTS.gacha;
  let rollCount = 0;
  let rolling = false;

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function fallbackStar(isFiveStar) {
    if (!starAnim) return;
    starAnim.style.display = '';
    starAnim.classList.remove('play-4', 'play-5');
    void starAnim.offsetWidth;
    starAnim.classList.add(isFiveStar ? 'play-5' : 'play-4');
  }

  function playStarAnimation(isFiveStar) {
    const src = isFiveStar ? 'assets/videos/star5.mp4' : 'assets/videos/star4.mp4';

    if (gachaVideo) {
      gachaVideo.src = src;
      gachaVideo.classList.add('playing');
      starAnim.style.display = 'none';

      const playPromise = gachaVideo.play();
      if (playPromise && playPromise.catch) {
        playPromise.catch(() => {
          // Видео не загрузилось — fallback на CSS-звезду
          gachaVideo.classList.remove('playing');
          fallbackStar(isFiveStar);
        });
      }

      gachaVideo.onended = () => {
        gachaVideo.classList.remove('playing');
        starAnim.style.display = '';
      };
      return;
    }

    fallbackStar(isFiveStar);
  }

  function doRoll() {
    if (rolling) return;
    rolling = true;

    btnRoll.disabled = true;
    gachaNumber.classList.remove('show');
    gachaMessage.classList.remove('show');

    if (bannerArt) bannerArt.classList.add('hidden-art');

    let result;
    if (rollCount === 2) {
      result = 90;
    } else if (rollCount === 0) {
      result = randInt(8, 30);
    } else {
      result = randInt(35, 60);
    }

    playStarAnimation(result >= 90);

    setTimeout(() => {
      gachaNumber.textContent = result;
      gachaNumber.classList.add('show');

      if (rollCount === 2) {
        gachaMessage.textContent = TEXTS.guaranteed;
      } else if (rollCount === 0) {
        gachaMessage.textContent = TEXTS.bad;
      } else {
        gachaMessage.textContent = TEXTS.average;
      }
      gachaMessage.classList.add('show');

      if (bannerArt) bannerArt.classList.remove('hidden-art');

      rollCount++;

      if (rollCount >= 3) {
        btnRoll.classList.add('hidden');
        btnNext.classList.remove('hidden');
      } else {
        btnRoll.disabled = false;
        btnRoll.textContent = TEXTS.rollAgain;
      }

      rolling = false;
    }, 2000);
  }

  btnRoll.addEventListener('click', doRoll);

  btnNext.addEventListener('click', () => {
    window.showScreen(7);
  });
};
