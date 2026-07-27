/**
 * Marjaan Photography & Videography Studio - Interactive Script Engine
 * Handles Mobile Drawer, Lightbox Modal, Video Reel Modal,
 * Portfolio Filtering, Package Estimator, FAQs Accordion, and Toast Notifications.
 */

document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // 1. Navigation & Mobile Drawer
  // ==========================================
  const mobileToggle = document.querySelector('.mobile-nav-toggle');
  const mobileDrawer = document.querySelector('.mobile-drawer');
  const mobileOverlay = document.querySelector('.mobile-drawer-overlay');

  function toggleMobileMenu(open) {
    const isOpen = open !== undefined ? open : !mobileDrawer.classList.contains('open');
    if (mobileToggle) mobileToggle.setAttribute('aria-expanded', isOpen);
    if (mobileDrawer) mobileDrawer.classList.toggle('open', isOpen);
    if (mobileOverlay) mobileOverlay.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => toggleMobileMenu());
  }

  if (mobileOverlay) {
    mobileOverlay.addEventListener('click', () => toggleMobileMenu(false));
  }

  // Close drawer on ESC key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileDrawer && mobileDrawer.classList.contains('open')) {
      toggleMobileMenu(false);
    }
  });

  // Highlight Active Link based on pathname
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href && (currentPath.endsWith(href) || (currentPath === '/' && href === 'index.html'))) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });

  // ==========================================
  // 2. Gallery Filter Tabs (Portfolio Page & Home)
  // ==========================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioCards = document.querySelectorAll('.portfolio-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      portfolioCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'block';
          setTimeout(() => { card.style.opacity = '1'; }, 50);
        } else {
          card.style.opacity = '0';
          setTimeout(() => { card.style.display = 'none'; }, 200);
        }
      });
    });
  });

  // ==========================================
  // 3. Lightbox Modal & Video Player
  // ==========================================
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxCategory = document.getElementById('lightboxCategory');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  let currentGalleryIndex = 0;
  const galleryItems = Array.from(document.querySelectorAll('.portfolio-card[data-type="image"]'));

  function openLightbox(index) {
    if (!galleryItems[index] || !lightboxModal) return;
    currentGalleryIndex = index;
    const card = galleryItems[index];
    const img = card.querySelector('img');
    const title = card.querySelector('.portfolio-title');
    const category = card.querySelector('.portfolio-category');

    if (lightboxImg && img) lightboxImg.src = img.src;
    if (lightboxTitle && title) lightboxTitle.textContent = title.textContent;
    if (lightboxCategory && category) lightboxCategory.textContent = category.textContent;

    lightboxModal.classList.add('active');
    lightboxModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (lightboxModal) {
      lightboxModal.classList.remove('active');
      lightboxModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
  }

  galleryItems.forEach((card, index) => {
    card.addEventListener('click', () => {
      const type = card.getAttribute('data-type');
      if (type === 'video') {
        openVideoModal(card);
      } else {
        openLightbox(index);
      }
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', () => {
      const prevIndex = (currentGalleryIndex - 1 + galleryItems.length) % galleryItems.length;
      openLightbox(prevIndex);
    });
  }
  if (lightboxNext) {
    lightboxNext.addEventListener('click', () => {
      const nextIndex = (currentGalleryIndex + 1) % galleryItems.length;
      openLightbox(nextIndex);
    });
  }

  // ==========================================
  // 4. Video Reel Modal
  // ==========================================
  const videoModal = document.getElementById('videoModal');
  const videoIframe = document.getElementById('videoIframe');
  const videoModalClose = document.getElementById('videoModalClose');

  function openVideoModal(card) {
    if (!videoModal || !videoIframe) return;
    const videoUrl = card.getAttribute('data-video-url') || 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1';
    videoIframe.src = videoUrl;
    videoModal.classList.add('active');
    videoModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeVideoModal() {
    if (!videoModal || !videoIframe) return;
    videoIframe.src = '';
    videoModal.classList.remove('active');
    videoModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (videoModalClose) videoModalClose.addEventListener('click', closeVideoModal);

  // Close modals on overlay click or ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      closeVideoModal();
    }
  });

  // ==========================================
  // 5. Testimonial Carousel
  // ==========================================
  const testimonials = document.querySelectorAll('.testimonial-card');
  const prevTestimonialBtn = document.getElementById('prevTestimonial');
  const nextTestimonialBtn = document.getElementById('nextTestimonial');
  let currentTestimonial = 0;

  function showTestimonial(index) {
    testimonials.forEach((card, i) => {
      card.style.display = i === index ? 'flex' : 'none';
    });
  }

  if (testimonials.length > 0) {
    showTestimonial(currentTestimonial);

    if (nextTestimonialBtn) {
      nextTestimonialBtn.addEventListener('click', () => {
        currentTestimonial = (currentTestimonial + 1) % testimonials.length;
        showTestimonial(currentTestimonial);
      });
    }

    if (prevTestimonialBtn) {
      prevTestimonialBtn.addEventListener('click', () => {
        currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
        showTestimonial(currentTestimonial);
      });
    }

    // Auto rotate every 6 seconds
    setInterval(() => {
      currentTestimonial = (currentTestimonial + 1) % testimonials.length;
      showTestimonial(currentTestimonial);
    }, 6000);
  }

  // ==========================================
  // 6. Interactive Price Estimator
  // ==========================================
  const eventTypeSelect = document.getElementById('calcEventType');
  const hoursSelect = document.getElementById('calcHours');
  const dronesCheckbox = document.getElementById('calcDrone');
  const albumCheckbox = document.getElementById('calcAlbum');
  const totalAmountEl = document.getElementById('calcTotalAmount');

  function calculateEstimate() {
    if (!eventTypeSelect || !totalAmountEl) return;

    let baseRate = 0;
    const eventType = eventTypeSelect.value;
    const hours = parseInt(hoursSelect ? hoursSelect.value : 4, 10);

    switch (eventType) {
      case 'wedding':
        baseRate = 120000; // PKR
        break;
      case 'barat-valima':
        baseRate = 180000;
        break;
      case 'engagement':
        baseRate = 65000;
        break;
      case 'corporate':
        baseRate = 50000;
        break;
      default:
        baseRate = 40000;
    }

    let extraHoursFee = (hours > 4) ? (hours - 4) * 15000 : 0;
    let droneFee = (dronesCheckbox && dronesCheckbox.checked) ? 35000 : 0;
    let albumFee = (albumCheckbox && albumCheckbox.checked) ? 25000 : 0;

    let total = baseRate + extraHoursFee + droneFee + albumFee;
    totalAmountEl.textContent = `PKR ${total.toLocaleString()}`;
  }

  [eventTypeSelect, hoursSelect, dronesCheckbox, albumCheckbox].forEach(control => {
    if (control) {
      control.addEventListener('change', calculateEstimate);
    }
  });

  if (totalAmountEl) calculateEstimate();

  // ==========================================
  // 7. FAQs Accordion
  // ==========================================
  const faqTriggers = document.querySelectorAll('.faq-trigger');

  faqTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const faqItem = trigger.closest('.faq-item');
      const faqContent = faqItem.querySelector('.faq-content');
      const isOpen = faqItem.classList.contains('open');

      // Close all other FAQs
      document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('open');
        item.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
        const content = item.querySelector('.faq-content');
        if (content) content.style.maxHeight = null;
      });

      if (!isOpen) {
        faqItem.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
        faqContent.style.maxHeight = faqContent.scrollHeight + "px";
      }
    });
  });

  // ==========================================
  // 8. Contact Form Handling & Toast Notification
  // ==========================================
  const contactForm = document.getElementById('contactForm');
  const toastNotification = document.getElementById('toastNotification');
  const toastMessage = document.getElementById('toastMessage');

  function showToast(message) {
    if (!toastNotification || !toastMessage) return;
    toastMessage.textContent = message;
    toastNotification.classList.add('active');
    setTimeout(() => {
      toastNotification.classList.remove('active');
    }, 4500);
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('formName')?.value;
      const phone = document.getElementById('formPhone')?.value;
      const eventDate = document.getElementById('formDate')?.value;

      if (!name || !phone) {
        showToast('Please fill in required fields (Name & Contact Phone).');
        return;
      }

      // Simulate form submission
      showToast(`Thank you ${name}! Your inquiry for ${eventDate || 'your event'} has been received. Our team will contact you shortly on ${phone}.`);
      contactForm.reset();
    });
  }
});
