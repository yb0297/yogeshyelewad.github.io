(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;

  const PROJECT_ORDER = ['fake-news', 'vlc', 'can-metro'];

  const PROJECTS = {
    'fake-news': {
      title: 'Fake News Detection using Bi-RNN',
      meta: 'Machine Learning · NLP · IEEE RMKMATE 2025',
      image: './assets/fake news.jpg',
      alt: 'Fake News Detection using Bidirectional RNN',
      description:
        'Developed a standalone Bidirectional Recurrent Neural Network (Bi-RNN) using TensorFlow and Python to detect and classify misinformation on the Indian Fake News dataset. Benchmarked directly against a multilayer perceptron (MLP) architecture to evaluate sequential context advantages.',
      challenge:
        'Misinformation often relies on subtle phrasing where forward-only reading misses decisive context across long headlines and article bodies.',
      approach:
        'Evaluated a clean, non-hybrid Bi-RNN against an MLP baseline on 5K+ labeled articles to isolate the real gain of bidirectional sequential memory.',
      pipeline: ['5K+ Dataset', 'Tokenize & Embed', 'Bi-RNN Layers', 'MLP Benchmark', '95% Classifier'],
      github: 'https://github.com/yb0297/fake-news-detection',
      specs: [
        { label: 'Accuracy', value: '95%' },
        { label: 'Dataset', value: '5K+ Articles' },
        { label: 'Architecture', value: 'Bidirectional RNN' },
        { label: 'Published', value: 'IEEE Xplore · 2025' }
      ]
    },
    vlc: {
      title: 'Visible Light Communication',
      meta: 'IoT & Communication · Optical Wireless · Arduino',
      image: './assets/light.jpg',
      alt: 'Visible Light Communication hardware prototype',
      description:
        'Implemented an optical wireless communication system using visible light modulation to transmit real-time text and audio signals between transmitter and receiver hardware, demonstrating practical Li-Fi style short-range data links.',
      challenge:
        'Achieving clean, low-noise transmission of both discrete text packets and analog audio using ordinary visible-spectrum LEDs under ambient lighting.',
      approach:
        'Engineered dual-mode modulation/demodulation circuits driven by Arduino microcontrollers with calibrated photodiode reception stages.',
      pipeline: ['Text / Audio Input', 'Arduino Encoder', 'LED Modulator', 'Photodiode RX', 'Signal Output'],
      github: 'https://github.com/yb0297/visible-light-communication',
      specs: [
        { label: 'Medium', value: 'Visible Light Spectrum' },
        { label: 'Payloads', value: 'Text & Audio Transfer' },
        { label: 'Controller', value: 'Arduino Embedded' },
        { label: 'Domain', value: 'IoT · Electronics' }
      ]
    },
    'can-metro': {
      title: 'CAN-Based Metro Light Control',
      meta: 'Electronics Engineering · CAN Protocol · Embedded C++',
      image: './assets/Project Pictures .jpg',
      alt: 'CAN-Based Metro Light Control hardware prototype',
      description:
        'Designed and implemented an intelligent lighting control architecture for metro environments communicating over the Controller Area Network (CAN) protocol, featuring automated brightness adjustment and energy-saving control logic.',
      challenge:
        'Metro stations run continuous lighting across long corridors where manual or rigid timers waste power and lack fault-resilient node communication.',
      approach:
        'Built a multi-node Controller Area Network (CAN) bus running embedded C++ logic to dynamically scale luminance based on real-time zone demand.',
      pipeline: ['Zone Sensors', 'Control Node', 'CAN Bus Frame', 'Driver Nodes', 'Adaptive Dimming'],
      github: 'https://github.com/yb0297/CAN-based-Metro-light-control-system-',
      specs: [
        { label: 'Protocol', value: 'CAN Bus' },
        { label: 'Focus', value: 'Energy Optimization' },
        { label: 'Control', value: 'Automated Brightness' },
        { label: 'Stack', value: 'Hardware · Embedded C++' }
      ]
    }
  };

  // Rising subtle particles in hero
  function initParticles() {
    if (prefersReducedMotion) return;
    const container = document.getElementById('heroParticles');
    if (!container) return;

    const count = 28;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i += 1) {
      const dot = document.createElement('span');
      dot.className = 'hero-particle';
      const size = Math.random() * 5 + 3;
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.left = `${Math.random() * 100}%`;
      dot.style.bottom = `-${Math.random() * 20}%`;
      dot.style.animationDuration = `${Math.random() * 10 + 9}s`;
      dot.style.animationDelay = `${Math.random() * 8}s`;
      frag.appendChild(dot);
    }
    container.appendChild(frag);
  }

  // Living Neural-Signal Constellation + Harmonic Waves canvas
  function initSignalCanvas() {
    const canvas = document.getElementById('signalCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let phase = 0;
    let px = 0.5;
    let py = 0.5;
    let cursorX = -999;
    let cursorY = -999;

    const waves = [
      { amp: 28, freq: 0.0045, alpha: 0.24, color: '255, 255, 255', y: 0.65, lw: 1.5 },
      { amp: 40, freq: 0.0032, alpha: 0.18, color: '240, 147, 251', y: 0.58, lw: 1.2 },
      { amp: 20, freq: 0.0066, alpha: 0.2, color: '251, 191, 36', y: 0.72, lw: 1.1 }
    ];

    const nodes = Array.from({ length: 28 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00028,
      vy: (Math.random() - 0.5) * 0.00028,
      r: Math.random() * 1.8 + 1.1
    }));

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);

      // Signal harmonics
      waves.forEach((w, i) => {
        ctx.beginPath();
        const baseY = height * w.y + (py - 0.5) * (18 + i * 8);
        const modAmp = w.amp * (0.85 + Math.abs(px - 0.5) * 0.5);
        for (let x = 0; x <= width; x += 6) {
          const env = Math.sin((x / width) * Math.PI);
          const y =
            baseY +
            Math.sin(x * w.freq + phase * (i + 1) * 0.55 + px * 2) * modAmp * env +
            Math.cos(x * w.freq * 1.8 - phase * 0.6) * (modAmp * 0.22) * env;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(${w.color}, ${w.alpha})`;
        ctx.lineWidth = w.lw;
        ctx.stroke();
      });

      // Neural constellation nodes + proximity links
      const maxDist = Math.min(165, width * 0.16);
      const pts = nodes.map((n) => ({
        x: n.x * width,
        y: n.y * height,
        r: n.r
      }));

      for (let i = 0; i < pts.length; i += 1) {
        const a = pts[i];
        for (let j = i + 1; j < pts.length; j += 1) {
          const b = pts[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < maxDist) {
            const alpha = (1 - d / maxDist) * 0.22;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }
        // Subtle gravity link to cursor
        if (cursorX > 0 && cursorY > 0) {
          const dc = Math.hypot(a.x - cursorX, a.y - cursorY);
          if (dc < 170) {
            const alpha = (1 - dc / 170) * 0.34;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(cursorX, cursorY);
            ctx.strokeStyle = `rgba(251, 191, 36, ${alpha})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
        ctx.fill();
      }
    }

    function updateNodes() {
      nodes.forEach((n) => {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x <= 0 || n.x >= 1) n.vx *= -1;
        if (n.y <= 0 || n.y >= 1) n.vy *= -1;
      });
    }

    resize();
    draw();
    window.addEventListener('resize', () => {
      resize();
      if (prefersReducedMotion) draw();
    });

    if (!prefersReducedMotion) {
      window.addEventListener(
        'pointermove',
        (e) => {
          const rect = canvas.getBoundingClientRect();
          px = e.clientX / Math.max(1, window.innerWidth);
          py = e.clientY / Math.max(1, window.innerHeight);
          cursorX = e.clientX - rect.left;
          cursorY = e.clientY - rect.top;
        },
        { passive: true }
      );
      window.addEventListener('pointerleave', () => {
        cursorX = -999;
        cursorY = -999;
      });
      const tick = () => {
        phase += 0.018;
        updateNodes();
        draw();
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
  }

  // Typing animation
  function initTyping() {
    const el = document.getElementById('typingText');
    if (!el || prefersReducedMotion) return;

    const phrases = [
      'Award-Winning Researcher',
      "Chancellor's Award Recipient · 2026",
      'M.Tech, AI in Signal Processing · COEP',
      'Former Vice Chairperson, Aakash Research Labs',
      'Former R&D Advisor, IEEE SRMIST SSIT',
      'Co-Founder of Weebs Hideout'
    ];

    let idx = 0;
    let chars = phrases[0].length;
    let deleting = true;

    function step() {
      const target = phrases[idx];
      if (deleting) {
        chars -= 1;
        el.textContent = target.slice(0, chars);
        if (chars <= 0) {
          deleting = false;
          idx = (idx + 1) % phrases.length;
          setTimeout(step, 340);
          return;
        }
        setTimeout(step, 28);
      } else {
        chars += 1;
        el.textContent = target.slice(0, chars);
        if (chars >= target.length) {
          deleting = true;
          setTimeout(step, 2100);
          return;
        }
        setTimeout(step, 52);
      }
    }

    setTimeout(step, 1800);
  }

  // Animated counters (hero stats immediately + research metrics on view)
  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-count') || '0', 10);
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = target <= 5 ? 650 : 1050;
    const start = performance.now();

    function frame(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = Math.round(eased * target);
      el.textContent = progress < 1 ? `${val}` : `${target}${suffix}`;
      if (progress < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function initCounters() {
    if (prefersReducedMotion) return;
    document.querySelectorAll('.stat-number[data-count]').forEach(animateCounter);

    const metrics = document.querySelectorAll('.metric-number[data-count]');
    if (!metrics.length || !('IntersectionObserver' in window)) return;
    const metricObs = new IntersectionObserver(
      (entries, o) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            o.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );
    metrics.forEach((el) => metricObs.observe(el));
  }

  // Navbar, scroll progress, active nav link & back-to-top
  function initScrollUI() {
    const navbar = document.getElementById('navbar');
    const progress = document.getElementById('scrollProgress');
    const backBtn = document.getElementById('backToTop');
    const navLinks = Array.from(document.querySelectorAll('.nav-link'));
    const sections = navLinks
      .map((l) => {
        const href = l.getAttribute('href');
        return href && href.startsWith('#') ? document.querySelector(href) : null;
      })
      .filter(Boolean);

    const timelineEl = document.querySelector('.timeline');
    const timelineProgress = document.getElementById('timelineProgress');

    function onScroll() {
      const y = window.scrollY;
      if (navbar) navbar.classList.toggle('scrolled', y > 40);
      if (backBtn) backBtn.classList.toggle('visible', y > 320);

      if (progress) {
        const total = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.width = `${total > 0 ? Math.min(100, (y / total) * 100) : 0}%`;
      }

      if (timelineEl && timelineProgress) {
        const rect = timelineEl.getBoundingClientRect();
        const viewAnchor = window.innerHeight * 0.68;
        const pct = Math.max(0, Math.min(1, (viewAnchor - rect.top) / rect.height));
        timelineProgress.style.transform = `translateX(-50%) scaleY(${pct})`;
      }

      let current = '';
      sections.forEach((sec) => {
        if (y >= sec.offsetTop - 160) current = `#${sec.id}`;
      });
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === current);
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (backBtn) {
      backBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      });
    }
  }

  // Mobile hamburger menu
  function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    if (!hamburger || !navMenu) return;

    function close() {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
    }

    hamburger.addEventListener('click', () => {
      const open = !navMenu.classList.contains('active');
      hamburger.classList.toggle('active', open);
      navMenu.classList.toggle('active', open);
      hamburger.setAttribute('aria-expanded', String(open));
    });

    navMenu.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', close);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('active')) close();
    });
  }

  // 3D scroll reveals & skill bars
  function initReveals() {
    const reveals = document.querySelectorAll('.reveal');
    const bars = document.querySelectorAll('.skill-bar[data-width]');

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      reveals.forEach((el) => el.classList.add('in'));
      bars.forEach((b) => { b.style.width = `${b.getAttribute('data-width')}%`; });
      return;
    }

    const obs = new IntersectionObserver(
      (entries, o) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            o.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: '0px 0px -20px 0px' }
    );
    reveals.forEach((el) => obs.observe(el));

    const barObs = new IntersectionObserver(
      (entries, o) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.width = `${entry.target.getAttribute('data-width')}%`;
            o.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    bars.forEach((b) => barObs.observe(b));
  }

  // 3D tilt + specular glare on cards & profile sphere
  function init3DTilt() {
    if (prefersReducedMotion || isCoarsePointer) return;

    const profileCard = document.getElementById('profileCard');
    if (profileCard) {
      profileCard.addEventListener('pointermove', (e) => {
        const rect = profileCard.getBoundingClientRect();
        const px = (e.clientX - rect.left) / Math.max(1, rect.width);
        const py = (e.clientY - rect.top) / Math.max(1, rect.height);
        const ry = (px - 0.5) * 18;
        const rx = (0.5 - py) * 18;
        profileCard.style.transition = 'transform 80ms ease-out';
        profileCard.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      });
      profileCard.addEventListener('pointerleave', () => {
        profileCard.style.transition = 'transform 500ms cubic-bezier(0.16, 1, 0.3, 1)';
        profileCard.style.transform = '';
      });
    }

    document.querySelectorAll('.tilt-card').forEach((card) => {
      const glare = document.createElement('div');
      glare.className = 'tilt-glare';
      glare.setAttribute('aria-hidden', 'true');
      card.appendChild(glare);

      const isLarge = card.classList.contains('publication-card') || card.classList.contains('contact-form-container') || card.classList.contains('award-card');
      const maxTilt = isLarge ? 4 : 7;
      const lift = isLarge ? 12 : 16;

      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / Math.max(1, rect.width);
        const py = (e.clientY - rect.top) / Math.max(1, rect.height);
        const ry = (px - 0.5) * maxTilt * 2;
        const rx = (0.5 - py) * maxTilt * 2;

        card.style.transition = 'transform 90ms ease-out, box-shadow 220ms ease';
        card.style.transform = `perspective(1100px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateZ(${lift}px)`;
        card.style.setProperty('--glare-x', `${(px * 100).toFixed(1)}%`);
        card.style.setProperty('--glare-y', `${(py * 100).toFixed(1)}%`);
      });

      card.addEventListener('pointerleave', () => {
        card.style.transition = 'transform 460ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 240ms ease';
        card.style.transform = '';
      });
    });
  }

  // Subtle 3D scroll parallax for hero orbs
  function initParallax() {
    if (prefersReducedMotion) return;
    const shapes = document.querySelectorAll('.hero-shape');
    if (!shapes.length) return;

    let ticking = false;
    window.addEventListener(
      'scroll',
      () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          const y = window.scrollY;
          if (y < window.innerHeight * 1.4) {
            shapes.forEach((shape, i) => {
              const speed = (i + 1) * 0.08;
              shape.style.translate = `0 ${(y * speed).toFixed(1)}px`;
            });
          }
          ticking = false;
        });
      },
      { passive: true }
    );
  }

  // Interactive magnetic 3D buttons + click ripple bursts
  function initInteractiveButtons() {
    document.querySelectorAll('.btn, .filter-btn, .project-link, .mini-copy').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        if (prefersReducedMotion) return;
        const rect = btn.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const ripple = document.createElement('span');
        ripple.className = 'btn-ripple';
        ripple.style.width = `${size}px`;
        ripple.style.height = `${size}px`;
        ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
        ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
        btn.appendChild(ripple);
        setTimeout(() => ripple.remove(), 620);
      });

      if (!prefersReducedMotion && !isCoarsePointer && btn.classList.contains('btn')) {
        btn.addEventListener('mousemove', (e) => {
          const rect = btn.getBoundingClientRect();
          const x = e.clientX - rect.left - rect.width / 2;
          const y = e.clientY - rect.top - rect.height / 2;
          btn.style.transform = `translate(${(x * 0.14).toFixed(1)}px, ${(y * 0.14).toFixed(1)}px) perspective(600px) rotateX(${(y * -0.15).toFixed(2)}deg) rotateY(${(x * 0.09).toFixed(2)}deg)`;
        });
        btn.addEventListener('mouseleave', () => {
          btn.style.transform = '';
        });
      }
    });
  }

  // Project filter buttons
  function initFilters() {
    const btns = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.project-card');
    if (!btns.length || !cards.length) return;

    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter') || 'all';
        btns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', String(active));
        });
        cards.forEach((card) => {
          const match = filter === 'all' || card.getAttribute('data-category') === filter;
          card.classList.toggle('hidden-card', !match);
          if (match) card.classList.add('in');
        });
      });
    });
  }

  // Fullscreen Project Case-Study Lightbox Modal (safe DOM construction)
  let openProjectModal = null;

  function initModal() {
    const modal = document.getElementById('projectModal');
    const closeBtn = document.getElementById('modalClose');
    const secondaryClose = document.getElementById('modalSecondaryClose');
    const prevBtn = document.getElementById('modalPrev');
    const nextBtn = document.getElementById('modalNext');
    const counter = document.getElementById('modalCounter');
    const img = document.getElementById('modalImage');
    const meta = document.getElementById('modalMeta');
    const title = document.getElementById('modalTitle');
    const desc = document.getElementById('modalDesc');
    const challenge = document.getElementById('modalChallenge');
    const approach = document.getElementById('modalApproach');
    const arch = document.getElementById('modalArch');
    const specs = document.getElementById('modalSpecs');
    const github = document.getElementById('modalGithub');

    if (!modal || !closeBtn || !img || !meta || !title || !desc || !specs || !github) return;

    let lastFocused = null;
    let currentIdx = 0;

    function render(id) {
      const data = PROJECTS[id];
      if (!data) return;
      currentIdx = Math.max(0, PROJECT_ORDER.indexOf(id));
      img.src = data.image;
      img.alt = data.alt;
      meta.textContent = data.meta;
      title.textContent = data.title;
      desc.textContent = data.description;
      if (challenge) challenge.textContent = data.challenge;
      if (approach) approach.textContent = data.approach;
      if (counter) counter.textContent = `${currentIdx + 1} / ${PROJECT_ORDER.length}`;
      github.href = data.github;

      if (arch && Array.isArray(data.pipeline)) {
        const nodes = [];
        data.pipeline.forEach((step, idx) => {
          const pill = document.createElement('span');
          pill.className = 'arch-node';
          pill.textContent = step;
          nodes.push(pill);
          if (idx < data.pipeline.length - 1) {
            const arrow = document.createElement('i');
            arrow.className = 'fas fa-arrow-right arch-arrow';
            arrow.setAttribute('aria-hidden', 'true');
            nodes.push(arrow);
          }
        });
        arch.replaceChildren(...nodes);
      }

      specs.replaceChildren(
        ...data.specs.map((s) => {
          const wrap = document.createElement('div');
          const lbl = document.createElement('span');
          lbl.className = 'spec-label';
          lbl.textContent = s.label;
          const val = document.createElement('span');
          val.className = 'spec-value';
          val.textContent = s.value;
          wrap.append(lbl, val);
          return wrap;
        })
      );
    }

    function open(id) {
      if (!PROJECTS[id]) return;
      lastFocused = document.activeElement;
      render(id);
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    }

    openProjectModal = open;

    function close() {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
    }

    function stepProject(delta) {
      const next = (currentIdx + delta + PROJECT_ORDER.length) % PROJECT_ORDER.length;
      render(PROJECT_ORDER[next]);
    }

    document.querySelectorAll('.open-modal').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        open(btn.getAttribute('data-project-id'));
      });
    });

    document.querySelectorAll('.project-card').forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('a') || e.target.closest('button')) return;
        open(card.getAttribute('data-project-id'));
      });
    });

    if (prevBtn) prevBtn.addEventListener('click', () => stepProject(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => stepProject(1));
    closeBtn.addEventListener('click', close);
    if (secondaryClose) secondaryClose.addEventListener('click', close);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) close();
    });
    document.addEventListener('keydown', (e) => {
      if (!modal.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') stepProject(-1);
      else if (e.key === 'ArrowRight') stepProject(1);
    });
  }

  // Toast helper shared by Copy & Command Palette
  let showToastGlobal = () => {};

  function initCopy() {
    const toast = document.getElementById('toast');
    let timer = null;

    function showToast(msg) {
      if (!toast) return;
      toast.textContent = msg;
      toast.classList.add('show');
      clearTimeout(timer);
      timer = setTimeout(() => toast.classList.remove('show'), 2200);
    }

    showToastGlobal = showToast;

    function copyText(value, msg) {
      if (!value) return;
      const ok = () => showToast(msg || 'Copied to clipboard');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(ok).catch(() => showToast('Unable to copy'));
      } else {
        const area = document.createElement('textarea');
        area.value = value;
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        try {
          document.execCommand('copy');
          ok();
        } catch {
          showToast('Unable to copy');
        }
        document.body.removeChild(area);
      }
    }

    document.querySelectorAll('.copy-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        copyText(btn.getAttribute('data-copy'), btn.getAttribute('data-toast') || 'Copied to clipboard');
      });
    });

    return copyText;
  }

  // Quick Navigation Command Palette (⌘K / Ctrl+K)
  function initCommandPalette(copyFn) {
    const backdrop = document.getElementById('cmdkPalette');
    const trigger = document.getElementById('cmdkTrigger');
    const closeBtn = document.getElementById('cmdkClose');
    const input = document.getElementById('cmdkInput');
    const list = document.getElementById('cmdkList');
    if (!backdrop || !input || !list) return;

    const commands = [
      { title: 'Home', sub: 'Back to hero & profile overview', tag: 'Section', icon: 'fas fa-home', run: () => document.querySelector('#home')?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' }) },
      { title: 'About', sub: 'Snapshot, manifesto & skills', tag: 'Section', icon: 'fas fa-user', run: () => document.querySelector('#about')?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' }) },
      { title: 'Experience', sub: 'Aakash Research Labs, Weebs Hideout & IEEE', tag: 'Section', icon: 'fas fa-briefcase', run: () => document.querySelector('#experience')?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' }) },
      { title: 'Education', sub: 'COEP M.Tech & SRMIST B.Tech', tag: 'Section', icon: 'fas fa-graduation-cap', run: () => document.querySelector('#education')?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' }) },
      { title: 'Honors & Certifications', sub: "Chancellor's Award 2026 & 5 credentials", tag: 'Section', icon: 'fas fa-award', run: () => document.querySelector('#credentials')?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' }) },
      { title: 'Publications', sub: 'IEEE RMKMATE 2025 · 1 Citation · 16 Reads', tag: 'Section', icon: 'fas fa-file-alt', run: () => document.querySelector('#publications')?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' }) },
      { title: 'Contact', sub: 'Send a message via contact form', tag: 'Section', icon: 'fas fa-paper-plane', run: () => document.querySelector('#contact')?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' }) },
      { title: 'Fake News Detection (Bi-RNN)', sub: 'Open case study & architecture pipeline', tag: 'Project', icon: 'fas fa-brain', run: () => openProjectModal && openProjectModal('fake-news') },
      { title: 'Visible Light Communication', sub: 'Open optical link case study', tag: 'Project', icon: 'fas fa-lightbulb', run: () => openProjectModal && openProjectModal('vlc') },
      { title: 'CAN-Based Metro Light Control', sub: 'Open embedded bus case study', tag: 'Project', icon: 'fas fa-network-wired', run: () => openProjectModal && openProjectModal('can-metro') },
      {
        title: 'Copy IEEE BibTeX Citation',
        sub: 'RMKMATE 2025 · Doc 11042304',
        tag: 'Action',
        icon: 'fas fa-quote-right',
        run: () => copyFn('@inproceedings{yelewad2025fakenews, author={Yelewad, Yogesh and Vidhyut, S. and Suryakala S., Vasanthadev}, title={Fake News Detection using Bidirectional RNN}, booktitle={2025 2nd International Conference on Research Methodologies in Knowledge Management, Artificial Intelligence and Telecommunication Engineering (RMKMATE)}, year={2025}, publisher={IEEE}, note={IEEE Xplore Doc 11042304}}', 'BibTeX citation copied')
      },
      { title: 'Copy IEEE Paper Link', sub: 'ieeexplore.ieee.org/document/11042304', tag: 'Action', icon: 'fas fa-link', run: () => copyFn('https://ieeexplore.ieee.org/document/11042304', 'Paper link copied') },
      { title: 'Open GitHub Profile', sub: 'github.com/yb0297', tag: 'Link', icon: 'fab fa-github', run: () => { const a = document.createElement('a'); a.href = 'https://github.com/yb0297'; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.click(); } },
      { title: 'Open LinkedIn Profile', sub: 'linkedin.com/in/yogeshyelewad', tag: 'Link', icon: 'fab fa-linkedin', run: () => { const a = document.createElement('a'); a.href = 'https://www.linkedin.com/in/yogeshyelewad'; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.click(); } }
    ];

    let filtered = commands.slice();
    let activeIdx = 0;

    function renderList() {
      const q = input.value.trim().toLowerCase();
      filtered = q
        ? commands.filter((c) => `${c.title} ${c.sub} ${c.tag}`.toLowerCase().includes(q))
        : commands.slice();
      activeIdx = 0;

      if (!filtered.length) {
        const empty = document.createElement('div');
        empty.className = 'cmdk-empty';
        empty.textContent = 'No matching sections or actions found.';
        list.replaceChildren(empty);
        return;
      }

      list.replaceChildren(
        ...filtered.map((cmd, idx) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = `cmdk-item${idx === activeIdx ? ' active' : ''}`;
          btn.setAttribute('role', 'option');
          btn.setAttribute('aria-selected', String(idx === activeIdx));

          const icon = document.createElement('i');
          icon.className = cmd.icon;
          icon.setAttribute('aria-hidden', 'true');

          const textWrap = document.createElement('span');
          textWrap.className = 'cmdk-item-text';
          const t = document.createElement('span');
          t.className = 'cmdk-item-title';
          t.textContent = cmd.title;
          const s = document.createElement('span');
          s.className = 'cmdk-item-sub';
          s.textContent = cmd.sub;
          textWrap.append(t, s);

          const tag = document.createElement('span');
          tag.className = 'cmdk-item-tag';
          tag.textContent = cmd.tag;

          btn.append(icon, textWrap, tag);
          btn.addEventListener('mouseenter', () => setActive(idx));
          btn.addEventListener('click', () => execute(idx));
          return btn;
        })
      );
    }

    function setActive(idx) {
      activeIdx = idx;
      list.querySelectorAll('.cmdk-item').forEach((el, i) => {
        el.classList.toggle('active', i === activeIdx);
        el.setAttribute('aria-selected', String(i === activeIdx));
      });
      const activeEl = list.querySelectorAll('.cmdk-item')[activeIdx];
      if (activeEl) activeEl.scrollIntoView({ block: 'nearest' });
    }

    function execute(idx) {
      const cmd = filtered[idx];
      if (!cmd) return;
      close();
      cmd.run();
    }

    function open() {
      input.value = '';
      renderList();
      backdrop.classList.add('open');
      backdrop.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      setTimeout(() => input.focus(), 20);
    }

    function close() {
      backdrop.classList.remove('open');
      backdrop.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    if (trigger) trigger.addEventListener('click', open);
    if (closeBtn) closeBtn.addEventListener('click', close);
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) close();
    });
    input.addEventListener('input', renderList);
    input.addEventListener('keydown', (e) => {
      if (!filtered.length) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActive((activeIdx + 1) % filtered.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActive((activeIdx - 1 + filtered.length) % filtered.length);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        execute(activeIdx);
      }
    });

    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (backdrop.classList.contains('open')) close();
        else open();
      } else if (e.key === 'Escape' && backdrop.classList.contains('open')) {
        close();
      }
    });
  }

  // Tactile sending state for the real Formcarry POST form
  function initContactForm() {
    const form = document.querySelector('#contact form');
    if (!form) return;
    form.addEventListener('submit', () => {
      const btn = form.querySelector('button[type="submit"]');
      if (btn) {
        btn.disabled = true;
        btn.style.opacity = '0.82';
        const span = btn.querySelector('.btn-text') || btn.querySelector('span');
        if (span) span.textContent = 'Sending...';
        showToastGlobal('Sending your message...');
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initSignalCanvas();
    initTyping();
    initCounters();
    initScrollUI();
    initMobileMenu();
    initReveals();
    init3DTilt();
    initParallax();
    initInteractiveButtons();
    initFilters();
    initModal();
    const copyFn = initCopy();
    initCommandPalette(copyFn);
    initContactForm();
  });
})();