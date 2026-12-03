(function () {
  const SLIDE_WIDTH = 1280;
  const SLIDE_HEIGHT = 720;

  const slides = Array.from(document.querySelectorAll('.slide'));
  const totalSlides = slides.length;
  const stage = document.getElementById('deckStage');

  const btnPrev = document.getElementById('btnPrev');
  const btnNext = document.getElementById('btnNext');
  const btnGrid = document.getElementById('btnGrid');
  const btnFullscreen = document.getElementById('btnFullscreen');
  const btnPdf = document.getElementById('btnPdf');
  const slideCounter = document.getElementById('slideCounter');

  const overviewOverlay = document.getElementById('overviewOverlay');
  const overviewGrid = document.getElementById('overviewGrid');
  const btnCloseOverview = document.getElementById('btnCloseOverview');

  const tabButtons = Array.from(document.querySelectorAll('.tab-btn'));
  const fishbonePanels = Array.from(document.querySelectorAll('.fishbone-panel'));

  let currentIndex = 0;

  function pad2(num) {
    return String(num).padStart(2, '0');
  }

  function updateStageScale() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const scale = Math.min(vw / SLIDE_WIDTH, vh / SLIDE_HEIGHT);
    document.documentElement.style.setProperty('--slide-scale', String(scale));
    if (stage) {
      stage.style.transform = `scale(${scale})`;
    }
  }

  function showSlide(index, updateHash = true) {
    const clamped = Math.max(0, Math.min(totalSlides - 1, index));
    currentIndex = clamped;

    slides.forEach((slide, i) => {
      slide.classList.toggle('is-active', i === clamped);
    });

    const label = `${pad2(clamped + 1)} / ${pad2(totalSlides)}`;
    slideCounter.textContent = label;
    btnPrev.disabled = clamped === 0;
    btnNext.disabled = clamped === totalSlides - 1;

    updateOverviewHighlight();

    if (updateHash) {
      const targetHash = `#slide-${pad2(clamped + 1)}`;
      if (window.location.hash !== targetHash) {
        history.replaceState(null, '', targetHash);
      }
    }
  }

  function nextSlide() {
    if (currentIndex < totalSlides - 1) {
      showSlide(currentIndex + 1);
    }
  }

  function prevSlide() {
    if (currentIndex > 0) {
      showSlide(currentIndex - 1);
    }
  }

  function buildOverview() {
    overviewGrid.innerHTML = '';
    slides.forEach((slide, index) => {
      const num = pad2(index + 1);
      const kicker = slide.dataset.kicker || `Slide ${num}`;
      const title = slide.dataset.title || `Slide ${num}`;

      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = 'overview-tile';
      tile.dataset.index = String(index);
      tile.innerHTML = `
        <div class="overview-tile-top">
          <span class="overview-num">${num}</span>
          <span class="overview-kicker">${kicker}</span>
        </div>
        <div class="overview-title">${title}</div>
      `;

      tile.addEventListener('click', () => {
        showSlide(index);
        closeOverview();
      });

      overviewGrid.appendChild(tile);
    });
    updateOverviewHighlight();
  }

  function updateOverviewHighlight() {
    const tiles = overviewGrid.querySelectorAll('.overview-tile');
    tiles.forEach((tile, i) => {
      tile.classList.toggle('is-current', i === currentIndex);
    });
  }

  function isOverviewOpen() {
    return overviewOverlay.classList.contains('is-open');
  }

  function openOverview() {
    overviewOverlay.classList.add('is-open');
    btnGrid.setAttribute('aria-expanded', 'true');
  }

  function closeOverview() {
    overviewOverlay.classList.remove('is-open');
    btnGrid.setAttribute('aria-expanded', 'false');
  }

  function toggleOverview() {
    if (isOverviewOpen()) {
      closeOverview();
    } else {
      openOverview();
    }
  }

  async function toggleFullscreen() {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (err) {
      console.error('Fullscreen error:', err);
    }
  }

  function syncFullscreenButton() {
    const isFs = Boolean(document.fullscreenElement);
    document.body.classList.toggle('is-fullscreen', isFs);
    if (isFs) {
      btnFullscreen.textContent = 'Keluar (F)';
    } else {
      btnFullscreen.textContent = 'Fullscreen (F)';
    }
    updateStageScale();
  }

  function activateFishboneTab(tabKey) {
    tabButtons.forEach((btn) => {
      const isMatch = btn.dataset.tab === tabKey;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
    });

    fishbonePanels.forEach((panel) => {
      const isMatch = panel.id === `panel-${tabKey}`;
      panel.classList.toggle('is-active', isMatch);
    });
  }

  function isTextInputFocused() {
    const el = document.activeElement;
    if (!el) return false;
    const tag = el.tagName.toLowerCase();
    return tag === 'input' || tag === 'textarea' || tag === 'select' || el.isContentEditable;
  }

  function readInitialSlideFromHash() {
    const match = window.location.hash.match(/^#slide-(\d+)$/i);
    if (!match) return 0;
    const parsed = parseInt(match[1], 10);
    if (Number.isNaN(parsed)) return 0;
    return Math.max(0, Math.min(totalSlides - 1, parsed - 1));
  }

  // Event Listeners
  btnPrev.addEventListener('click', prevSlide);
  btnNext.addEventListener('click', nextSlide);
  btnGrid.addEventListener('click', toggleOverview);
  btnCloseOverview.addEventListener('click', closeOverview);
  btnFullscreen.addEventListener('click', toggleFullscreen);
  btnPdf.addEventListener('click', () => window.print());

  overviewOverlay.addEventListener('click', (e) => {
    if (e.target === overviewOverlay) {
      closeOverview();
    }
  });

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activateFishboneTab(btn.dataset.tab);
    });
  });

  document.addEventListener('fullscreenchange', syncFullscreenButton);
  window.addEventListener('resize', updateStageScale);
  window.addEventListener('hashchange', () => {
    showSlide(readInitialSlideFromHash(), false);
  });

  document.addEventListener('keydown', (e) => {
    if (isTextInputFocused()) return;

    if (e.key === 'Escape' && isOverviewOpen()) {
      e.preventDefault();
      closeOverview();
      return;
    }

    if (e.key === 'g' || e.key === 'G') {
      if (!e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        toggleOverview();
      }
      return;
    }

    if (e.key === 'f' || e.key === 'F') {
      if (!e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        toggleFullscreen();
      }
      return;
    }

    if (isOverviewOpen()) return;

    if (e.key === 'ArrowRight') {
      e.preventDefault();
      nextSlide();
    } else if (e.key === ' ') {
      const activeTag = document.activeElement ? document.activeElement.tagName.toLowerCase() : '';
      if (activeTag !== 'button') {
        e.preventDefault();
        nextSlide();
      }
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prevSlide();
    } else if (e.key === 'Home') {
      e.preventDefault();
      showSlide(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      showSlide(totalSlides - 1);
    }
  });

  // Init
  buildOverview();
  updateStageScale();
  showSlide(readInitialSlideFromHash(), false);
})();
