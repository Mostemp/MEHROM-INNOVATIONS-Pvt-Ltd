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
     Position Outlying Dot Blink Veils Over hero-africa-tech.png (object-fit: cover)
     ------------------------------------------------------------------------ */
  const dotVeils = Array.from(document.querySelectorAll('.hero-dot-veil'));
  const heroMedia = document.querySelector('.hero-media');
  const heroBaseImg = document.querySelector('.hero-img-base');

  const getHeroImageLayout = (w, h) => {
    const imgW = 1344;
    const imgH = 756;
    const isContain = heroBaseImg && window.getComputedStyle(heroBaseImg).objectFit === 'contain';
    const scale = isContain ? Math.min(w / imgW, h / imgH) : Math.max(w / imgW, h / imgH);
    const drawnW = imgW * scale;
    const drawnH = imgH * scale;
    const posX = isContain ? 1.0 : 0.68;
    const posY = 0.5;
    return {
      offsetX: (w - drawnW) * posX,
      offsetY: (h - drawnH) * posY,
      drawnW,
      drawnH
    };
  };

  const positionDotVeils = () => {
    if (!heroMedia || dotVeils.length === 0) return;
    const rect = heroMedia.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const { offsetX, offsetY, drawnW, drawnH } = getHeroImageLayout(rect.width, rect.height);

    dotVeils.forEach((veil) => {
      const ix = parseFloat(veil.getAttribute('data-img-x') || '0');
      const iy = parseFloat(veil.getAttribute('data-img-y') || '0');
      veil.style.left = `${offsetX + ix * drawnW}px`;
      veil.style.top = `${offsetY + iy * drawnH}px`;
    });
  };

  if (dotVeils.length > 0) {
    positionDotVeils();
    window.addEventListener('resize', positionDotVeils, { passive: true });
    window.addEventListener('mehrom:home-active', positionDotVeils);
  }

  /* ------------------------------------------------------------------------
     Live Twinkling Stars & Signal Pulses on Real Africa Hubs
     ------------------------------------------------------------------------ */
  const starCanvas = document.getElementById('hero-star-canvas');
  const heroSection = document.getElementById('top');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (starCanvas && heroMedia && heroSection && !prefersReduced) {
    const ctx = starCanvas.getContext('2d');
    let cw = 0;
    let ch = 0;
    let rafId = null;

    // Exact normalized (x, y) coordinates of the 28 brightest star hubs in hero-africa-tech.png
    const AFRICA_STARS = [
      [0.7121, 0.6746], [0.6004, 0.3532], [0.7054, 0.5476], [0.7143, 0.2183],
      [0.8170, 0.5238], [0.8013, 0.6190], [0.8728, 0.6389], [0.5781, 0.2103],
      [0.6406, 0.4167], [0.8237, 0.4802], [0.5625, 0.2500], [0.6875, 0.1905],
      [0.6429, 0.1349], [0.7054, 0.1627], [0.7679, 0.6905], [0.6786, 0.1508],
      [0.7388, 0.1706], [0.6763, 0.3849], [0.6138, 0.4048], [0.7969, 0.7103],
      [0.7835, 0.4921], [0.7924, 0.1905], [0.8348, 0.3889], [0.7634, 0.2659],
      [0.8661, 0.4484], [0.6763, 0.2778], [0.6964, 0.4325], [0.8036, 0.5833]
    ].map(([nx, ny], idx) => ({
      nx,
      ny,
      phase: (idx * 0.73) % (Math.PI * 2),
      speed: 0.025 + (idx % 5) * 0.008,
      baseSize: idx < 10 ? 18 : 13
    }));

    // Live signal pulses traveling between neighboring real stars on Africa
    const pulses = [
      [0, 2], [2, 4], [4, 6], [1, 8], [8, 17], [3, 11], [13, 16], [23, 22], [22, 24], [14, 19]
    ].map(([fromIdx, toIdx], i) => ({
      from: AFRICA_STARS[fromIdx],
      to: AFRICA_STARS[toIdx],
      t: (i * 0.13) % 1,
      speed: 0.0055 + (i % 3) * 0.0018
    }));

    let layout = { offsetX: 0, offsetY: 0, drawnW: 1344, drawnH: 756 };

    const updateStarCanvasSize = () => {
      const rect = heroMedia.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = rect.width;
      ch = rect.height;
      starCanvas.width = Math.floor(cw * dpr);
      starCanvas.height = Math.floor(ch * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      layout = getHeroImageLayout(cw, ch);
    };

    const drawStars = () => {
      if (heroSection.hidden) {
        rafId = null;
        return;
      }

      ctx.clearRect(0, 0, cw, ch);

      // 1. Twinkle each real star on Africa with soft radial bloom + 4-point flare
      AFRICA_STARS.forEach((s) => {
        s.phase += s.speed;
        const wave = (Math.sin(s.phase) + 1) * 0.5; // 0..1
        const intensity = Math.pow(wave, 1.6); // sharper star flare
        if (intensity < 0.05) return;

        const sx = layout.offsetX + s.nx * layout.drawnW;
        const sy = layout.offsetY + s.ny * layout.drawnH;
        const radius = s.baseSize * (0.55 + 0.75 * intensity);

        // Soft golden halo
        const grad = ctx.createRadialGradient(sx, sy, 0, sx, sy, radius);
        grad.addColorStop(0, `rgba(255, 250, 220, ${0.95 * intensity})`);
        grad.addColorStop(0.28, `rgba(246, 220, 131, ${0.65 * intensity})`);
        grad.addColorStop(1, 'rgba(212, 167, 56, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(sx, sy, radius, 0, Math.PI * 2);
        ctx.fill();

        // Crisp 4-point star cross flare when bright
        if (intensity > 0.35) {
          const arm = radius * 1.15;
          ctx.strokeStyle = `rgba(255, 246, 200, ${0.72 * intensity})`;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(sx - arm, sy);
          ctx.lineTo(sx + arm, sy);
          ctx.moveTo(sx, sy - arm);
          ctx.lineTo(sx, sy + arm);
          ctx.stroke();
        }
      });

      // 2. Live golden light pulses traveling between real star hubs
      pulses.forEach((p) => {
        p.t += p.speed;
        if (p.t > 1) p.t = 0;

        const x1 = layout.offsetX + p.from.nx * layout.drawnW;
        const y1 = layout.offsetY + p.from.ny * layout.drawnH;
        const x2 = layout.offsetX + p.to.nx * layout.drawnW;
        const y2 = layout.offsetY + p.to.ny * layout.drawnH;

        const px = x1 + (x2 - x1) * p.t;
        const py = y1 + (y2 - y1) * p.t;
        const edgeFade = Math.sin(p.t * Math.PI);

        const pGrad = ctx.createRadialGradient(px, py, 0, px, py, 9);
        pGrad.addColorStop(0, `rgba(255, 250, 215, ${0.95 * edgeFade})`);
        pGrad.addColorStop(0.5, `rgba(242, 210, 114, ${0.55 * edgeFade})`);
        pGrad.addColorStop(1, 'rgba(212, 167, 56, 0)');
        ctx.fillStyle = pGrad;
        ctx.beginPath();
        ctx.arc(px, py, 9, 0, Math.PI * 2);
        ctx.fill();
      });

      rafId = requestAnimationFrame(drawStars);
    };

    const startStarLoop = () => {
      if (!rafId && !heroSection.hidden) {
        updateStarCanvasSize();
        rafId = requestAnimationFrame(drawStars);
      }
    };

    window.addEventListener('resize', updateStarCanvasSize, { passive: true });
    window.addEventListener('hashchange', () => setTimeout(startStarLoop, 50));
    window.addEventListener('mehrom:home-active', startStarLoop);
    startStarLoop();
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
