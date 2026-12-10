const serviceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const strip = document.querySelector('[data-moving-strip]');
const track = strip.querySelector('.service-track');
const duplicate = track.querySelector('.service-grid').cloneNode(true);
duplicate.setAttribute('aria-hidden', 'true');
duplicate.querySelectorAll('a').forEach(link => link.tabIndex = -1);

function updateServiceMotion() {
  if (serviceMotion.matches) {
    duplicate.remove();
    strip.classList.remove('is-moving');
    return;
  }
  track.append(duplicate);
  strip.classList.add('is-moving');
}

serviceMotion.addEventListener('change', updateServiceMotion);
updateServiceMotion();
