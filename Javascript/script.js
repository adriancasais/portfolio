document.addEventListener('DOMContentLoaded', () => {
  const byId = id => document.getElementById(id);
  const body = document.body;
  const themeButton = byId('globalThemeBtn');
  const applyTheme = light => {
    body.classList.toggle('light-mode', light);
    if (byId('bgCanvas')?.style.display === 'none') {
      body.style.background = light ? '#eaf2f6' : '#0a192f';
    }
    if (body.dataset.customText === 'true') {
      body.style.setProperty('--text-white', light ? '#00614c' : '#00ffcc');
      body.style.setProperty('--text-gray', light ? '#285f50' : '#88ccaa');
    }
    if (themeButton) {
      themeButton.textContent = light ? '☾ Dark mode' : '☀ Light mode';
      themeButton.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
    }
  };
  try { applyTheme(localStorage.getItem('theme') === 'light'); } catch (_) { applyTheme(false); }
  themeButton?.addEventListener('click', () => {
    const light = !body.classList.contains('light-mode');
    applyTheme(light);
    try { localStorage.setItem('theme', light ? 'light' : 'dark'); } catch (_) {}
  });

  const menu = document.querySelector('.hamburger');
  const links = document.querySelector('.nav-links');
  const closeMenu = () => {
    menu?.classList.remove('active');
    links?.classList.remove('active');
    menu?.setAttribute('aria-expanded', 'false');
  };
  menu?.addEventListener('click', () => {
    const open = !links.classList.contains('active');
    menu.classList.toggle('active', open);
    links.classList.toggle('active', open);
    menu.setAttribute('aria-expanded', String(open));
  });
  links?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });

  const interactivePanel = byId('interactive-features');
  if (interactivePanel && typeof interactivePanel.showModal === 'function') {
    let interactiveOpener;
    let windowScroll = 0;
    let bodyScroll = 0;
    const showInteractive = opener => {
      if (interactivePanel.open) return;
      interactiveOpener = opener;
      windowScroll = window.scrollY;
      bodyScroll = body.scrollTop;
      document.documentElement.style.setProperty('--interactive-scroll-top', `-${windowScroll}px`);
      document.documentElement.classList.add('interactive-lab-open');
      interactivePanel.showModal();
      interactivePanel.querySelector('.interactive-dialog-close').focus({ preventScroll: true });
    };
    const openFromLink = event => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (window.location.hash !== '#interactive-features') history.pushState(history.state, '', '#interactive-features');
      showInteractive(event.currentTarget);
    };
    byId('interactive-features').querySelector('.interactive-dialog-close').addEventListener('click', () => interactivePanel.close());
    interactivePanel.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        event.preventDefault();
        interactivePanel.close();
      }
    });
    interactivePanel.addEventListener('click', event => {
      const bounds = interactivePanel.getBoundingClientRect();
      if (event.target === interactivePanel && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) interactivePanel.close();
    });
    interactivePanel.addEventListener('close', () => {
      document.documentElement.classList.remove('interactive-lab-open');
      document.documentElement.style.removeProperty('--interactive-scroll-top');
      body.scrollTop = bodyScroll;
      window.scrollTo({ top: windowScroll, behavior: 'instant' });
      if (window.location.hash === '#interactive-features') history.replaceState(history.state, '', window.location.pathname + window.location.search);
      const bounds = interactiveOpener?.getBoundingClientRect();
      const visible = bounds && bounds.right > 0 && bounds.left < window.innerWidth && bounds.bottom > 0 && bounds.top < window.innerHeight;
      const target = visible ? interactiveOpener : (menu && getComputedStyle(menu).display !== 'none' ? menu : document.querySelector('.nav-interactive-link'));
      target?.focus({ preventScroll: true });
    });
    document.querySelector('.nav-interactive-link')?.addEventListener('click', event => {
      openFromLink(event);
    });
    window.addEventListener('hashchange', () => {
      if (window.location.hash === '#interactive-features') showInteractive(document.querySelector('.nav-interactive-link'));
      else if (interactivePanel.open) interactivePanel.close();
    });
    if (window.location.hash === '#interactive-features') showInteractive(document.querySelector('.nav-interactive-link'));
  }

  const typeText = byId('typeText');
  if (typeText) typeText.textContent = 'Computer Science Student | Seeking IT Internship';

  // Keep mobile skill categories compact; native dialog provides focus trapping and Escape.
  const skillsPage = document.querySelector('.skills-page');
  const skillsDialog = byId('skillsDialog');
  if (skillsPage && skillsDialog && typeof skillsDialog.showModal === 'function') {
    const mobileSkills = window.matchMedia('(max-width: 768px)');
    const dialogContent = byId('skills-dialog-content');
    const dialogTitle = byId('skills-dialog-title');
    const dialogIcon = byId('skills-dialog-icon');
    let returnFocus = null;
    let savedScroll = 0;

    skillsPage.querySelectorAll('.skill-card').forEach(card => {
      const name = card.querySelector('h3').textContent;
      const trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'skill-category-button';
      trigger.setAttribute('aria-haspopup', 'dialog');
      trigger.setAttribute('aria-controls', 'skillsDialog');
      trigger.append(card.querySelector('.skill-card-icon').cloneNode(true));

      const label = document.createElement('span');
      label.className = 'skill-category-label';
      const heading = document.createElement('span');
      heading.className = 'skill-category-name';
      heading.textContent = name;
      const count = document.createElement('span');
      count.className = 'skill-category-count';
      const skillCount = card.querySelectorAll('.skill-item').length;
      count.textContent = `${skillCount} ${skillCount === 1 ? 'skill' : 'skills'} · View details`;
      label.append(heading, count);
      const arrow = document.createElement('span');
      arrow.className = 'skill-category-arrow';
      arrow.setAttribute('aria-hidden', 'true');
      arrow.textContent = '›';
      trigger.append(label, arrow);
      card.before(trigger);

      trigger.addEventListener('click', () => {
        if (!mobileSkills.matches || skillsDialog.open) return;
        dialogTitle.textContent = name;
        dialogIcon.replaceChildren(card.querySelector('.skill-card-icon svg').cloneNode(true));
        dialogContent.replaceChildren(...Array.from(card.querySelectorAll('.skill-desc, .skill-item'), item => item.cloneNode(true)));
        if (card.querySelector('.stars')) {
          const note = skillsPage.querySelector('.skills-rating-note').cloneNode(true);
          dialogContent.append(note);
        }
        returnFocus = trigger;
        savedScroll = window.scrollY;
        document.documentElement.style.setProperty('--skills-scroll-top', `-${savedScroll}px`);
        document.documentElement.classList.add('skills-dialog-open');
        skillsDialog.showModal();
        dialogContent.scrollTop = 0;
      });
    });

    skillsDialog.querySelector('.skills-dialog-close').addEventListener('click', () => skillsDialog.close());
    skillsDialog.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        event.preventDefault();
        skillsDialog.close();
      }
    });
    skillsDialog.addEventListener('click', event => {
      const bounds = skillsDialog.getBoundingClientRect();
      if (event.target === skillsDialog && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) skillsDialog.close();
    });
    skillsDialog.addEventListener('close', () => {
      document.documentElement.classList.remove('skills-dialog-open');
      document.documentElement.style.removeProperty('--skills-scroll-top');
      window.scrollTo({ top: savedScroll, behavior: 'instant' });
      if (mobileSkills.matches) returnFocus?.focus({ preventScroll: true });
    });
    mobileSkills.addEventListener('change', event => {
      if (!event.matches && skillsDialog.open) skillsDialog.close();
    });
    skillsPage.classList.add('skills-enhanced');
  }

  byId('copy-email')?.addEventListener('click', async () => {
    const email = byId('official-email').textContent.trim();
    const status = byId('copy-email-status');
    try {
      await navigator.clipboard.writeText(email);
      status.textContent = 'Email address copied.';
    } catch (_) {
      status.textContent = 'Unable to copy automatically. Please select the email address above to copy it.';
    }
  });

  const homeTitle = byId('main-title');
  const title = homeTitle || document.querySelector('.page-heading') || document.querySelector('.about-content .glass-box h3');
  if (interactivePanel && title) {
    const originalTitle = title.innerHTML;
    const role = document.querySelector('.role-subtitle, .skills-intro, .about-content .about-text') || document.querySelector('body > section .section-badge');
    const originalRole = role.textContent.trim();
    const originalRoleMarkup = role.innerHTML;
    const canvas = byId('bgCanvas');
    const services = byId('servicesSection') || document.querySelector('body > section');
    const message = byId('clickMessage');
    const root = document.documentElement.style;
    let fontSize = 16;
    let typingTimer;
    const on = (id, handler) => byId(id)?.addEventListener('click', handler);
    if (!title.id) title.id = 'interactive-page-title';
    if (!services.id) services.id = 'interactive-page-content';
    byId('btnText').setAttribute('aria-controls', title.id);
    byId('btnHide').setAttribute('aria-controls', services.id);
    const sectionName = homeTitle ? 'services' : 'page content';
    if (!homeTitle) {
      byId('explain-services').previousElementSibling.textContent = 'Page content';
      byId('explain-services').textContent = 'Hide or show the content of this page.';
      byId('btnHide').textContent = 'Hide page content';
      byId('explain-reset').textContent = 'Restore the original title, colors, theme, text size, and page content.';
    }
    on('btnText', () => { title.innerHTML = 'Welcome to <span class="name-highlight">My Portfolio</span>'; });
    on('btnBg', () => { body.style.background = body.classList.contains('light-mode') ? '#eaf2f6' : '#0a192f'; canvas.style.display = 'none'; });
    on('btnFontColor', () => { body.dataset.customText = 'true'; applyTheme(body.classList.contains('light-mode')); });
    on('btnTheme', () => themeButton?.click());
    on('btnHide', () => {
      services.hidden = !services.hidden;
      byId('btnHide').textContent = `${services.hidden ? 'Show' : 'Hide'} ${sectionName}`;
      byId('btnHide').setAttribute('aria-expanded', String(!services.hidden));
    });
    on('btnSizeUp', () => { fontSize = Math.min(24, fontSize + 2); root.setProperty('--base-font-size', `${fontSize}px`); });
    on('btnSizeDown', () => { fontSize = Math.max(12, fontSize - 2); root.setProperty('--base-font-size', `${fontSize}px`); });
    on('btnType', () => {
      clearInterval(typingTimer);
      let i = 0;
      role.textContent = '';
      typingTimer = setInterval(() => {
        role.textContent = originalRole.slice(0, ++i);
        if (i >= originalRole.length) {
          clearInterval(typingTimer);
          role.innerHTML = originalRoleMarkup;
        }
      }, 50);
    });

    const overlay = byId('customModalOverlay');
    const modalTitle = byId('modalTitle');
    const modalText = byId('modalText');
    const modalInput = byId('modalInput');
    const modalButton = byId('modalBtn');
    let promptMode = false;
    let lastFocus;
    const closeModal = () => {
      if (overlay.open) overlay.close();
      overlay.classList.remove('show');
      lastFocus?.focus({ preventScroll: true });
    };
    const openModal = (heading, text, prompt) => {
      if (!overlay.open) lastFocus = document.activeElement;
      promptMode = prompt;
      modalTitle.textContent = heading;
      modalText.textContent = text;
      modalInput.hidden = !prompt;
      modalInput.value = '';
      modalButton.textContent = prompt ? 'Submit' : 'Close';
      if (!overlay.open) overlay.showModal();
      overlay.classList.add('show');
      (prompt ? modalInput : modalButton).focus();
    };
    on('btnClick', () => openModal('Hello there!', 'Thanks for exploring my portfolio.', false));
    on('btnPrompt', () => openModal('Nice to meet you', 'What is your name?', true));
    document.querySelector('.custom-modal-close')?.addEventListener('click', closeModal);
    overlay?.addEventListener('click', event => { if (event.target === overlay) closeModal(); });
    overlay?.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        closeModal();
      }
    });
    overlay?.addEventListener('cancel', event => { event.preventDefault(); closeModal(); });
    modalButton?.addEventListener('click', () => {
      if (promptMode) {
        const name = modalInput.value.trim() || 'Guest';
        openModal(`Hello, ${name}!`, 'Thank you for visiting my portfolio.', false);
      } else { closeModal(); }
    });
    on('btnReset', () => {
      clearInterval(typingTimer);
      title.innerHTML = originalTitle;
      role.innerHTML = originalRoleMarkup;
      body.style.background = '';
      canvas.style.display = '';
      delete body.dataset.customText;
      body.style.removeProperty('--text-white');
      body.style.removeProperty('--text-gray');
      root.removeProperty('--text-white');
      root.removeProperty('--text-gray');
      root.removeProperty('--base-font-size');
      fontSize = 16;
      services.hidden = false;
      byId('btnHide').textContent = `Hide ${sectionName}`;
      byId('btnHide').setAttribute('aria-expanded', 'true');
      if (message) message.style.display = 'none';
      applyTheme(false);
      try { localStorage.setItem('theme', 'dark'); } catch (_) {}
    });
  }

  const form = byId('contact-form');
  form?.addEventListener('submit', async event => {
    event.preventDefault();
    const status = byId('form-status');
    const button = byId('submit-btn');
    const fallback = byId('email-fallback');
    status.hidden = false;
    fallback.hidden = true;
    status.classList.remove('is-error');
    if (!/^https?:$/.test(window.location.protocol)) {
      status.textContent = 'Please open this page through a web server to send your message.';
      status.classList.add('is-error');
      return;
    }

    const fields = Object.fromEntries(new FormData(form));
    if (!fields.name.trim() || !fields.message.trim()) {
      status.textContent = 'Please enter your name and message.';
      status.classList.add('is-error');
      return;
    }
    button.disabled = true;
    button.textContent = 'Sending…';
    status.textContent = 'Sending your message…';
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch('https://formsubmit.co/ajax/marckadrianm.casais08@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(fields),
        signal: controller.signal
      });
      let result;
      try { result = await response.json(); } catch (_) { throw new Error(`The service returned an unexpected response (HTTP ${response.status}).`); }
      if (!response.ok || result.success === false || result.success === 'false') {
        const detail = typeof result.message === 'string' ? result.message.trim().slice(0, 250) : '';
        throw new Error(detail || `The service rejected the message (HTTP ${response.status}).`);
      }
      status.textContent = 'Your message was submitted. Thank you for reaching out!';
      form.reset();
    } catch (error) {
      const detail = error.name === 'AbortError' ? 'The service took too long to respond.' :
        error instanceof TypeError ? 'Could not connect to the message service.' : error.message;
      status.textContent = `${detail} Your message is still here; please try again or use your email app below.`;
      status.classList.add('is-error');
      const subject = encodeURIComponent(`Portfolio inquiry from ${fields.name}`);
      const content = encodeURIComponent(`${fields.message}\n\nFrom: ${fields.name} (${fields.email})`);
      byId('email-fallback-link').href = `mailto:marckadrianm.casais08@gmail.com?subject=${subject}&body=${content}`;
      fallback.hidden = false;
    } finally {
      clearTimeout(timeout);
      button.disabled = false;
      button.textContent = 'Send message →';
    }
  });
});

window.showAccess = function (id) {
  document.querySelectorAll('.access-content').forEach(el => { el.style.display = 'none'; });
  const placeholder = document.getElementById('placeholder-text');
  if (placeholder) placeholder.style.display = 'none';
  const target = document.getElementById(`${id}-content`);
  if (target) target.style.display = 'block';
};

window.copyPhone = async function () {
  const number = document.getElementById('phone-num')?.textContent.trim();
  if (!number) return;
  const status = document.getElementById('copy-phone-status');
  try {
    await navigator.clipboard.writeText(number.replace(/\D/g, ''));
    status.textContent = 'Phone number copied.';
  } catch (_) {
    status.textContent = 'Unable to copy automatically. Please select the number above to copy it.';
  }
};
