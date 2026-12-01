document.addEventListener('DOMContentLoaded', () => {
  const page = document.querySelector('.projects-page');
  const dialog = document.getElementById('projectDialog');
  if (!page || !dialog || typeof dialog.showModal !== 'function') return;

  const mobile = window.matchMedia('(max-width: 768px)');
  const title = document.getElementById('project-dialog-title');
  const image = document.getElementById('project-dialog-image');
  const details = document.getElementById('project-dialog-details');
  const gallery = document.getElementById('project-dialog-gallery');
  const count = document.getElementById('project-image-count');
  const content = dialog.querySelector('.skills-dialog-content');
  let images = [];
  let index = 0;
  let opener;
  let scrollPosition = 0;
  let touchStart = null;

  function updateImage() {
    image.src = images[index];
    image.alt = `${title.textContent} — screenshot ${index + 1} of ${images.length}`;
    count.textContent = `${index + 1} / ${images.length}`;
  }

  function changeImage(direction) {
    if (images.length < 2) return;
    index = (index + direction + images.length) % images.length;
    updateImage();
  }

  page.querySelectorAll('.projects-grid > .glass-box').forEach(card => {
    const name = card.querySelector('h3').textContent;
    const thumbnail = card.querySelector('.project-image-container img');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'project-tile';
    button.setAttribute('aria-haspopup', 'dialog');
    button.setAttribute('aria-controls', 'projectDialog');
    const preview = thumbnail.cloneNode(true);
    preview.className = 'project-tile-image';
    preview.alt = '';
    const text = document.createElement('span');
    text.className = 'project-tile-text';
    const label = document.createElement('span');
    label.className = 'project-tile-name';
    label.textContent = name;
    const hint = document.createElement('span');
    hint.className = 'project-tile-hint';
    hint.textContent = 'View details ↗';
    text.append(label, hint);
    button.append(preview, text);
    card.before(button);

    button.addEventListener('click', () => {
      if (!mobile.matches || dialog.open) return;
      title.textContent = name;
      images = window.portfolioGalleries?.[card.dataset.gallery] || [thumbnail.getAttribute('src')];
      index = 0;
      updateImage();
      gallery.hidden = images.length < 2;
      details.replaceChildren(card.querySelector('.project-desc').cloneNode(true), card.querySelector('.project-tags').cloneNode(true));
      const link = card.querySelector('a.btn-project');
      if (link) details.append(link.cloneNode(true));
      opener = button;
      scrollPosition = window.scrollY;
      document.documentElement.style.setProperty('--skills-scroll-top', `-${scrollPosition}px`);
      document.documentElement.classList.add('skills-dialog-open');
      dialog.showModal();
      content.scrollTop = 0;
    });
  });

  document.getElementById('project-image-prev').addEventListener('click', () => changeImage(-1));
  document.getElementById('project-image-next').addEventListener('click', () => changeImage(1));
  dialog.querySelector('.skills-dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      event.preventDefault();
      dialog.close();
    }
    if (images.length > 1 && ['ArrowLeft', 'ArrowRight'].includes(event.key)) {
      event.preventDefault();
      changeImage(event.key === 'ArrowLeft' ? -1 : 1);
    }
  });
  dialog.addEventListener('click', event => {
    const bounds = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) dialog.close();
  });
  image.addEventListener('touchstart', event => { touchStart = event.changedTouches[0]; }, { passive: true });
  image.addEventListener('touchend', event => {
    if (!touchStart) return;
    const dx = event.changedTouches[0].clientX - touchStart.clientX;
    const dy = event.changedTouches[0].clientY - touchStart.clientY;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) changeImage(dx < 0 ? 1 : -1);
    touchStart = null;
  }, { passive: true });
  image.addEventListener('touchcancel', () => { touchStart = null; }, { passive: true });
  dialog.addEventListener('close', () => {
    document.documentElement.classList.remove('skills-dialog-open');
    document.documentElement.style.removeProperty('--skills-scroll-top');
    window.scrollTo({ top: scrollPosition, behavior: 'instant' });
    if (mobile.matches) opener?.focus({ preventScroll: true });
    touchStart = null;
  });
  mobile.addEventListener('change', event => {
    if (!event.matches && dialog.open) dialog.close();
  });
  page.classList.add('projects-enhanced');
});
