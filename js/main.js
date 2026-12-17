/**
 * SK TAMIM — Core Application Logic
 * Navigation, 3D Tilt, Contact Validation, and Smooth UX Interactions
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileNav();
  initTiltEffects();
  initContactForm();
  initCopyEmail();
  initBackToTop();
  initScrollAnimations();
});

/* ==========================================================================
   1. Navbar & Scroll State
   ========================================================================== */
function initNavbar() {
  const header = document.querySelector('.site-header');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Active link highlighting
    let current = '';
    const scrollPos = window.scrollY + 200;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }, { passive: true });
}

/* ==========================================================================
   2. Mobile Drawer Navigation
   ========================================================================== */
function initMobileNav() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-nav-drawer');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  if (!toggleBtn || !drawer) return;

  toggleBtn.addEventListener('click', () => {
    drawer.classList.toggle('open');
    const isOpen = drawer.classList.contains('open');
    toggleBtn.setAttribute('aria-expanded', isOpen);
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      drawer.classList.remove('open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // Close when clicking outside
  document.addEventListener('click', (e) => {
    if (!drawer.contains(e.target) && !toggleBtn.contains(e.target) && drawer.classList.contains('open')) {
      drawer.classList.remove('open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    }
  });
}

/* ==========================================================================
   3. 3D Tilt Effect on Cards & Profile Frame
   ========================================================================== */
function initTiltEffects() {
  const tiltElements = document.querySelectorAll('.project-card, .skill-card, .timeline-card, .profile-3d-avatar-wrap');

  // Skip on touch-only mobile devices to avoid jitter
  if (window.matchMedia('(pointer: coarse)').matches) return;

  tiltElements.forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -7;
      const rotateY = ((x - centerX) / centerX) * 7;

      el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    el.addEventListener('mouseleave', () => {
      el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
      el.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
    });

    el.addEventListener('mouseenter', () => {
      el.style.transition = 'transform 0.1s ease-out';
    });
  });
}

/* ==========================================================================
   4. Contact Form Validation & Email Integration Workflow
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const subjectInput = document.getElementById('contact-subject');
  const messageInput = document.getElementById('contact-message');

  const errorName = document.getElementById('error-name');
  const errorEmail = document.getElementById('error-email');
  const errorSubject = document.getElementById('error-subject');
  const errorMessage = document.getElementById('error-message');

  const actionModal = document.getElementById('contact-action-modal');
  const mailtoBtn = document.getElementById('btn-send-mailto');
  const copyFormattedBtn = document.getElementById('btn-copy-formatted');
  const modalClose = document.getElementById('contact-modal-close');

  if (!form) return;

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    // Reset errors
    [errorName, errorEmail, errorSubject, errorMessage].forEach(err => {
      if (err) err.style.display = 'none';
    });

    // Validate Name
    if (!nameInput.value.trim() || nameInput.value.trim().length < 2) {
      if (errorName) {
        errorName.textContent = 'Please enter your full name (minimum 2 characters).';
        errorName.style.display = 'block';
      }
      isValid = false;
    }

    // Validate Email
    if (!validateEmail(emailInput.value.trim())) {
      if (errorEmail) {
        errorEmail.textContent = 'Please enter a valid email address.';
        errorEmail.style.display = 'block';
      }
      isValid = false;
    }

    // Validate Subject
    if (!subjectInput.value.trim() || subjectInput.value.trim().length < 3) {
      if (errorSubject) {
        errorSubject.textContent = 'Please specify a subject for your message.';
        errorSubject.style.display = 'block';
      }
      isValid = false;
    }

    // Validate Message
    if (!messageInput.value.trim() || messageInput.value.trim().length < 10) {
      if (errorMessage) {
        errorMessage.textContent = 'Please provide a descriptive message (minimum 10 characters).';
        errorMessage.style.display = 'block';
      }
      isValid = false;
    }

    if (!isValid) return;

    // Honest handling: Explain and provide immediate action options
    const senderName = nameInput.value.trim();
    const senderEmail = emailInput.value.trim();
    const subject = subjectInput.value.trim();
    const message = messageInput.value.trim();

    const recipient = 'skt430547@gmail.com';
    const emailSubject = encodeURIComponent(`[Portfolio Contact] ${subject} - ${senderName}`);
    const emailBody = encodeURIComponent(
      `Hello SK Tamim,\n\nName: ${senderName}\nEmail: ${senderEmail}\nSubject: ${subject}\n\nMessage:\n${message}\n\nSent via Portfolio Contact Form.`
    );
    const mailtoUrl = `mailto:${recipient}?subject=${emailSubject}&body=${emailBody}`;

    const formattedClipboardText = `To: ${recipient}\nSubject: [Portfolio Contact] ${subject}\nFrom: ${senderName} (${senderEmail})\n\nMessage:\n${message}`;

    // Show action modal with clear instructions
    if (actionModal) {
      document.getElementById('modal-sender-display').textContent = senderName;
      mailtoBtn.onclick = () => {
        window.location.href = mailtoUrl;
      };

      copyFormattedBtn.onclick = () => {
        navigator.clipboard.writeText(formattedClipboardText).then(() => {
          showToast('Message formatted and copied to clipboard! Ready to paste into any email app.');
        }).catch(() => {
          showToast('Please select and copy manually: ' + recipient);
        });
      };

      actionModal.classList.add('active');
    } else {
      // Fallback direct launch
      window.location.href = mailtoUrl;
    }
  });

  if (modalClose && actionModal) {
    modalClose.addEventListener('click', () => {
      actionModal.classList.remove('active');
    });
    actionModal.addEventListener('click', (e) => {
      if (e.target === actionModal) actionModal.classList.remove('active');
    });
  }
}

/* ==========================================================================
   5. One-Click Email Copy with Toast Notification
   ========================================================================== */
function initCopyEmail() {
  const copyButtons = document.querySelectorAll('.copy-email-btn, [data-copy-email]');
  
  copyButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const email = 'skt430547@gmail.com';
      navigator.clipboard.writeText(email).then(() => {
        showToast('Email address copied to clipboard: ' + email);
      }).catch(() => {
        showToast('skt430547@gmail.com');
      });
    });
  });
}

function showToast(message) {
  let toast = document.getElementById('site-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'site-toast';
    toast.className = 'contact-toast';
    document.body.appendChild(toast);
  }

  toast.innerHTML = `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00f0ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
      <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>
    <span>${message}</span>
  `;

  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 4200);
}

/* ==========================================================================
   6. Back to Top Smooth Scroll
   ========================================================================== */
function initBackToTop() {
  const btn = document.getElementById('back-to-top-btn');
  if (!btn) return;

  btn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/* ==========================================================================
   7. Scroll Trigger Animations
   ========================================================================== */
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.project-card, .skill-card, .timeline-item, .resume-card, .contact-channel-card').forEach(el => {
    observer.observe(el);
  });
}
