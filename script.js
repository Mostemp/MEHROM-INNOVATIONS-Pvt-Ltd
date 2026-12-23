/* ==========================================================================
   MEHROM INNOVATIONS PVT LTD — Interactive Behaviors
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     Service Catalog Data for Detail Modal
     ------------------------------------------------------------------------ */
  const SERVICE_DETAILS = {
    'website-development': {
      index: '01',
      category: 'Software & Web',
      title: 'Website Development',
      description: 'Modern, responsive and scalable websites engineered for speed, accessibility, search visibility, and enduring brand credibility across every screen size.',
      deliverables: [
        'Corporate & institutional websites',
        'E-commerce & booking platforms',
        'Performance & SEO architecture',
        'CMS & content workflows',
        'WCAG-accessible UI engineering',
        'Security hardening & analytics'
      ],
      useCase: 'Ideal for enterprises, SMEs, universities, and emerging brands seeking a flagship digital presence that converts visitors into clients.'
    },
    'app-development': {
      index: '02',
      category: 'Software & Web',
      title: 'App Development',
      description: 'Powerful mobile & web applications crafted for seamless usability, offline resilience, and scalable backend architecture.',
      deliverables: [
        'iOS & Android mobile apps',
        'Progressive Web Apps (PWAs)',
        'API & backend engineering',
        'Real-time data & notifications',
        'Payment gateway integration',
        'App store deployment & support'
      ],
      useCase: 'Built for fintech products, customer portals, logistics platforms, commerce apps, and community-facing digital tools.'
    },
    'digital-advertising': {
      index: '03',
      category: 'Growth & Design',
      title: 'Digital Advertising',
      description: 'Creative campaigns that deliver results—blending brand storytelling, targeted digital placement, and data-led optimization.',
      deliverables: [
        'Multi-channel campaign strategy',
        'Social & search ad creative',
        'Conversion funnel optimization',
        'Audience segmentation & targeting',
        'Performance tracking & reporting',
        'Brand launch activations'
      ],
      useCase: 'Designed for businesses launching new products, entering new markets, or scaling qualified lead generation across Africa.'
    },
    'iot-solutions': {
      index: '04',
      category: 'AI, IoT & Cloud',
      title: 'IoT Solutions',
      description: 'Smart devices, sensors and automation bridging physical environments with real-time digital intelligence and remote monitoring.',
      deliverables: [
        'Sensor & hardware integration',
        'Telemetry & edge dashboards',
        'Smart agriculture & energy systems',
        'Automated alerts & controls',
        'Secure device-to-cloud protocols',
        'Predictive maintenance pipelines'
      ],
      useCase: 'Suited for agriculture, mining, manufacturing, fleet logistics, utilities, and smart building operations.'
    },
    'artificial-intelligence': {
      index: '05',
      category: 'AI, IoT & Cloud',
      title: 'Artificial Intelligence',
      description: 'Tailor-made AI tools and intelligent solutions designed around your proprietary data, workflows, and strategic decisions.',
      deliverables: [
        'Custom AI assistants & agents',
        'Predictive analytics & forecasting',
        'Document & data extraction',
        'Natural language processing',
        'Computer vision solutions',
        'Responsible AI governance'
      ],
      useCase: 'Empowering organizations to automate complex analysis, accelerate customer support, and unlock insights from operational data.'
    },
    'business-process-automation': {
      index: '06',
      category: 'AI, IoT & Cloud',
      title: 'Business Process Automation',
      description: 'Automate workflows and boost productivity by eliminating manual bottlenecks and unifying disconnected software tools.',
      deliverables: [
        'Workflow mapping & redesign',
        'ERP & CRM system integrations',
        'Automated approvals & reporting',
        'Invoice & HR process automation',
        'Scheduled data synchronization',
        'Audit trails & error handling'
      ],
      useCase: 'Ideal for growing organizations looking to reduce administrative overhead, minimize errors, and scale operations smoothly.'
    },
    'cloud-solutions': {
      index: '07',
      category: 'AI, IoT & Cloud',
      title: 'Cloud Solutions',
      description: 'Scalable, secure and flexible cloud services engineered for high availability, cost discipline, and resilient growth.',
      deliverables: [
        'Cloud architecture & migration',
        'Managed hosting & DevOps',
        'Backup & disaster recovery',
        'Identity & access security',
        'CI/CD automation pipelines',
        'Cost & performance optimization'
      ],
      useCase: 'For enterprises modernizing legacy infrastructure or startups building cloud-native applications ready for regional scale.'
    },
    'ui-ux-design': {
      index: '08',
      category: 'Growth & Design',
      title: 'UI/UX Design',
      description: 'Intuitive and engaging digital experiences grounded in user research, clear information hierarchy, and distinctive visual craft.',
      deliverables: [
        'User research & journey mapping',
        'Wireframes & interactive prototypes',
        'Design systems & component kits',
        'Web & mobile interface design',
        'Usability testing & iteration',
        'Accessibility compliance reviews'
      ],
      useCase: 'Essential for product teams launching new software, refreshing legacy portals, or improving customer retention and conversion.'
    },
    'custom-systems-development': {
      index: '09',
      category: 'Software & Web',
      title: 'Custom Systems Development',
      description: 'Systems built as per your unique requirements—architected from the ground up to fit your exact operational processes.',
      deliverables: [
        'Enterprise management platforms',
        'Inventory & procurement systems',
        'School & institutional portals',
        'Custom billing & reporting suites',
        'Role-based access & audit logs',
        'Legacy system modernization'
      ],
      useCase: 'Perfect when off-the-shelf software falls short and your organization needs tailored, ownable technology built to scale.'
    }
  };

  /* ------------------------------------------------------------------------
     Standalone View / Tab Router & Active Indicator
     ------------------------------------------------------------------------ */
  const VALID_VIEWS = ['top', 'services', 'about', 'objectives', 'values', 'why-us', 'contact'];
  const viewSections = Array.from(document.querySelectorAll('[data-view]'));
  const navIndicatorLinks = Array.from(
    document.querySelectorAll('.nav-desktop .nav-link, .nav-desktop .btn, .nav-mobile .nav-mobile-link, .nav-mobile .btn')
  );

  const activateView = (viewName, options = { updateHash: true, scrollTop: true }) => {
    const targetView = VALID_VIEWS.includes(viewName) ? viewName : 'top';

    viewSections.forEach((el) => {
      const isMatch = el.getAttribute('data-view') === targetView;
      el.hidden = !isMatch;
      if (isMatch) {
        el.querySelectorAll('.reveal').forEach((rev) => rev.classList.add('is-visible'));
      }
    });

    document.body.classList.toggle('is-subview', targetView !== 'top');

    navIndicatorLinks.forEach((link) => {
      const href = link.getAttribute('href') || '';
      const linkView = href.startsWith('#') ? href.slice(1) : '';
      const isActive = linkView === targetView;
      link.classList.toggle('is-active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });

    if (options.updateHash) {
      const newHash = `#${targetView}`;
      if (window.location.hash !== newHash) {
        history.pushState(null, '', newHash);
      }
    }

    if (options.scrollTop) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }

    if (targetView === 'top') {
      window.dispatchEvent(new CustomEvent('mehrom:home-active'));
    }
  };

  // Route all internal hash links targeting a standalone view
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const hash = link.getAttribute('href').slice(1);
    if (VALID_VIEWS.includes(hash)) {
      e.preventDefault();
      activateView(hash, { updateHash: true, scrollTop: true });
    }
  });

  window.addEventListener('hashchange', () => {
    const hash = window.location.hash.replace(/^#/, '');
    activateView(hash || 'top', { updateHash: false, scrollTop: true });
  });

  const initialHash = window.location.hash.replace(/^#/, '');
  activateView(VALID_VIEWS.includes(initialHash) ? initialHash : 'top', {
    updateHash: false,
    scrollTop: false
  });

  /* ------------------------------------------------------------------------
     Sticky Header Scroll State
     ------------------------------------------------------------------------ */
  const header = document.getElementById('site-header');
  const handleScroll = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById('nav-toggle');
  const navMobile = document.getElementById('nav-mobile');

  const closeMobileNav = () => {
    if (!navToggle || !navMobile) return;
    navToggle.setAttribute('aria-expanded', 'false');
    navMobile.classList.remove('is-open');
    navMobile.setAttribute('aria-hidden', 'true');
  };

  if (navToggle && navMobile) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      navMobile.classList.toggle('is-open', !expanded);
      navMobile.setAttribute('aria-hidden', String(expanded));
    });

    navMobile.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMobileNav);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMobile.classList.contains('is-open')) {
        closeMobileNav();
        navToggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Reusable Keyboard-Accessible Tablist Helper
     ------------------------------------------------------------------------ */
  const wireTabs = (tabs, onSelect) => {
    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => {
        tabs.forEach((t) => t.setAttribute('aria-selected', 'false'));
        tab.setAttribute('aria-selected', 'true');
        onSelect(tab);
      });

      tab.addEventListener('keydown', (e) => {
        let targetIndex = null;
        if (e.key === 'ArrowRight') targetIndex = (index + 1) % tabs.length;
        if (e.key === 'ArrowLeft') targetIndex = (index - 1 + tabs.length) % tabs.length;
        if (e.key === 'Home') targetIndex = 0;
        if (e.key === 'End') targetIndex = tabs.length - 1;
        if (targetIndex !== null) {
          e.preventDefault();
          tabs[targetIndex].focus();
          tabs[targetIndex].click();
        }
      });
    });
  };

  /* ------------------------------------------------------------------------
     Service Filter Tabs
     ------------------------------------------------------------------------ */
  const serviceTabs = Array.from(document.querySelectorAll('[data-filter]'));
  const serviceCards = Array.from(document.querySelectorAll('#services-grid .service-card'));

  wireTabs(serviceTabs, (tab) => {
    const filter = tab.getAttribute('data-filter');
    serviceCards.forEach((card) => {
      const cat = card.getAttribute('data-category');
      const show = filter === 'all' || cat === filter;
      card.hidden = !show;
    });
  });

  /* ------------------------------------------------------------------------
     Strategic Objectives Tabs
     ------------------------------------------------------------------------ */
  const objTabs = Array.from(document.querySelectorAll('[data-obj-filter]'));
  const objCards = Array.from(document.querySelectorAll('#objectives-grid .objective-card'));

  wireTabs(objTabs, (tab) => {
    const filter = tab.getAttribute('data-obj-filter');
    objCards.forEach((card) => {
      const cat = card.getAttribute('data-obj-cat');
      const show = filter === 'all' || cat === filter;
      card.hidden = !show;
    });
  });

  /* ------------------------------------------------------------------------
     Service Detail Modal (Focus Management + Escape to Close)
     ------------------------------------------------------------------------ */
  const modal = document.getElementById('service-modal');
  const modalClose = document.getElementById('modal-close');
  const modalCancel = document.getElementById('modal-cancel-btn');
  const modalRequest = document.getElementById('modal-request-btn');
  const modalIndex = document.getElementById('modal-index');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalDeliverables = document.getElementById('modal-deliverables');
  const modalUseCase = document.getElementById('modal-usecase');
  const serviceSelect = document.getElementById('service-select');

  let lastTriggerEl = null;
  let activeServiceTitle = '';

  const openModal = (serviceId, triggerEl) => {
    const data = SERVICE_DETAILS[serviceId];
    if (!data || !modal) return;

    lastTriggerEl = triggerEl || document.activeElement;
    activeServiceTitle = data.title;

    modalIndex.textContent = data.index;
    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.description;
    modalUseCase.textContent = data.useCase;

    modalDeliverables.innerHTML = '';
    data.deliverables.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      modalDeliverables.appendChild(li);
    });

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  };

  const closeModal = () => {
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  };

  serviceCards.forEach((card) => {
    card.addEventListener('click', () => {
      openModal(card.getAttribute('data-service-id'), card);
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalCancel) modalCancel.addEventListener('click', closeModal);

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) {
        closeModal();
      }
      if (e.key === 'Tab' && modal.classList.contains('is-open')) {
        const focusable = Array.from(modal.querySelectorAll('button, a[href], input, select, textarea')).filter(
          (el) => !el.disabled && el.offsetParent !== null
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  if (modalRequest) {
    modalRequest.addEventListener('click', () => {
      if (serviceSelect && activeServiceTitle) {
        serviceSelect.value = activeServiceTitle;
        serviceSelect.classList.remove('is-invalid');
        const errEl = document.getElementById('error-service');
        if (errEl) errEl.textContent = '';
      }
      closeModal();
      activateView('contact', { updateHash: true, scrollTop: true });
      setTimeout(() => {
        const nameInput = document.getElementById('full-name');
        if (nameInput) nameInput.focus({ preventScroll: true });
      }, 150);
    });
  }

  /* ------------------------------------------------------------------------
     Project Inquiry Form Validation + Email / WhatsApp Handoff
     ------------------------------------------------------------------------ */
  const form = document.getElementById('inquiry-form');
  const formStatus = document.getElementById('form-status');
  const formStatusText = document.getElementById('form-status-text');
  const mailtoLaunch = document.getElementById('mailto-launch');
  const whatsappLaunch = document.getElementById('whatsapp-launch');

  const setFieldError = (input, errorId, message) => {
    const errEl = document.getElementById(errorId);
    if (message) {
      input.classList.add('is-invalid');
      input.setAttribute('aria-invalid', 'true');
      if (errEl) errEl.textContent = message;
      return false;
    }
    input.classList.remove('is-invalid');
    input.removeAttribute('aria-invalid');
    if (errEl) errEl.textContent = '';
    return true;
  };

  if (form) {
    const nameInput = document.getElementById('full-name');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const messageInput = document.getElementById('message');

    const clearOnInput = (input, errorId) => {
      input.addEventListener('input', () => {
        if (input.classList.contains('is-invalid')) {
          setFieldError(input, errorId, '');
        }
      });
    };

    clearOnInput(nameInput, 'error-name');
    clearOnInput(emailInput, 'error-email');
    clearOnInput(serviceSelect, 'error-service');
    clearOnInput(messageInput, 'error-message');

    form.addEventListener('reset', () => {
      setTimeout(() => {
        [
          [nameInput, 'error-name'],
          [emailInput, 'error-email'],
          [serviceSelect, 'error-service'],
          [messageInput, 'error-message']
        ].forEach(([el, errId]) => setFieldError(el, errId, ''));
        if (formStatus) formStatus.hidden = true;
      }, 0);
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const phoneVal = phoneInput.value.trim();
      const serviceVal = serviceSelect.value.trim();
      const messageVal = messageInput.value.trim();

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      const okName = setFieldError(nameInput, 'error-name', nameVal.length < 2 ? 'Please enter your full name.' : '');
      const okEmail = setFieldError(emailInput, 'error-email', !emailRegex.test(emailVal) ? 'Please enter a valid email address.' : '');
      const okService = setFieldError(serviceSelect, 'error-service', !serviceVal ? 'Please select a service of interest.' : '');
      const okMessage = setFieldError(messageInput, 'error-message', messageVal.length < 10 ? 'Please share a brief description (at least 10 characters).' : '');

      if (!okName || !okEmail || !okService || !okMessage) {
        const firstInvalid = form.querySelector('.is-invalid');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const subject = `Project Inquiry: ${serviceVal} — ${nameVal}`;
      const bodyLines = [
        `Hello Mehrom Innovations Team,`,
        ``,
        `Name: ${nameVal}`,
        `Email: ${emailVal}`,
        phoneVal ? `Phone / WhatsApp: ${phoneVal}` : null,
        `Service of Interest: ${serviceVal}`,
        ``,
        `Project Details:`,
        messageVal
      ].filter((line) => line !== null);

      const fullBody = bodyLines.join('\n');

      mailtoLaunch.href = `mailto:mehrominnovations@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(fullBody)}`;
      whatsappLaunch.href = `https://wa.me/263787207688?text=${encodeURIComponent(fullBody)}`;

      formStatusText.textContent = `Thank you, ${nameVal}. Your inquiry for ${serviceVal} is formatted and ready to send directly to mehrominnovations@gmail.com or via WhatsApp.`;
      formStatus.hidden = false;
      formStatus.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  /* ------------------------------------------------------------------------
     Live Hero Canvas: Glowing Africa Nodes, Moving Gold Lines & Building Lights
     ------------------------------------------------------------------------ */
  const heroCanvas = document.getElementById('hero-live-canvas');
  const heroSection = document.getElementById('top');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (heroCanvas && heroSection && !prefersReducedMotion) {
    const ctx = heroCanvas.getContext('2d');
    let width = 0;
    let height = 0;
    let rafId = null;

    // 1. Network nodes concentrated over Africa (right 52%..92%, y 10%..72%)
    const nodes = Array.from({ length: 36 }, (_, i) => ({
      xPct: 0.48 + ((i * 37) % 44) / 100 + (Math.random() * 0.04 - 0.02),
      yPct: 0.1 + ((i * 53) % 60) / 100 + (Math.random() * 0.04 - 0.02),
      phase: Math.random() * Math.PI * 2,
      speed: 0.015 + Math.random() * 0.025,
      maxR: 1.8 + Math.random() * 2.2
    }));

    // 2. Moving golden signal lines across Africa & skyline horizon
    const streams = Array.from({ length: 7 }, (_, i) => ({
      progress: Math.random(),
      speed: 0.0022 + Math.random() * 0.0025,
      x1Pct: i < 4 ? 0.48 + Math.random() * 0.18 : 0.25 + Math.random() * 0.25,
      y1Pct: i < 4 ? 0.15 + Math.random() * 0.42 : 0.78 + Math.random() * 0.12,
      x2Pct: i < 4 ? 0.72 + Math.random() * 0.2 : 0.76 + Math.random() * 0.2,
      y2Pct: i < 4 ? 0.18 + Math.random() * 0.45 : 0.72 + Math.random() * 0.16,
      arc: (Math.random() - 0.5) * 0.16
    }));

    // 3. Building window lights turning on and off along the lower skyline
    const buildingLights = Array.from({ length: 44 }, (_, i) => ({
      xPct: 0.26 + ((i * 29) % 70) / 100 + (Math.random() * 0.02 - 0.01),
      yPct: 0.74 + ((i * 19) % 21) / 100,
      w: 2 + (i % 2),
      h: 2 + ((i + 1) % 2),
      on: Math.random() > 0.45,
      timer: Math.floor(Math.random() * 140),
      interval: 55 + Math.floor(Math.random() * 140),
      alpha: Math.random()
    }));

    const resizeCanvas = () => {
      const rect = heroSection.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      heroCanvas.width = Math.floor(width * dpr);
      heroCanvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = () => {
      if (heroSection.hidden) {
        rafId = null;
        return;
      }

      ctx.clearRect(0, 0, width, height);

      // Draw appearing & disappearing glowing dots over Africa
      nodes.forEach((n) => {
        n.phase += n.speed;
        const pulse = (Math.sin(n.phase) + 1) * 0.5; // 0 -> 1 -> 0
        if (pulse < 0.06) return;

        const x = n.xPct * width;
        const y = n.yPct * height;
        const r = n.maxR * (0.45 + 0.55 * pulse);

        const grad = ctx.createRadialGradient(x, y, 0, x, y, r * 4.5);
        grad.addColorStop(0, `rgba(255, 246, 198, ${0.9 * pulse})`);
        grad.addColorStop(0.35, `rgba(242, 210, 114, ${0.55 * pulse})`);
        grad.addColorStop(1, 'rgba(212, 167, 56, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(x, y, r * 4.5, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw moving golden data streams across Africa & skyline
      streams.forEach((s) => {
        s.progress += s.speed;
        if (s.progress > 1.2) {
          s.progress = -0.2;
        }

        const x1 = s.x1Pct * width;
        const y1 = s.y1Pct * height;
        const x2 = s.x2Pct * width;
        const y2 = s.y2Pct * height;
        const cx = (x1 + x2) * 0.5;
        const cy = (y1 + y2) * 0.5 + s.arc * height;

        const steps = 16;
        const head = s.progress;
        const tail = head - 0.24;

        ctx.lineCap = 'round';
        for (let i = 0; i < steps; i++) {
          const t0 = tail + (i / steps) * (head - tail);
          const t1 = tail + ((i + 1) / steps) * (head - tail);
          if (t1 < 0 || t0 > 1) continue;

          const ct0 = Math.max(0, Math.min(1, t0));
          const ct1 = Math.max(0, Math.min(1, t1));

          const px0 = (1 - ct0) * (1 - ct0) * x1 + 2 * (1 - ct0) * ct0 * cx + ct0 * ct0 * x2;
          const py0 = (1 - ct0) * (1 - ct0) * y1 + 2 * (1 - ct0) * ct0 * cy + ct0 * ct0 * y2;
          const px1 = (1 - ct1) * (1 - ct1) * x1 + 2 * (1 - ct1) * ct1 * cx + ct1 * ct1 * x2;
          const py1 = (1 - ct1) * (1 - ct1) * y1 + 2 * (1 - ct1) * ct1 * cy + ct1 * ct1 * y2;

          const fade = (i + 1) / steps;
          ctx.strokeStyle = `rgba(255, 232, 150, ${0.72 * fade})`;
          ctx.lineWidth = 1 + 1.4 * fade;
          ctx.beginPath();
          ctx.moveTo(px0, py0);
          ctx.lineTo(px1, py1);
          ctx.stroke();
        }
      });

      // Draw building lights switching on and off
      buildingLights.forEach((b) => {
        b.timer += 1;
        if (b.timer >= b.interval) {
          b.timer = 0;
          b.on = !b.on;
        }
        const target = b.on ? 0.92 : 0.05;
        b.alpha += (target - b.alpha) * 0.08;
        if (b.alpha < 0.08) return;

        const bx = b.xPct * width;
        const by = b.yPct * height;
        ctx.fillStyle = `rgba(255, 236, 170, ${b.alpha})`;
        ctx.fillRect(bx, by, b.w, b.h);
      });

      rafId = requestAnimationFrame(drawFrame);
    };

    const startHeroLoop = () => {
      if (!rafId && !heroSection.hidden) {
        resizeCanvas();
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    window.addEventListener('resize', resizeCanvas, { passive: true });
    window.addEventListener('hashchange', () => setTimeout(startHeroLoop, 50));
    window.addEventListener('mehrom:home-active', startHeroLoop);
    startHeroLoop();
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal Choreography (Respects prefers-reduced-motion)
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  }
})();
