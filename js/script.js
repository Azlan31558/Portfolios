/**
 * AZLAN.DEV — Portfolio Interactive Script
 */

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Typing Animation
  const typingEl = document.getElementById('typingRole');
  const roles = [
    'Flutter Android App Developer',
    'Dart & Mobile UI Specialist',
    'BS IT Graduate — University of Sahiwal'
  ];

  if (typingEl && !prefersReducedMotion) {
    let roleIndex = 0;
    let charIndex = roles[0].length;
    let isDeleting = true;

    const typeLoop = () => {
      const currentRole = roles[roleIndex];
      if (isDeleting) {
        charIndex--;
        typingEl.textContent = currentRole.substring(0, charIndex);
        if (charIndex === 0) {
          isDeleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          setTimeout(typeLoop, 450);
          return;
        }
        setTimeout(typeLoop, 38);
      } else {
        charIndex++;
        typingEl.textContent = currentRole.substring(0, charIndex);
        if (charIndex === currentRole.length) {
          isDeleting = true;
          setTimeout(typeLoop, 2200);
          return;
        }
        setTimeout(typeLoop, 68);
      }
    };
    setTimeout(typeLoop, 2000);
  }

  // Mobile Menu
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  const closeMenu = () => {
    if (!hamburger || !navMenu) return;
    hamburger.classList.remove('active');
    navMenu.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  };

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      hamburger.classList.toggle('active', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
    });
    navLinks.forEach((link) => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });
  }

  // Sticky Navbar & Active Nav Highlighting
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('main section[id]');

  const updateActiveNav = () => {
    const scrollY = window.scrollY;
    if (navbar) navbar.classList.toggle('scrolled', scrollY > 30);

    sections.forEach((section) => {
      const top = section.offsetTop - 120;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${id}`));
      }
    });
  };

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  // Scroll Reveal
  const revealElements = document.querySelectorAll('.reveal');
  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('visible'));
  }

  // Project Modal
  const projectData = {
    quran: {
      category: 'Islamic Utility',
      title: 'Deen Plus',
      image: 'assets/images/deen-plus.jpg',
      description: 'A complete Islamic mobile application built with Flutter and Dart. Includes Quran reading, accurate prayer times, Qibla compass, digital Tasbeeh counter, daily Dua, and Hadith collections powered by REST APIs.',
      tech: ['Flutter', 'Dart', 'REST APIs', 'Material Design'],
      github: 'https://github.com/Azlan31558/Deen-Plus'
    },
    litebite: {
      category: 'E-Commerce',
      title: 'LiteBite',
      image: 'assets/images/litebite.jpg',
      description: 'An e-commerce mobile application featuring product categories, a responsive shopping cart, and product management connected to a PHP & MySQL backend.',
      tech: ['Flutter', 'PHP', 'MySQL', 'REST API'],
      github: 'https://github.com/Azlan31558/litebite'
    },
    techstore: {
      category: 'E-Commerce',
      title: 'TechStore',
      image: 'assets/images/techstore.jpg',
      description: 'An online tech shopping application built with Flutter, PHP, and MySQL for browsing electronics, managing cart items, and handling product data.',
      tech: ['Flutter', 'PHP', 'MySQL'],
      github: 'https://github.com/Azlan31558/TechStore/tree/main'
    },
    eyestrain: {
      category: 'Health & Wellness',
      title: 'Eye Strain',
      image: 'assets/images/eyestrain.jpg',
      description: 'An eye-care and screen-time monitoring application concept built with Flutter, ML Kit for smart detection, and fl_chart for visual analytics.',
      tech: ['Flutter', 'ML Kit', 'fl_chart'],
      github: 'https://github.com/Azlan31558/Eyestrain-Apps'
    }
  };

  const modal = document.getElementById('projectModal');
  const modalClose = document.getElementById('modalClose');
  const modalImg = document.getElementById('modalImg');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalTech = document.getElementById('modalTech');
  const modalGithub = document.getElementById('modalGithub');

  const closeModal = () => {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.view-project-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const data = projectData[btn.getAttribute('data-project')];
      if (!data || !modal) return;
      modalImg.src = data.image;
      modalImg.alt = `${data.title} Preview`;
      modalCategory.textContent = data.category;
      modalTitle.textContent = data.title;
      modalDesc.textContent = data.description;
      modalGithub.href = data.github;
      modalTech.innerHTML = data.tech.map((item) => `<span class="tech-badge">${item}</span>`).join('');
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
    });
  });

  if (modalClose && modal) {
    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !modal.hidden) closeModal(); });
  }

  // Contact Form
  const FORMSPREE_ENDPOINT = '';
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = contactForm.name.value.trim();
      const email = contactForm.email.value.trim();
      const subject = contactForm.subject.value.trim();
      const message = contactForm.message.value.trim();

      if (!name || !email || !subject || !message) {
        formStatus.textContent = 'Please fill in all fields before sending.';
        formStatus.className = 'form-status error';
        return;
      }

      if (FORMSPREE_ENDPOINT) {
        formStatus.textContent = 'Sending message...';
        formStatus.className = 'form-status';
        try {
          const response = await fetch(FORMSPREE_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({ name, email, subject, message })
          });
          if (response.ok) {
            formStatus.textContent = 'Message sent successfully! Thank you for reaching out.';
            formStatus.className = 'form-status success';
            contactForm.reset();
          } else {
            throw new Error('Submission failed');
          }
        } catch {
          formStatus.textContent = 'Could not send via form service. Please email directly.';
          formStatus.className = 'form-status error';
        }
      } else {
        const mailtoUrl = `mailto:azlan@example.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;
        window.location.href = mailtoUrl;
        formStatus.textContent = 'Opening your email client to send the message.';
        formStatus.className = 'form-status success';
      }
    });
  }

  // Desktop Cursor Glow
  const cursorGlow = document.getElementById('cursorGlow');
  const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
  if (cursorGlow && !isTouchDevice && !prefersReducedMotion) {
    document.addEventListener('mousemove', (e) => {
      cursorGlow.style.opacity = '1';
      cursorGlow.style.left = `${e.clientX}px`;
      cursorGlow.style.top = `${e.clientY}px`;
    });
    document.addEventListener('mouseleave', () => { cursorGlow.style.opacity = '0'; });
  }
});
