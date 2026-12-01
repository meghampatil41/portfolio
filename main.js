/* =============================================
   MEGHA PATIL — PORTFOLIO JAVASCRIPT
   ============================================= */

/* ---- 1. Typewriter Effect ---- */
(function initTypewriter() {
  const phrases = [
    'Computer Science Engineering Student',
    'Aspiring Software Developer',
    'Problem Solver',
    'AI Tools Enthusiast',
    'Hackathon Participant'
  ];

  const el = document.getElementById('typewriter');
  if (!el) return;

  let phraseIndex = 0;
  let charIndex   = 0;
  let isDeleting  = false;
  let isPaused    = false;

  const TYPING_SPEED  = 65;
  const DELETING_SPEED = 35;
  const PAUSE_AFTER   = 1800;
  const PAUSE_BEFORE  = 400;

  function tick() {
    const current = phrases[phraseIndex];

    if (isPaused) {
      isPaused = false;
      setTimeout(tick, PAUSE_BEFORE);
      return;
    }

    if (!isDeleting) {
      // Type forward
      charIndex++;
      el.textContent = current.slice(0, charIndex);

      if (charIndex === current.length) {
        // Finished typing — pause before deleting
        setTimeout(() => {
          isDeleting = true;
          tick();
        }, PAUSE_AFTER);
        return;
      }
      setTimeout(tick, TYPING_SPEED);

    } else {
      // Delete backward
      charIndex--;
      el.textContent = current.slice(0, charIndex);

      if (charIndex === 0) {
        // Move to next phrase
        isDeleting  = false;
        isPaused    = true;
        phraseIndex = (phraseIndex + 1) % phrases.length;
      }
      setTimeout(tick, isDeleting ? DELETING_SPEED : PAUSE_BEFORE);
    }
  }

  // Small delay so page has painted before starting
  setTimeout(tick, 600);
})();


/* ---- 2. Navbar: scroll behaviour & active section ---- */
(function initNavbar() {
  const navbar   = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  function onScroll() {
    // Add "scrolled" class after 20px
    navbar.classList.toggle('scrolled', window.scrollY > 20);

    // Highlight active nav link
    let currentId = '';
    sections.forEach(section => {
      const offset = section.offsetTop - 100;
      if (window.scrollY >= offset) {
        currentId = section.id;
      }
    });

    navLinks.forEach(link => {
      const href = link.getAttribute('href').replace('#', '');
      link.classList.toggle('active', href === currentId);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // Run once on load
})();


/* ---- 3. Mobile Drawer ---- */
(function initDrawer() {
  const hamburger     = document.getElementById('hamburger');
  const drawer        = document.getElementById('drawer');
  const overlay       = document.getElementById('drawer-overlay');
  const closeBtn      = document.getElementById('drawer-close');
  const drawerLinks   = document.querySelectorAll('.drawer-link, .drawer-hire');

  function openDrawer() {
    drawer.classList.add('open');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    drawer.classList.remove('open');
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (hamburger) hamburger.addEventListener('click', openDrawer);
  if (closeBtn)  closeBtn.addEventListener('click', closeDrawer);
  if (overlay)   overlay.addEventListener('click', closeDrawer);

  drawerLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });
})();


/* ---- 4. Scroll Reveal (Intersection Observer) ---- */
(function initReveal() {
  const revealEls = document.querySelectorAll('.reveal');
  if (!revealEls.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // Stagger children within the same parent slightly
          const delay = entry.target.dataset.delay || 0;
          entry.target.style.transitionDelay = delay + 'ms';
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  // Add staggered delays to sibling groups
  const groups = {};
  revealEls.forEach(el => {
    const parentKey = el.parentElement ? el.parentElement.className : 'root';
    groups[parentKey] = groups[parentKey] || [];
    groups[parentKey].push(el);
  });

  Object.values(groups).forEach(group => {
    group.forEach((el, idx) => {
      el.dataset.delay = idx * 80;
    });
  });

  revealEls.forEach(el => observer.observe(el));
})();


/* ---- 5. Smooth scroll for all anchor links ---- */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href').replace('#', '');
      if (!targetId) return;
      const target = document.getElementById(targetId);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
})();


/* ---- 6. Active nav on page load based on hash ---- */
(function initHashNav() {
  const hash = window.location.hash;
  if (hash) {
    const target = document.querySelector(hash);
    if (target) {
      setTimeout(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  }
})();


/* ---- 7. Skill card micro-interaction (tilt on hover) ---- */
(function initSkillTilt() {
  const cards = document.querySelectorAll('.skill-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', function (e) {
      const rect   = card.getBoundingClientRect();
      const x      = e.clientX - rect.left - rect.width  / 2;
      const y      = e.clientY - rect.top  - rect.height / 2;
      const tiltX  = (y / rect.height) * 10;
      const tiltY  = -(x / rect.width)  * 10;
      card.style.transform = `translateY(-2px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
    });

    card.addEventListener('mouseleave', function () {
      card.style.transform = '';
    });
  });
})();


/* ---- 8. Project card: subtle glow follows cursor ---- */
(function initProjectGlow() {
  const cards = document.querySelectorAll('.project-card:not(.project-card--placeholder)');

  cards.forEach(card => {
    card.addEventListener('mousemove', function (e) {
      const rect = card.getBoundingClientRect();
      const x    = e.clientX - rect.left;
      const y    = e.clientY - rect.top;
      card.style.background =
        `radial-gradient(400px circle at ${x}px ${y}px, rgba(124,58,237,0.08), var(--bg-card) 60%)`;
    });

    card.addEventListener('mouseleave', function () {
      card.style.background = '';
    });
  });
})();


/* ---- 9. Update footer year dynamically ---- */
(function updateYear() {
  const yearSpans = document.querySelectorAll('.footer-copy');
  const year = new Date().getFullYear();
  yearSpans.forEach(span => {
    span.textContent = span.textContent.replace(/\d{4}/, year);
  });
})();


/* =============================================
   10. PARTICLES BACKGROUND (vanilla Canvas)
   - Blue / cyan particles with connecting lines
   - Mouse-proximity repel
   - Respects prefers-reduced-motion
   - Cleans up on visibility change / page unload
   ============================================= */
(function initParticles() {

  /* ---------- Config ---------- */
  const CFG = {
    // Particle counts per screen-size bucket
    countDesktop:  90,
    countTablet:   55,
    countMobile:   30,

    minRadius:  1.5,
    maxRadius:  3.5,
    minSpeed:   0.18,
    maxSpeed:   0.55,

    connectDistance: 130,   // px — max distance to draw a line
    mouseRepelRadius: 110,  // px — radius of mouse push

    // Blue-to-cyan palette matching the portfolio accent colours
    colours: [
      'rgba(96,  165, 250, ',   // blue-400
      'rgba(6,   182, 212, ',   // cyan-500
      'rgba(124,  58, 237, ',   // violet (accent)
      'rgba(167, 139, 250, ',   // violet-400
      'rgba(34,  211, 238, ',   // cyan-400
    ],

    lineColour: 'rgba(96, 165, 250, ',  // blue tint for lines
  };

  /* ---------- Abort if reduced-motion ---------- */
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  /* ---------- Canvas setup ---------- */
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H, particles, rafId;
  let mouse = { x: -9999, y: -9999 };

  /* ---------- Helpers ---------- */
  function rand(min, max) { return Math.random() * (max - min) + min; }
  function randInt(min, max) { return Math.floor(rand(min, max + 1)); }
  function pickColour() { return CFG.colours[randInt(0, CFG.colours.length - 1)]; }

  function particleCount() {
    if (W > 1024) return CFG.countDesktop;
    if (W > 600)  return CFG.countTablet;
    return CFG.countMobile;
  }

  /* ---------- Particle class ---------- */
  function Particle() {
    this.reset();
  }
  Particle.prototype.reset = function () {
    this.x    = rand(0, W);
    this.y    = rand(0, H);
    this.r    = rand(CFG.minRadius, CFG.maxRadius);
    this.vx   = rand(-CFG.maxSpeed, CFG.maxSpeed);
    this.vy   = rand(-CFG.maxSpeed, CFG.maxSpeed);
    // Ensure minimum speed
    if (Math.abs(this.vx) < CFG.minSpeed) this.vx = CFG.minSpeed * Math.sign(this.vx) || CFG.minSpeed;
    if (Math.abs(this.vy) < CFG.minSpeed) this.vy = CFG.minSpeed * Math.sign(this.vy) || CFG.minSpeed;
    this.colour  = pickColour();
    this.opacity = rand(0.4, 0.85);
  };
  Particle.prototype.update = function () {
    // Mouse repel
    const dx   = this.x - mouse.x;
    const dy   = this.y - mouse.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < CFG.mouseRepelRadius && dist > 0) {
      const force = (CFG.mouseRepelRadius - dist) / CFG.mouseRepelRadius;
      this.x += (dx / dist) * force * 2.5;
      this.y += (dy / dist) * force * 2.5;
    }

    this.x += this.vx;
    this.y += this.vy;

    // Wrap at edges
    if (this.x < -this.r)  this.x = W + this.r;
    if (this.x > W + this.r) this.x = -this.r;
    if (this.y < -this.r)  this.y = H + this.r;
    if (this.y > H + this.r) this.y = -this.r;
  };
  Particle.prototype.draw = function () {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = this.colour + this.opacity + ')';
    ctx.fill();
  };

  /* ---------- Build particle list ---------- */
  function buildParticles() {
    const n = particleCount();
    particles = Array.from({ length: n }, () => new Particle());
  }

  /* ---------- Resize ---------- */
  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
    buildParticles();   // rebuild so density stays correct
  }

  /* ---------- Draw connecting lines ---------- */
  function drawLines() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const a = particles[i], b = particles[j];
        const dx   = a.x - b.x;
        const dy   = a.y - b.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < CFG.connectDistance) {
          const alpha = (1 - dist / CFG.connectDistance) * 0.35;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = CFG.lineColour + alpha + ')';
          ctx.lineWidth   = 0.8;
          ctx.stroke();
        }
      }
    }
  }

  /* ---------- Animation loop ---------- */
  function loop() {
    ctx.clearRect(0, 0, W, H);
    drawLines();
    for (const p of particles) {
      p.update();
      p.draw();
    }
    rafId = requestAnimationFrame(loop);
  }

  /* ---------- Mouse tracking (passive, no layout impact) ---------- */
  function onMouseMove(e) {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  }
  function onMouseLeave() {
    mouse.x = -9999;
    mouse.y = -9999;
  }

  /* ---------- Touch tracking ---------- */
  function onTouchMove(e) {
    if (e.touches.length > 0) {
      mouse.x = e.touches[0].clientX;
      mouse.y = e.touches[0].clientY;
    }
  }

  /* ---------- Cleanup ---------- */
  function destroy() {
    cancelAnimationFrame(rafId);
    window.removeEventListener('resize',       resize);
    window.removeEventListener('mousemove',    onMouseMove);
    window.removeEventListener('mouseleave',   onMouseLeave);
    window.removeEventListener('touchmove',    onTouchMove);
    document.removeEventListener('visibilitychange', onVisibility);
  }

  /* ---------- Pause when tab is hidden (saves CPU) ---------- */
  function onVisibility() {
    if (document.hidden) {
      cancelAnimationFrame(rafId);
    } else {
      loop();
    }
  }

  /* ---------- Boot ---------- */
  resize();
  loop();

  window.addEventListener('resize',     resize,      { passive: true });
  window.addEventListener('mousemove',  onMouseMove, { passive: true });
  window.addEventListener('mouseleave', onMouseLeave);
  window.addEventListener('touchmove',  onTouchMove, { passive: true });
  document.addEventListener('visibilitychange', onVisibility);
  window.addEventListener('beforeunload', destroy);

})();
