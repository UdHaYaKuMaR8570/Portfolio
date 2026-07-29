const nav = document.querySelector('nav');

window.addEventListener('scroll', () => {
  if (!nav) return;
  nav.classList.toggle('naWinScroll', window.scrollY > 0);
});

/* Scroll reveal + skill bar animations */
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function initScrollReveal() {
  const revealSelectors = [
    'section > h1',
    '.about-container p',
    '.social-links',
    '.timeline-item',
    '.skill-article',
    '.achievement-card',
    '.project-card',
    '.activity-card',
    '#Contact form',
  ];

  const revealElements = document.querySelectorAll(revealSelectors.join(', '));
  if (!revealElements.length) return;

  revealElements.forEach((el, index) => {
    el.classList.add('reveal-on-scroll');
    el.style.transitionDelay = `${(index % 6) * 0.08}s`;
  });

  document.querySelectorAll('.skill-article').forEach((article) => {
    const fill = article.querySelector('.skill-bar-fill');
    if (!fill) return;

    const inlineWidth = fill.style.width;
    if (inlineWidth) {
      fill.style.setProperty('--skill-level', inlineWidth);
    }
  });

  if (prefersReducedMotion) {
    revealElements.forEach((el) => {
      el.classList.add('is-visible');
      el.closest('.skill-article')?.classList.add('is-visible');
    });
    document.querySelectorAll('.skill-article').forEach((article) => article.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add('is-visible');

        if (entry.target.classList.contains('skill-article')) {
          entry.target.classList.add('is-visible');
        }

        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
  );

  revealElements.forEach((el) => observer.observe(el));
}

initScrollReveal();

/* Certificate modal */
const certModal = document.getElementById('cert-modal');
const certModalTitle = document.getElementById('cert-modal-title');
const certModalImg = document.querySelector('.cert-modal__img');
const certModalFallback = document.querySelector('.cert-modal__fallback');
const certCards = document.querySelectorAll('.achievement-card--clickable');

function openCertModal(src, title) {
  if (!certModal || !certModalImg || !certModalTitle) return;

  certModalTitle.textContent = title;
  certModalImg.alt = title;
  certModalImg.src = src;
  certModalImg.hidden = false;
  certModalFallback.hidden = true;

  certModal.hidden = false;
  certModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeCertModal() {
  if (!certModal) return;

  certModal.hidden = true;
  certModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (certModalImg) certModalImg.src = '';
}

certCards.forEach((card) => {
  card.addEventListener('click', () => {
    openCertModal(card.dataset.certSrc, card.dataset.certTitle);
  });

  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openCertModal(card.dataset.certSrc, card.dataset.certTitle);
    }
  });
});

if (certModalImg) {
  certModalImg.addEventListener('error', () => {
    certModalImg.hidden = true;
    certModalFallback.hidden = false;
  });
}

document.querySelectorAll('[data-close-modal]').forEach((el) => {
  el.addEventListener('click', closeCertModal);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && certModal && !certModal.hidden) {
    closeCertModal();
  }
});

/* Contact form */
const contactForm = document.getElementById('contact-form');
const submitBtn = document.getElementById('submit-btn');
const formFeedback = document.getElementById('form-feedback');
const btnText = submitBtn?.querySelector('.btn-text');
const btnLoader = submitBtn?.querySelector('.btn-loader');

const validators = {
  'first-name': (value) => value.trim().length >= 2 || 'Enter your first name (at least 2 characters).',
  'last-name': (value) => value.trim().length >= 2 || 'Enter your last name (at least 2 characters).',
  email: (value) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) || 'Enter a valid email address.',
  phone: (value) =>
    /^[+]?[\d\s-]{10,15}$/.test(value.trim()) || 'Enter a valid phone number (10–15 digits).',
  message: (value) => value.trim().length >= 10 || 'Message should be at least 10 characters.',
};

function showFieldError(fieldId, message) {
  const input = document.getElementById(fieldId);
  const errorEl = document.querySelector(`.form-error[data-for="${fieldId}"]`);
  if (input) input.classList.toggle('invalid', Boolean(message));
  if (errorEl) errorEl.textContent = message || '';
}

function validateForm() {
  let isValid = true;

  Object.entries(validators).forEach(([fieldId, validate]) => {
    const input = document.getElementById(fieldId);
    if (!input) return;

    const result = validate(input.value);
    if (result !== true) {
      showFieldError(fieldId, result);
      isValid = false;
    } else {
      showFieldError(fieldId, '');
    }
  });

  return isValid;
}

function setSubmitting(isSubmitting) {
  if (!submitBtn || !btnText || !btnLoader) return;
  submitBtn.disabled = isSubmitting;
  btnText.hidden = isSubmitting;
  btnLoader.hidden = !isSubmitting;
}

function showFeedback(message, type) {
  if (!formFeedback) return;
  formFeedback.hidden = false;
  formFeedback.textContent = message;
  formFeedback.className = `form-feedback form-feedback--${type}`;
}

if (contactForm) {
  contactForm.querySelectorAll('input, textarea').forEach((field) => {
    field.addEventListener('input', () => {
      const validator = validators[field.id];
      if (!validator) return;
      const result = validator(field.value);
      showFieldError(field.id, result === true ? '' : result);
    });
  });

  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    formFeedback.hidden = true;

    if (!validateForm()) {
      showFeedback('Please fix the highlighted fields and try again.', 'error');
      return;
    }

    const recipientEmail = contactForm.dataset.email;
    if (!recipientEmail || recipientEmail.includes('your@email')) {
      showFeedback('Update data-email on the contact form with your real email address.', 'error');
      return;
    }

    setSubmitting(true);

    try {
      const formData = new FormData(contactForm);
      const response = await fetch(`https://formsubmit.co/ajax/${recipientEmail}`, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });

      if (!response.ok) throw new Error('Submit failed');

      contactForm.reset();
      Object.keys(validators).forEach((fieldId) => showFieldError(fieldId, ''));
      showFeedback('Message sent successfully! I will get back to you soon.', 'success');
    } catch {
      showFeedback('Something went wrong. Please try again in a moment.', 'error');
    } finally {
      setSubmitting(false);
    }
  });
}
