const menu = document.querySelector('.menu-button');
const links = document.querySelector('.nav-links');
if (menu && links) {
  menu.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
  });
}

const contactForm = document.querySelector('[data-mail-form]');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(contactForm);
    const subject = encodeURIComponent(`Mylasana Anfrage: ${data.get('interest') || 'Kennenlerngespräch'}`);
    const body = encodeURIComponent([
      `Name: ${data.get('name') || ''}`,
      `E-Mail: ${data.get('email') || ''}`,
      `Unternehmen: ${data.get('company') || ''}`,
      '',
      data.get('message') || ''
    ].join('\n'));
    window.location.href = `mailto:Laura.Theweleit@gmail.com?subject=${subject}&body=${body}`;
  });
}


const journey = document.querySelector('[data-journey]');
if (journey) {
  const slides = [...journey.querySelectorAll('[data-journey-slide]')];
  const stage = journey.querySelector('.journey-stage');
  const controls = journey.querySelector('.journey-controls');
  const status = journey.querySelector('[data-journey-status]');
  const selectors = slides.map((slide) => slide.querySelector('.journey-select'));
  let current = 0;
  let touchStart = null;

  function showSlide(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, position) => {
      const offset = (position - current + slides.length) % slides.length;
      slide.dataset.position = ['center', 'right', 'left'][offset];
      slide.querySelector('.journey-copy').setAttribute('aria-hidden', String(offset !== 0));
      selectors[position].hidden = offset === 0;
    });
    status.textContent = `${current + 1} von ${slides.length}`;
  }

  journey.querySelector('[data-journey-prev]').addEventListener('click', () => showSlide(current - 1));
  journey.querySelector('[data-journey-next]').addEventListener('click', () => showSlide(current + 1));
  selectors.forEach((button, index) => {
    button.addEventListener('click', () => {
      showSlide(index);
      journey.querySelector('[data-journey-next]').focus({ preventScroll: true });
    });
  });
  stage.addEventListener('touchstart', (event) => {
    touchStart = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });

  stage.addEventListener('touchcancel', () => {
    touchStart = null;
  }, { passive: true });

  stage.addEventListener('touchend', (event) => {
    const start = touchStart;
    touchStart = null;
    if (!start || event.touches.length) return;

    const end = event.changedTouches[0];
    const x = end.clientX - start.clientX;
    const y = end.clientY - start.clientY;
    if (Math.abs(x) < 40 || Math.abs(x) <= Math.abs(y) * 1.25) return;

    if (event.cancelable) event.preventDefault();
    showSlide(current + (x < 0 ? 1 : -1));
  }, { passive: false });

  showSlide(0);
  journey.classList.add('journey-ready');
  controls.hidden = false;
}
