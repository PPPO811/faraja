const animatedElements = document.querySelectorAll('.animate');
const menuToggle = document.querySelector('.menu-toggle');
const navList = document.querySelector('.nav-list');

const closeMenu = () => {
  if (!menuToggle || !navList) {
    return;
  }

  menuToggle.setAttribute('aria-expanded', 'false');
  navList.classList.remove('open');
};

if (menuToggle && navList) {
  const navLinks = navList.querySelectorAll('a');

  menuToggle.addEventListener('click', (event) => {
    event.stopPropagation();
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isExpanded));
    navList.classList.toggle('open');
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('click', (event) => {
    if (!menuToggle.contains(event.target) && !navList.contains(event.target)) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMenu();
    }
  });
}

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  animatedElements.forEach((element) => observer.observe(element));
} else {
  animatedElements.forEach((element) => element.classList.add('visible'));
}

/* Gallery Modal */
const modal = document.querySelector('#gallery-modal');
const modalImage = document.querySelector('.modal-image');
const modalCaption = document.querySelector('.modal-caption');
const modalClose = document.querySelector('.modal-close');
const galleryTriggers = document.querySelectorAll('.gallery-trigger');

const openModal = (src, caption) => {
  if (!modal) return;
  modalImage.src = src;
  modalImage.alt = caption;
  modalCaption.textContent = caption;
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
};

const closeModal = () => {
  if (!modal) return;
  modal.classList.remove('active');
  document.body.style.overflow = '';
};

galleryTriggers.forEach((trigger) => {
  trigger.addEventListener('click', (e) => {
    e.stopPropagation();
    const src = trigger.dataset.modalSrc;
    const caption = trigger.dataset.modalCaption;
    openModal(src, caption);
  });
});

if (modalClose) {
  modalClose.addEventListener('click', (e) => {
    e.stopPropagation();
    closeModal();
  });
}

if (modal) {
  modal.addEventListener('click', (e) => {
    if (e.target === modal || e.target === document.querySelector('.modal-overlay')) {
      closeModal();
    }
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
    closeModal();
  }
});
