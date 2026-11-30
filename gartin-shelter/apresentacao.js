/**
 * Gartin Shelter - Controle da apresentação interativa
 * Suporta navegação por teclado (Setas, Espaço, PageUp/PageDown, Home/End, F),
 * alternância entre modo Slides e Página inteira, tela cheia e exportação PDF.
 */
document.addEventListener('DOMContentLoaded', () => {
  if (typeof lucide !== 'undefined' && lucide.createIcons) {
    lucide.createIcons();
  }

  const html = document.documentElement;
  const slides = Array.from(document.querySelectorAll('.slide'));
  const dots = Array.from(document.querySelectorAll('.deck-dots button[data-goto]'));
  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');
  const counterEl = document.getElementById('slide-counter');
  const titleEl = document.getElementById('slide-title-label');
  const progressBar = document.getElementById('progress-bar');
  const btnSlides = document.getElementById('btn-modo-slides');
  const btnLeitura = document.getElementById('btn-modo-leitura');
  const btnFullscreen = document.getElementById('btn-fullscreen');
  const btnPrint = document.getElementById('btn-print');

  let atual = 0;

  function mostrarSlide(indice, atualizarHash = true) {
    atual = Math.max(0, Math.min(slides.length - 1, indice));

    slides.forEach((s, i) => {
      s.classList.toggle('is-active', i === atual);
      if (i === atual && html.getAttribute('data-modo') === 'slides') {
        s.scrollTop = 0;
      }
    });

    dots.forEach((d, i) => {
      d.classList.toggle('active', i === atual);
      if (i === atual) d.setAttribute('aria-current', 'step');
      else d.removeAttribute('aria-current');
    });

    if (btnPrev) btnPrev.disabled = atual === 0;
    if (btnNext) btnNext.disabled = atual === slides.length - 1;
    if (counterEl) counterEl.textContent = `Slide ${atual + 1} de ${slides.length}`;
    if (titleEl) titleEl.textContent = slides[atual].getAttribute('data-titulo') || '';
    if (progressBar) progressBar.style.width = `${((atual + 1) / slides.length) * 100}%`;

    if (atualizarHash) {
      history.replaceState(null, '', `#slide-${atual + 1}`);
    }

    if (html.getAttribute('data-modo') === 'leitura') {
      slides[atual].scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function definirModo(modo) {
    html.setAttribute('data-modo', modo);
    btnSlides?.setAttribute('aria-pressed', String(modo === 'slides'));
    btnLeitura?.setAttribute('aria-pressed', String(modo === 'leitura'));
    if (modo === 'slides') {
      window.scrollTo(0, 0);
      mostrarSlide(atual, false);
    }
  }

  // Lê o hash inicial (#slide-3) se existir
  const hashInicial = location.hash.match(/^#slide-(\d+)$/);
  if (hashInicial) {
    const n = parseInt(hashInicial[1], 10) - 1;
    if (!Number.isNaN(n)) atual = Math.max(0, Math.min(slides.length - 1, n));
  }
  mostrarSlide(atual, false);

  dots.forEach((btn) => {
    btn.addEventListener('click', () => {
      const alvo = parseInt(btn.getAttribute('data-goto') || '0', 10);
      mostrarSlide(alvo);
    });
  });

  btnPrev?.addEventListener('click', () => mostrarSlide(atual - 1));
  btnNext?.addEventListener('click', () => mostrarSlide(atual + 1));
  btnSlides?.addEventListener('click', () => definirModo('slides'));
  btnLeitura?.addEventListener('click', () => definirModo('leitura'));

  btnFullscreen?.addEventListener('click', () => {
    if (!document.fullscreenElement) {
      definirModo('slides');
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  });

  btnPrint?.addEventListener('click', () => {
    window.print();
  });

  document.addEventListener('keydown', (e) => {
    if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;

    if (e.key === 'f' || e.key === 'F') {
      if (!e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        btnFullscreen?.click();
      }
      return;
    }

    if (html.getAttribute('data-modo') !== 'slides' || window.innerWidth < 960) return;

    if (e.key === 'ArrowRight' || e.key === 'PageDown' || (e.key === ' ' && !e.shiftKey)) {
      if (e.target?.tagName === 'BUTTON' && e.key === ' ') return;
      e.preventDefault();
      mostrarSlide(atual + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp' || (e.key === ' ' && e.shiftKey)) {
      e.preventDefault();
      mostrarSlide(atual - 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      mostrarSlide(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      mostrarSlide(slides.length - 1);
    }
  });
});
