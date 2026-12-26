const viewer = document.querySelector('#viewer');
const slides = document.querySelector('#slides');
const images = [...slides.querySelectorAll('img')];
const text = [...document.querySelectorAll('#transcript section')];
const previous = document.querySelector('#prev');
const next = document.querySelector('#next');
const expand = document.querySelector('#expand');
let index = 0;

function showSlide(target) {
  index = Math.max(0, Math.min(images.length - 1, target));
  images.forEach((image, i) => {
    image.hidden = i !== index;
    text[i].hidden = i !== index;
  });
  previous.disabled = index === 0;
  next.disabled = index === images.length - 1;
  document.querySelector('#count').textContent = (index + 1) + ' / ' + images.length;
  const hash = index ? '#slide-' + (index + 1) : '';
  history.replaceState(null, '', location.pathname + location.search + hash);
}

function readHash() {
  const number = Number(location.hash.match(/^#slide-(\d+)$/)?.[1]);
  showSlide((number || 1) - 1);
}

function setExpanded(active) {
  viewer.classList.toggle('expanded', active);
  expand.textContent = active ? 'Exit full screen' : 'Full screen';
  expand.setAttribute('aria-pressed', String(active));
  document.querySelectorAll('.topnav, .post, .footer').forEach(el => el.inert = active);
}

async function toggleScreen() {
  if (document.fullscreenElement === viewer) {
    await document.exitFullscreen();
  } else if (viewer.classList.contains('expanded')) {
    setExpanded(false);
  } else {
    // The fixed viewer also works in mobile browsers without native fullscreen.
    setExpanded(true);
    if (document.fullscreenEnabled) {
      try { await viewer.requestFullscreen(); } catch { /* Stay in the fixed viewer. */ }
    }
  }
}

window.addEventListener('hashchange', readHash);
document.addEventListener('fullscreenchange', () => setExpanded(document.fullscreenElement === viewer));
previous.addEventListener('click', () => showSlide(index - 1));
next.addEventListener('click', () => showSlide(index + 1));
expand.addEventListener('click', toggleScreen);
document.addEventListener('keydown', event => {
  if (event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return;
  switch (event.key) {
    case 'ArrowLeft': case 'PageUp': showSlide(index - 1); break;
    case 'ArrowRight': case 'PageDown': showSlide(index + 1); break;
    case 'Home': showSlide(0); break;
    case 'End': showSlide(images.length - 1); break;
    case 'f': toggleScreen(); break;
    case 'Escape': if (viewer.classList.contains('expanded')) toggleScreen(); break;
    default: return;
  }
  event.preventDefault();
});

let start;
slides.addEventListener('touchstart', e => {
  start = e.touches.length === 1 ? e.touches[0] : null;
}, { passive: true });
slides.addEventListener('touchcancel', () => { start = null; });
slides.addEventListener('touchend', e => {
  if (!start) return;
  const dx = e.changedTouches[0].clientX - start.clientX;
  const dy = e.changedTouches[0].clientY - start.clientY;
  start = null;
  if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) {
    showSlide(index + (dx < 0 ? 1 : -1));
  }
}, { passive: true });

viewer.classList.add('ready');
document.querySelector('#pager').hidden = expand.hidden = false;
document.querySelector('#transcript').open = matchMedia('(max-width: 720px)').matches;
readHash();
