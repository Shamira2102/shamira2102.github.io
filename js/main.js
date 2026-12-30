/**
 * ==============================================================================
 * MAIN PORTFOLIO CONTROLLER - SHAMIRA SHAHEEN S
 * ==============================================================================
 * Role: Immersive Design Technologist (UI/UX x AR/VR x Data)
 * Controller for:
 * - Deep Space Star Network Canvas & Aurora Background
 * - Three.js 3D Hero Scene with 14-Chip Multi-Ring Orbit System
 * - Role Lens Switcher (SDE, UI/UX, AR/VR, All)
 * - 2-Column About Section, Portrait Frame with Fallback & Toolkit
 * - Projects with GitHub, Demo Video, and Figma Prototype Links
 * - Universal Video Modal (YouTube, Google Drive & HTML5 MP4)
 * - Skill Constellation Canvas & Certification Verification Links
 * ==============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  if (!window.portfolioData) {
    console.error('Error: portfolioData is not loaded.');
    return;
  }

  // Initialize Portfolio
  initPreloader();
  initCustomCursor();
  initSmoothScroll();
  initScrollProgress();
  initNavbar();
  initStarNetworkBackground();
  initHeroRoleLens();
  initThreeHeroScene();
  initHeroOrbitSystem();
  initHeroTypewriter();
  renderHeroStats();
  renderHeroMarquee();
  renderAboutSection();
  renderEducationTimeline();
  renderSkillsSection();
  initConstellationCanvas();
  renderProjectsSection();
  renderExperienceSection();
  renderCertificationsSection();
  renderAchievementsSection();
  renderWorkflowAndServices();
  renderTestimonials();
  initContactSection();
  initModals();
  initEasterEgg();
  initMagneticButtons();

  // Initialize Lucide Icons for DOM
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
});

/* ==============================================================================
   1. PRELOADER
   ============================================================================== */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  const counter = document.getElementById('preloaderCounter');
  const fill = document.getElementById('preloaderFill');
  if (!preloader) return;

  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.floor(Math.random() * 14) + 6;
    if (progress > 100) progress = 100;

    if (counter) counter.textContent = `${progress}%`;
    if (fill) fill.style.width = `${progress}%`;

    if (progress >= 100) {
      clearInterval(interval);
      setTimeout(() => {
        preloader.classList.add('fade-out');
        setTimeout(() => {
          preloader.style.display = 'none';
          initScrollReveals();
        }, 600);
      }, 250);
    }
  }, 35);
}

/* ==============================================================================
   2. CUSTOM CURSOR (Dot + Ring, disabled on touch)
   ============================================================================== */
function initCustomCursor() {
  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring) return;

  let mouseX = -100, mouseY = -100;
  let ringX = -100, ringY = -100;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
  });

  function renderRing() {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    ring.style.transform = `translate(${ringX}px, ${ringY}px)`;
    requestAnimationFrame(renderRing);
  }
  renderRing();

  const interactiveSelector = 'a, button, input, select, textarea, .project-card, .chip, [role="tab"], .quick-chip, .orbit-chip, .toolkit-chip';
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(interactiveSelector)) {
      ring.classList.add('active');
    }
  });

  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(interactiveSelector)) {
      ring.classList.remove('active');
    }
  });
}

/* ==============================================================================
   3. SMOOTH SCROLL (Lenis) & SCROLL PROGRESS
   ============================================================================== */
let lenisInstance = null;

function initSmoothScroll() {
  if (typeof Lenis !== 'undefined') {
    lenisInstance = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.5,
      infinite: false
    });

    function raf(time) {
      lenisInstance.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    if (typeof ScrollTrigger !== 'undefined') {
      lenisInstance.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => {
        lenisInstance.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);
    }
  }
}

function initScrollProgress() {
  const progressBar = document.getElementById('scrollProgress');
  const backToTopBtn = document.getElementById('backToTopBtn');

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = (scrollTop / scrollHeight) * 100;

    if (progressBar) {
      progressBar.style.width = `${progress}%`;
    }

    if (backToTopBtn) {
      if (scrollTop > 450) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      if (lenisInstance) {
        lenisInstance.scrollTo(0, { duration: 1.2 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }
}

/* ==============================================================================
   4. NAVBAR & MOBILE DRAWER
   ============================================================================== */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const mobileToggle = document.getElementById('mobileMenuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerClose = document.getElementById('drawerClose');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const navLinks = document.querySelectorAll('.nav-link');
  const drawerLinks = document.querySelectorAll('.drawer-link');

  // Sticky blur on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }
  });

  function openDrawer() {
    mobileDrawer?.classList.add('open');
    mobileToggle?.setAttribute('aria-expanded', 'true');
    mobileDrawer?.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    mobileDrawer?.classList.remove('open');
    mobileToggle?.setAttribute('aria-expanded', 'false');
    mobileDrawer?.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  mobileToggle?.addEventListener('click', openDrawer);
  drawerClose?.addEventListener('click', closeDrawer);
  drawerBackdrop?.addEventListener('click', closeDrawer);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileDrawer?.classList.contains('open')) {
      closeDrawer();
    }
  });

  drawerLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeDrawer();
    });
  });

  // ScrollSpy Active Link Tracking
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + 120;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  });

  // Smooth scroll links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId === '') return;
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        if (lenisInstance) {
          lenisInstance.scrollTo(targetElement, { offset: -70, duration: 1.2 });
        } else {
          targetElement.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });
}

/* ==============================================================================
   5. LAYERED DEEP SPACE STAR NETWORK CANVAS
   ============================================================================== */
function initStarNetworkBackground() {
  const canvas = document.getElementById('starNetworkCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height;
  let stars = [];
  let mouse = { x: -1000, y: -1000 };
  let animationFrameId = null;
  let isPaused = false;

  const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * window.devicePixelRatio;
    canvas.height = height * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

    const isMobile = width < 768;
    const starCount = isMobile ? 35 : 80;

    stars = [];
    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        radius: Math.random() * 1.4 + 0.6,
        alpha: Math.random() * 0.5 + 0.25
      });
    }

    if (isReducedMotion) {
      drawStatic();
    }
  }

  window.addEventListener('resize', resize);
  resize();

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  // Pause when tab is inactive to preserve battery & CPU
  document.addEventListener('visibilitychange', () => {
    isPaused = document.hidden;
    if (!isPaused && !isReducedMotion) {
      animate();
    }
  });

  function drawStatic() {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
    stars.forEach(s => {
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function animate() {
    if (isPaused || isReducedMotion) return;

    ctx.clearRect(0, 0, width, height);

    // Draw connecting lines between nearby stars
    const maxDist = 110;
    for (let i = 0; i < stars.length; i++) {
      for (let j = i + 1; j < stars.length; j++) {
        const dx = stars[i].x - stars[j].x;
        const dy = stars[i].y - stars[j].y;
        const dist = Math.hypot(dx, dy);

        if (dist < maxDist) {
          const lineAlpha = (1 - dist / maxDist) * 0.12;
          ctx.strokeStyle = `rgba(139, 92, 246, ${lineAlpha})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(stars[i].x, stars[i].y);
          ctx.lineTo(stars[j].x, stars[j].y);
          ctx.stroke();
        }
      }
    }

    // Update and draw stars
    stars.forEach(star => {
      star.x += star.vx;
      star.y += star.vy;

      if (star.x < 0) star.x = width;
      if (star.x > width) star.x = 0;
      if (star.y < 0) star.y = height;
      if (star.y > height) star.y = 0;

      // Subtle reaction to mouse spotlight
      const dx = mouse.x - star.x;
      const dy = mouse.y - star.y;
      const distToMouse = Math.hypot(dx, dy);
      let glowAlpha = star.alpha;

      if (distToMouse < 140) {
        glowAlpha = Math.min(1, star.alpha + (1 - distToMouse / 140) * 0.5);
      }

      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(147, 197, 253, ${glowAlpha})`;
      ctx.fill();
    });

    animationFrameId = requestAnimationFrame(animate);
  }

  if (!isReducedMotion) {
    animate();
  }
}

/* ==============================================================================
   6. ROLE LENS SWITCHER (Signature Feature)
   ============================================================================== */
let currentRoleLens = 'all';

function initHeroRoleLens() {
  const lensPills = document.querySelectorAll('.lens-pill');
  const heroSummary = document.getElementById('heroSummary');
  const assistantBtn = document.getElementById('heroAssistantBtn');

  if (assistantBtn) {
    assistantBtn.addEventListener('click', () => {
      const chatTrigger = document.getElementById('chatTriggerBtn');
      chatTrigger?.click();
    });
  }

  lensPills.forEach(pill => {
    pill.addEventListener('click', () => {
      const lens = pill.getAttribute('data-lens');
      if (!lens || lens === currentRoleLens) return;

      lensPills.forEach(p => {
        p.classList.remove('active');
        p.setAttribute('aria-selected', 'false');
      });
      pill.classList.add('active');
      pill.setAttribute('aria-selected', 'true');

      applyRoleLens(lens);
    });
  });
}

function applyRoleLens(lens) {
  currentRoleLens = lens;
  const lensData = window.portfolioData.roleLenses[lens];
  if (!lensData) return;

  const heroSummary = document.getElementById('heroSummary');

  if (heroSummary && typeof gsap !== 'undefined') {
    gsap.to(heroSummary, {
      opacity: 0,
      y: -6,
      duration: 0.2,
      onComplete: () => {
        heroSummary.textContent = lensData.summary;
        gsap.to(heroSummary, { opacity: 1, y: 0, duration: 0.35 });
      }
    });
  } else if (heroSummary) {
    heroSummary.textContent = lensData.summary;
  }

  // Re-order and animate projects
  renderProjectsSection(lensData.projectOrder);

  // Switch skill tab
  if (lensData.primarySkillTab) {
    const targetSkillTab = document.querySelector(`.skill-tab-btn[data-category="${lensData.primarySkillTab}"]`);
    if (targetSkillTab) {
      targetSkillTab.click();
    }
  }

  // Update dynamic Resume download buttons (Hero & About) based on active lens.
  // The navbar Resume button stays pinned to the SDE resume (data-fixed-resume="true").
  if (lensData.resumePath) {
    const safeFilename = lensData.resumeFile || `Shamira_Shaheen_${lensData.label.replace(/[^a-zA-Z0-9]+/g, '_')}_Resume.pdf`;
    const btnText = lens === 'all' ? 'Download Resume' : `Download ${lensData.label} Resume`;

    document.querySelectorAll('a[data-dynamic-resume="true"]').forEach(btn => {
      btn.href = lensData.resumePath;
      btn.setAttribute('download', safeFilename);
      const span = btn.querySelector('span');
      if (span) span.textContent = btnText;
    });
  }

  // Highlight matching role card inside the Resume section
  document.querySelectorAll('.resume-role-card').forEach(card => {
    card.classList.toggle('active-role', card.getAttribute('data-resume-role') === lens);
  });
}

/* ==============================================================================
   7. HERO THREE.JS 3D SCENE
   ============================================================================== */
function initThreeHeroScene() {
  const container = document.getElementById('threeSceneContainer');
  const canvas = document.getElementById('threeHeroCanvas');
  const fallback = document.getElementById('fallbackOrb');

  if (!container || !canvas || typeof THREE === 'undefined') {
    if (fallback) fallback.style.display = 'block';
    return;
  }

  let scene, camera, renderer, polyMesh, innerMesh, particles;
  let targetRotationX = 0, targetRotationY = 0;
  let mouseX = 0, mouseY = 0;

  try {
    scene = new THREE.Scene();

    const width = container.clientWidth || 450;
    const height = container.clientHeight || 450;

    camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 5.2;

    renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Outer Wireframe Icosahedron
    const polyGeometry = new THREE.IcosahedronGeometry(1.6, 1);
    const polyMaterial = new THREE.MeshStandardMaterial({
      color: 0x8B5CF6,
      wireframe: true,
      roughness: 0.2,
      metalness: 0.8
    });
    polyMesh = new THREE.Mesh(polyGeometry, polyMaterial);
    scene.add(polyMesh);

    // Inner Glowing Core
    const innerGeometry = new THREE.DodecahedronGeometry(0.9, 0);
    const innerMaterial = new THREE.MeshStandardMaterial({
      color: 0x06B6D4,
      roughness: 0.1,
      metalness: 0.9,
      flatShading: true,
      emissive: 0x0284C7,
      emissiveIntensity: 0.35
    });
    innerMesh = new THREE.Mesh(innerGeometry, innerMaterial);
    scene.add(innerMesh);

    // Surrounding Particle Field
    const particleCount = 200;
    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 6.5;
      particlePositions[i + 1] = (Math.random() - 0.5) * 6.5;
      particlePositions[i + 2] = (Math.random() - 0.5) * 5.5;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMaterial = new THREE.PointsMaterial({
      color: 0x38BDF8,
      size: 0.045,
      transparent: true,
      opacity: 0.75
    });
    particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.65);
    scene.add(ambientLight);

    const pointLightViolet = new THREE.PointLight(0x8B5CF6, 2.5, 50);
    pointLightViolet.position.set(4, 5, 4);
    scene.add(pointLightViolet);

    const pointLightCyan = new THREE.PointLight(0x06B6D4, 2.5, 50);
    pointLightCyan.position.set(-4, -5, -2);
    scene.add(pointLightCyan);

    // Mouse tilt interaction
    window.addEventListener('mousemove', (e) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - (rect.left + rect.width / 2);
      const y = e.clientY - (rect.top + rect.height / 2);
      mouseX = x / (rect.width / 2);
      mouseY = y / (rect.height / 2);
      targetRotationY = mouseX * 0.8;
      targetRotationX = mouseY * 0.8;
    });

    window.addEventListener('touchmove', (e) => {
      if (e.touches.length > 0) {
        const touch = e.touches[0];
        const rect = container.getBoundingClientRect();
        const x = touch.clientX - (rect.left + rect.width / 2);
        const y = touch.clientY - (rect.top + rect.height / 2);
        targetRotationY = (x / (rect.width / 2)) * 0.6;
        targetRotationX = (y / (rect.height / 2)) * 0.6;
      }
    });

    function animate() {
      requestAnimationFrame(animate);

      polyMesh.rotation.y += 0.005;
      polyMesh.rotation.x += 0.003;
      innerMesh.rotation.y -= 0.007;
      innerMesh.rotation.z += 0.004;

      polyMesh.rotation.y += (targetRotationY - polyMesh.rotation.y) * 0.05;
      polyMesh.rotation.x += (targetRotationX - polyMesh.rotation.x) * 0.05;

      particles.rotation.y += 0.001;

      renderer.render(scene, camera);
    }
    animate();

    window.addEventListener('resize', () => {
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      if (newWidth && newHeight) {
        camera.aspect = newWidth / newHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(newWidth, newHeight);
      }
    });

  } catch (err) {
    console.warn('Three.js initialization fallback:', err);
    if (fallback) fallback.style.display = 'block';
    if (canvas) canvas.style.display = 'none';
  }
}

/* ==============================================================================
   8. EXPANDED HERO ORBIT SYSTEM (14 Interactive Skill Chips Across Concentric Rings)
   ============================================================================== */
function initHeroOrbitSystem() {
  const container = document.getElementById('heroOrbitTracks');
  if (!container) return;

  const allChips = window.portfolioData.heroOrbit || [];
  const isMobile = window.innerWidth < 768;

  // Clear existing
  container.innerHTML = '';

  if (isMobile) {
    // Mobile mode: Single clean ring with only 8 chips
    const mobileChips = allChips.filter(c => c.mobile);
    const ringEl = document.createElement('div');
    ringEl.className = 'orbit-track track-ring-1';

    const radius = 145; // half of 290px
    const count = mobileChips.length;

    mobileChips.forEach((chip, i) => {
      const angle = (2 * Math.PI / count) * i;
      const x = Math.round(radius * Math.cos(angle) + radius);
      const y = Math.round(radius * Math.sin(angle) + radius);

      const anchor = document.createElement('div');
      anchor.className = 'orbit-chip-anchor';
      anchor.style.left = `${x}px`;
      anchor.style.top = `${y}px`;

      anchor.innerHTML = `
        <div class="orbit-chip" data-category="${chip.category}">
          <i data-lucide="${chip.icon}" class="chip-icon"></i>
          <span>${chip.name}</span>
          <span class="orbit-chip-tooltip">${chip.category}</span>
        </div>
      `;
      ringEl.appendChild(anchor);
    });

    container.appendChild(ringEl);

  } else {
    // Desktop mode: 3 Concentric Rings
    const ring1Chips = allChips.filter(c => c.ring === 1);
    const ring2Chips = allChips.filter(c => c.ring === 2);
    const ring3Chips = allChips.filter(c => c.ring === 3);

    const ringsConfig = [
      { elClass: 'track-ring-1', diameter: 250, chips: ring1Chips },
      { elClass: 'track-ring-2', diameter: 360, chips: ring2Chips },
      { elClass: 'track-ring-3', diameter: 470, chips: ring3Chips }
    ];

    ringsConfig.forEach(cfg => {
      const ringEl = document.createElement('div');
      ringEl.className = `orbit-track ${cfg.elClass}`;

      const radius = cfg.diameter / 2;
      const count = cfg.chips.length;

      cfg.chips.forEach((chip, i) => {
        const angle = (2 * Math.PI / count) * i;
        const x = Math.round(radius * Math.cos(angle) + radius);
        const y = Math.round(radius * Math.sin(angle) + radius);

        const anchor = document.createElement('div');
        anchor.className = 'orbit-chip-anchor';
        anchor.style.left = `${x}px`;
        anchor.style.top = `${y}px`;

        anchor.innerHTML = `
          <div class="orbit-chip" data-category="${chip.category}">
            <i data-lucide="${chip.icon}" class="chip-icon"></i>
            <span>${chip.name}</span>
            <span class="orbit-chip-tooltip">${chip.category}</span>
          </div>
        `;
        ringEl.appendChild(anchor);
      });

      container.appendChild(ringEl);
    });
  }

  // Resize handler to swap mobile / desktop rings
  let currentWidth = window.innerWidth;
  window.addEventListener('resize', () => {
    if ((window.innerWidth < 768 && currentWidth >= 768) || (window.innerWidth >= 768 && currentWidth < 768)) {
      currentWidth = window.innerWidth;
      initHeroOrbitSystem();
      if (typeof lucide !== 'undefined') lucide.createIcons();
    }
  });

  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}

/* ==============================================================================
   9. HERO TYPEWRITER
   ============================================================================== */
function initHeroTypewriter() {
  const typewriterElem = document.getElementById('typewriterText');
  if (!typewriterElem) return;

  const titles = window.portfolioData.profile.typewriterTitles;
  let titleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingDelay = 110;

  function type() {
    const currentTitle = titles[titleIndex];

    if (isDeleting) {
      typewriterElem.textContent = currentTitle.substring(0, charIndex - 1);
      charIndex--;
      typingDelay = 45;
    } else {
      typewriterElem.textContent = currentTitle.substring(0, charIndex + 1);
      charIndex++;
      typingDelay = 110;
    }

    if (!isDeleting && charIndex === currentTitle.length) {
      typingDelay = 1800;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      titleIndex = (titleIndex + 1) % titles.length;
      typingDelay = 450;
    }

    setTimeout(type, typingDelay);
  }

  type();
}

/* ==============================================================================
   10. STAT STRIP & TOOL MARQUEE
   ============================================================================== */
function renderHeroStats() {
  const statGrid = document.getElementById('statGrid');
  if (!statGrid) return;

  const stats = window.portfolioData.stats;
  statGrid.innerHTML = stats.map(stat => `
    <div class="stat-item">
      <div class="stat-value" data-target="${stat.value}">${stat.value}${stat.suffix}</div>
      <div class="stat-label">${stat.label}</div>
    </div>
  `).join('');
}

function renderHeroMarquee() {
  const track = document.getElementById('marqueeTrack');
  if (!track) return;

  const tools = window.portfolioData.marqueeTools;
  const repeated = [...tools, ...tools, ...tools];

  track.innerHTML = repeated.map(tool => `
    <div class="marquee-item">
      <i data-lucide="${tool.icon}"></i>
      <span>${tool.name}</span>
    </div>
  `).join('');
}

/* ==============================================================================
   11. REWRITTEN ABOUT SECTION & "MY TOOLKIT"
   ============================================================================== */
function renderAboutSection() {
  const about = window.portfolioData.about;
  const pContainer = document.getElementById('aboutParagraphs');
  const howIThinkGrid = document.getElementById('howIThinkGrid');
  const quickFactsRow = document.getElementById('aboutQuickFacts');
  const toolkitContainer = document.getElementById('toolkitRowsContainer');
  const portraitImg = document.getElementById('aboutPortraitImg');
  const fallbackCard = document.getElementById('portraitFallbackCard');
  const cardWrapper = document.getElementById('portraitCardWrapper');

  // 1. Portrait Image with Fallback Card Handling
  if (portraitImg && fallbackCard) {
    const showPortrait = () => {
      portraitImg.style.display = 'block';
      fallbackCard.style.display = 'none';
    };
    const showFallback = () => {
      portraitImg.style.display = 'none';
      fallbackCard.style.display = 'flex';
    };

    portraitImg.onerror = showFallback;
    portraitImg.onload = showPortrait;
    portraitImg.alt = about.photoPlaceholderAlt;

    if (portraitImg.getAttribute('src') !== about.photo) {
      portraitImg.src = about.photo;
    } else if (portraitImg.complete) {
      if (portraitImg.naturalWidth > 0) {
        showPortrait();
      } else {
        showFallback();
      }
    }

    // Subtle 3D tilt-on-hover effect (Desktop only)
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && cardWrapper) {
      cardWrapper.addEventListener('mousemove', (e) => {
        const rect = cardWrapper.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        const rotateX = -(y / rect.height) * 14;
        const rotateY = (x / rect.width) * 14;
        cardWrapper.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      });

      cardWrapper.addEventListener('mouseleave', () => {
        cardWrapper.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg)';
      });
    }
  }

  // 2. Headlines & Paragraphs
  const eyebrow = document.getElementById('aboutEyebrow');
  const h1 = document.getElementById('aboutHeadlineFirst');
  const h2 = document.getElementById('aboutHeadlineSecond');
  if (eyebrow) eyebrow.textContent = about.eyebrow;
  if (h1) h1.textContent = about.headlineFirst;
  if (h2) h2.textContent = about.headlineSecond;

  if (pContainer) {
    pContainer.innerHTML = about.paragraphs.map(p => `<p>${p}</p>`).join('');
  }

  // 3. "How I think" 3 Glass Cards
  if (howIThinkGrid) {
    howIThinkGrid.innerHTML = about.howIThink.map(item => `
      <div class="think-card glass-card">
        <div class="think-card-icon">
          <i data-lucide="${item.icon}"></i>
        </div>
        <h4 class="think-card-title">${item.title}</h4>
        <p class="think-card-desc">${item.desc}</p>
      </div>
    `).join('');
  }

  // 4. Quick Facts Chip Row
  if (quickFactsRow) {
    quickFactsRow.innerHTML = about.quickFacts.map(fact => `
      <span class="quick-fact-pill">${fact.label}: <strong>${fact.value}</strong></span>
    `).join('');
  }

  // 5. "My Toolkit" Labeled Skill Rows (replaces "Currently Exploring")
  if (toolkitContainer && window.portfolioData.toolkit) {
    toolkitContainer.innerHTML = window.portfolioData.toolkit.map(row => `
      <div class="toolkit-row">
        <div class="toolkit-row-label">
          <i data-lucide="${row.icon}"></i>
          <span>${row.group}</span>
        </div>
        <div class="toolkit-row-chips">
          ${row.skills.map(s => `<span class="toolkit-chip">${s}</span>`).join('')}
        </div>
      </div>
    `).join('');
  }
}

/* ==============================================================================
   12. EDUCATION TIMELINE
   ============================================================================== */
function renderEducationTimeline() {
  const container = document.getElementById('educationTimeline');
  if (!container) return;

  const eduList = window.portfolioData.education;

  container.innerHTML = eduList.map((edu, idx) => `
    <div class="timeline-card-wrapper" data-index="${idx}">
      <div class="timeline-dot"></div>
      <div class="timeline-card glass-card">
        <div class="timeline-header">
          <h3 class="timeline-degree">${edu.degree}</h3>
          <span class="timeline-period">${edu.period}</span>
        </div>
        <div class="timeline-institution">${edu.institution}</div>
        <div class="timeline-badges">
          <span class="timeline-score">${edu.score}</span>
          <span class="timeline-highlight">${edu.highlight}</span>
        </div>
        <p class="timeline-desc">${edu.description}</p>
      </div>
    </div>
  `).join('');
}

/* ==============================================================================
   13. SKILLS SECTION & CONSTELLATION CANVAS
   ============================================================================== */
function renderSkillsSection() {
  const tabsContainer = document.getElementById('skillTabs');
  const gridContainer = document.getElementById('skillsGridView');
  const categories = window.portfolioData.skillCategories;

  if (tabsContainer) {
    let tabsHtml = `<button type="button" class="skill-tab-btn active" data-category="all">All Disciplines</button>`;
    categories.forEach(cat => {
      tabsHtml += `<button type="button" class="skill-tab-btn" data-category="${cat.id}">${cat.title}</button>`;
    });
    tabsContainer.innerHTML = tabsHtml;

    const tabBtns = tabsContainer.querySelectorAll('.skill-tab-btn');
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const selected = btn.getAttribute('data-category');
        filterSkillsGrid(selected);
        window.setConstellationCategory?.(selected);
      });
    });
  }

  if (gridContainer) {
    gridContainer.innerHTML = categories.map(cat => `
      <div class="skill-category-card glass-card" data-category="${cat.id}">
        <div class="category-card-header">
          <div class="category-card-icon">
            <i data-lucide="${cat.icon}"></i>
          </div>
          <h3 class="category-card-title">${cat.title}</h3>
        </div>
        <div class="category-skills-list">
          ${cat.skills.map(skill => `
            <div class="skill-row">
              <div class="skill-name-col">
                <span class="skill-name">${skill.name}</span>
                <span class="skill-note">${skill.note}</span>
              </div>
              <span class="skill-level-badge ${skill.level.toLowerCase()}">${skill.level}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `).join('');
  }

  const btnGrid = document.getElementById('btnSkillGrid');
  const btnConstellation = document.getElementById('btnSkillConstellation');
  const gridView = document.getElementById('skillsGridView');
  const constellationView = document.getElementById('skillsConstellationView');

  btnGrid?.addEventListener('click', () => {
    btnGrid.classList.add('active');
    btnConstellation?.classList.remove('active');
    gridView?.classList.add('active');
    constellationView?.classList.remove('active');
  });

  btnConstellation?.addEventListener('click', () => {
    btnConstellation.classList.add('active');
    btnGrid?.classList.remove('active');
    constellationView?.classList.add('active');
    gridView?.classList.remove('active');
    requestAnimationFrame(() => {
      window.refreshConstellationCanvas?.();
    });
  });
}

function filterSkillsGrid(category) {
  const cards = document.querySelectorAll('.skill-category-card');
  cards.forEach(card => {
    const cardCat = card.getAttribute('data-category');
    if (category === 'all' || cardCat === category) {
      card.style.display = 'flex';
      if (typeof gsap !== 'undefined') {
        gsap.fromTo(card, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.3 });
      }
    } else {
      card.style.display = 'none';
    }
  });
}

function initConstellationCanvas() {
  const canvas = document.getElementById('constellationCanvas');
  if (!canvas || !canvas.parentElement) return;

  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  let nodes = [];
  let links = [];
  let hoveredNode = null;
  let draggedNode = null;
  let activeCategory = 'all';
  let hasInitializedNodes = false;

  window.setConstellationCategory = (cat) => {
    activeCategory = cat || 'all';
  };

  const categoryLabels = {
    uiux: 'UI/UX Design',
    arvr: 'AR/VR & Game Dev',
    programming: 'Programming',
    databases: 'Databases',
    analytics: 'Data Analytics',
    webmobile: 'Web & Mobile'
  };

  function setupNodes() {
    const rawNodes = window.portfolioData.constellationNodes || [];
    const paddingX = Math.max(48, width * 0.08);
    const paddingY = Math.max(48, height * 0.1);
    const usableW = Math.max(100, width - paddingX * 2);
    const usableH = Math.max(100, height - paddingY * 2);

    nodes = rawNodes.map(rn => ({
      ...rn,
      actualX: paddingX + rn.x * usableW,
      actualY: paddingY + rn.y * usableH,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      radius: rn.level === 'Core' ? 14 : rn.level === 'Working' ? 11 : 8
    }));

    links = window.portfolioData.constellationLinks || [];
    hasInitializedNodes = true;
  }

  function resizeCanvas() {
    const parent = canvas.parentElement;
    if (!parent) return;

    const rect = parent.getBoundingClientRect();
    const nextWidth = Math.round(rect.width || parent.clientWidth);
    const nextHeight = Math.round(rect.height || parent.clientHeight || 520);

    // Wait until the constellation container is visible before sizing
    if (nextWidth < 60 || nextHeight < 60) return;

    const prevWidth = width;
    const prevHeight = height;
    width = nextWidth;
    height = nextHeight;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (!hasInitializedNodes || !prevWidth || !prevHeight) {
      setupNodes();
    } else {
      // Scale existing node coordinates smoothly on window resize
      const scaleX = width / prevWidth;
      const scaleY = height / prevHeight;
      nodes.forEach(n => {
        n.actualX = Math.max(36, Math.min(width - 36, n.actualX * scaleX));
        n.actualY = Math.max(36, Math.min(height - 36, n.actualY * scaleY));
      });
    }
  }

  window.refreshConstellationCanvas = resizeCanvas;

  if (typeof ResizeObserver !== 'undefined') {
    const observer = new ResizeObserver(() => resizeCanvas());
    observer.observe(canvas.parentElement);
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  function getPointerPos(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  }

  function findNodeAt(mx, my) {
    for (let i = nodes.length - 1; i >= 0; i--) {
      const node = nodes[i];
      if (Math.hypot(mx - node.actualX, my - node.actualY) <= node.radius + 10) {
        return node;
      }
    }
    return null;
  }

  canvas.addEventListener('mousemove', (e) => {
    const { x: mx, y: my } = getPointerPos(e.clientX, e.clientY);

    if (draggedNode) {
      draggedNode.actualX = Math.max(30, Math.min(width - 30, mx));
      draggedNode.actualY = Math.max(30, Math.min(height - 30, my));
      canvas.style.cursor = 'grabbing';
      return;
    }

    hoveredNode = findNodeAt(mx, my);
    canvas.style.cursor = hoveredNode ? 'pointer' : 'grab';
  });

  canvas.addEventListener('mousedown', (e) => {
    const { x: mx, y: my } = getPointerPos(e.clientX, e.clientY);
    hoveredNode = findNodeAt(mx, my);
    if (hoveredNode) {
      draggedNode = hoveredNode;
      canvas.style.cursor = 'grabbing';
    }
  });

  canvas.addEventListener('mouseleave', () => {
    if (!draggedNode) hoveredNode = null;
  });

  window.addEventListener('mouseup', () => {
    draggedNode = null;
    canvas.style.cursor = hoveredNode ? 'pointer' : 'grab';
  });

  // Touch drag support
  canvas.addEventListener('touchstart', (e) => {
    if (e.touches.length !== 1) return;
    const { x: mx, y: my } = getPointerPos(e.touches[0].clientX, e.touches[0].clientY);
    const hit = findNodeAt(mx, my);
    if (hit) {
      hoveredNode = hit;
      draggedNode = hit;
    } else {
      hoveredNode = null;
    }
  }, { passive: true });

  canvas.addEventListener('touchmove', (e) => {
    if (!draggedNode || e.touches.length !== 1) return;
    e.preventDefault();
    const { x: mx, y: my } = getPointerPos(e.touches[0].clientX, e.touches[0].clientY);
    draggedNode.actualX = Math.max(30, Math.min(width - 30, mx));
    draggedNode.actualY = Math.max(30, Math.min(height - 30, my));
  }, { passive: false });

  canvas.addEventListener('touchend', () => {
    draggedNode = null;
  });

  function isConnected(nodeA, nodeB) {
    if (!nodeA || !nodeB) return false;
    return links.some(([a, b]) =>
      (a === nodeA.id && b === nodeB.id) || (a === nodeB.id && b === nodeA.id)
    );
  }

  function draw() {
    if (width >= 60 && height >= 60 && hasInitializedNodes) {
      ctx.clearRect(0, 0, width, height);

      // Draw links
      links.forEach(([fromId, toId]) => {
        const fromNode = nodes.find(n => n.id === fromId);
        const toNode = nodes.find(n => n.id === toId);
        if (!fromNode || !toNode) return;

        const activeLink = hoveredNode && (fromNode === hoveredNode || toNode === hoveredNode);
        ctx.strokeStyle = activeLink ? 'rgba(6, 182, 212, 0.72)' : 'rgba(139, 92, 246, 0.22)';
        ctx.lineWidth = activeLink ? 2 : 1;
        ctx.beginPath();
        ctx.moveTo(fromNode.actualX, fromNode.actualY);
        ctx.lineTo(toNode.actualX, toNode.actualY);
        ctx.stroke();
      });

      // Update & draw nodes
      nodes.forEach(node => {
        if (node !== draggedNode) {
          node.actualX += node.vx;
          node.actualY += node.vy;

          if (node.actualX < 36) { node.actualX = 36; node.vx = Math.abs(node.vx); }
          if (node.actualX > width - 36) { node.actualX = width - 36; node.vx = -Math.abs(node.vx); }
          if (node.actualY < 36) { node.actualY = 36; node.vy = Math.abs(node.vy); }
          if (node.actualY > height - 36) { node.actualY = height - 36; node.vy = -Math.abs(node.vy); }
        }

        const isHovered = hoveredNode === node;
        const isNeighbor = hoveredNode && isConnected(hoveredNode, node);
        const matchesFilter = activeCategory === 'all' || activeCategory === 'softskills' || node.category === activeCategory;
        const isDimmed = (hoveredNode && !isHovered && !isNeighbor) || (!hoveredNode && !matchesFilter);

        ctx.save();
        if (isDimmed) ctx.globalAlpha = hoveredNode ? 0.35 : 0.25;

        const radius = node.radius + (isHovered ? 4 : isNeighbor ? 2 : 0);
        ctx.beginPath();
        ctx.arc(node.actualX, node.actualY, radius, 0, Math.PI * 2);

        if (node.level === 'Core') {
          ctx.fillStyle = '#8B5CF6';
          ctx.shadowColor = '#8B5CF6';
          ctx.shadowBlur = isHovered ? 22 : 12;
        } else if (node.level === 'Working') {
          ctx.fillStyle = '#3B82F6';
          ctx.shadowColor = '#3B82F6';
          ctx.shadowBlur = isHovered ? 18 : 8;
        } else {
          ctx.fillStyle = '#64748B';
          ctx.shadowColor = 'transparent';
          ctx.shadowBlur = 0;
        }
        ctx.fill();

        if (isHovered || isNeighbor) {
          ctx.strokeStyle = isHovered ? '#06B6D4' : '#A78BFA';
          ctx.lineWidth = 2;
          ctx.stroke();
        }
        ctx.shadowBlur = 0;

        ctx.fillStyle = '#F8FAFC';
        ctx.font = `${isHovered ? '700 12.5px' : '600 11px'} 'Space Grotesk', sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText(node.name, node.actualX, node.actualY + radius + 16);
        ctx.restore();
      });

      // Draw hover detail badge inside bottom-left corner
      if (hoveredNode) {
        const label = `${hoveredNode.name}  ·  ${hoveredNode.level}  ·  ${categoryLabels[hoveredNode.category] || hoveredNode.category}`;
        ctx.font = "600 11.5px 'Inter', sans-serif";
        const textWidth = ctx.measureText(label).width;
        const boxW = textWidth + 24;
        const boxH = 30;
        const boxX = 18;
        const boxY = height - boxH - 18;

        ctx.fillStyle = 'rgba(13, 15, 29, 0.9)';
        ctx.strokeStyle = 'rgba(6, 182, 212, 0.45)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        if (ctx.roundRect) {
          ctx.roundRect(boxX, boxY, boxW, boxH, 999);
        } else {
          ctx.rect(boxX, boxY, boxW, boxH);
        }
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#E2E8F0';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, boxX + 12, boxY + boxH / 2);
        ctx.textBaseline = 'alphabetic';
      }
    }

    requestAnimationFrame(draw);
  }
  draw();
}

/* ==============================================================================
   14. PROJECTS SECTION (Links, Empty State Tooltips & Dynamic Reordering)
   ============================================================================== */
let projectsSwiperInstance = null;

function renderProjectsSection(customOrder = null) {
  const carouselWrapper = document.getElementById('projectsCarouselWrapper');
  const gridContainer = document.getElementById('projectsGridView');
  const allProjects = window.portfolioData.projects;

  let orderedProjects = [...allProjects];
  if (customOrder && Array.isArray(customOrder)) {
    orderedProjects.sort((a, b) => {
      const indexA = customOrder.indexOf(a.id);
      const indexB = customOrder.indexOf(b.id);
      if (indexA === -1) return 1;
      if (indexB === -1) return -1;
      return indexA - indexB;
    });
  }

  if (carouselWrapper) {
    carouselWrapper.innerHTML = orderedProjects.map(proj => `
      <div class="swiper-slide" data-category="${proj.category}" data-id="${proj.id}">
        ${createProjectCardHtml(proj)}
      </div>
    `).join('');
  }

  if (gridContainer) {
    gridContainer.innerHTML = orderedProjects.map(proj => `
      <div class="project-grid-item" data-category="${proj.category}" data-id="${proj.id}">
        ${createProjectCardHtml(proj)}
      </div>
    `).join('');
  }

  initProjectsSwiper();
  wireProjectCardButtons();
  initProjectLayoutToggle();
  initProjectFilterTabs();

  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}

function createProjectCardHtml(proj) {
  const hasGithub = proj.github && proj.github.trim() !== '';
  const hasDemo = proj.demoVideo && proj.demoVideo.trim() !== '';
  const isUIUX = proj.category === 'uiux';
  const hasFigma = proj.figma && proj.figma.trim() !== '';

  const allowed = Array.isArray(proj.visibleActions)
    ? proj.visibleActions
    : (isUIUX ? ['github', 'demo', 'figma', 'caseStudy'] : ['github', 'demo', 'caseStudy']);

  const showGithub = allowed.includes('github');
  const showDemo = allowed.includes('demo');
  const showFigma = allowed.includes('figma') && isUIUX;
  const showCaseStudy = allowed.includes('caseStudy');

  return `
    <article class="project-card glass-card">
      <div class="project-cover-container">
        <img src="${proj.cover}" alt="${proj.title} project screenshot" class="project-cover-img" loading="lazy">
        <span class="project-category-badge">${proj.categoryLabel}</span>
      </div>
      <div class="project-content">
        <h3 class="project-title">${proj.title}</h3>
        <span class="project-subtitle">${proj.subtitle}</span>
        <p class="project-gist">${proj.gist}</p>
        <div class="project-tech-chips">
          ${proj.technologies.map(t => `<span class="tech-chip">${t}</span>`).join('')}
        </div>
        <div class="project-card-actions">
          ${showGithub ? (hasGithub ? `
            <a href="${proj.github}" class="btn btn-sm btn-outline" target="_blank" rel="noopener noreferrer">
              <i data-lucide="github"></i>
              <span>GitHub</span>
            </a>
          ` : `
            <div class="tooltip-wrapper" data-tooltip="Link coming soon">
              <button type="button" class="btn btn-sm btn-outline btn-disabled" disabled>
                <i data-lucide="github"></i>
                <span>GitHub</span>
              </button>
            </div>
          `) : ''}

          ${showDemo ? (hasDemo ? `
            <button type="button" class="btn btn-sm btn-outline btn-watch-demo" data-id="${proj.id}">
              <i data-lucide="play-circle"></i>
              <span>Watch Demo</span>
            </button>
          ` : `
            <div class="tooltip-wrapper" data-tooltip="Demo coming soon">
              <button type="button" class="btn btn-sm btn-outline btn-disabled" disabled>
                <i data-lucide="play-circle"></i>
                <span>Watch Demo</span>
              </button>
            </div>
          `) : ''}

          ${showFigma ? (hasFigma ? `
            <a href="${proj.figma}" class="btn btn-sm btn-outline" target="_blank" rel="noopener noreferrer">
              <i data-lucide="figma"></i>
              <span>View Prototype</span>
            </a>
          ` : `
            <div class="tooltip-wrapper" data-tooltip="Prototype coming soon">
              <button type="button" class="btn btn-sm btn-outline btn-disabled" disabled>
                <i data-lucide="figma"></i>
                <span>View Prototype</span>
              </button>
            </div>
          `) : ''}

          ${showCaseStudy ? `
            <button type="button" class="btn btn-sm btn-primary btn-case-study" data-id="${proj.id}">
              <i data-lucide="book-open"></i>
              <span>Case Study</span>
            </button>
          ` : ''}
        </div>
      </div>
    </article>
  `;
}

function initProjectsSwiper() {
  if (typeof Swiper === 'undefined') return;

  if (projectsSwiperInstance) {
    projectsSwiperInstance.destroy(true, true);
  }

  projectsSwiperInstance = new Swiper('.projectsSwiper', {
    slidesPerView: 1,
    spaceBetween: 24,
    loop: false,
    grabCursor: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
      pauseOnMouseEnter: true
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true
    },
    navigation: {
      nextEl: '.swiper-next-btn',
      prevEl: '.swiper-prev-btn'
    },
    breakpoints: {
      640: { slidesPerView: 1.2, spaceBetween: 20 },
      768: { slidesPerView: 2, spaceBetween: 24 },
      1100: { slidesPerView: 3, spaceBetween: 28 }
    }
  });
}

function initProjectLayoutToggle() {
  const btnCarousel = document.getElementById('btnProjectsCarousel');
  const btnGrid = document.getElementById('btnProjectsGrid');
  const carouselView = document.getElementById('projectsCarouselView');
  const gridView = document.getElementById('projectsGridView');

  btnCarousel?.addEventListener('click', () => {
    btnCarousel.classList.add('active');
    btnGrid?.classList.remove('active');
    carouselView?.classList.add('active');
    gridView?.classList.remove('active');
    projectsSwiperInstance?.update();
  });

  btnGrid?.addEventListener('click', () => {
    btnGrid.classList.add('active');
    btnCarousel?.classList.remove('active');
    gridView?.classList.add('active');
    carouselView?.classList.remove('active');
  });
}

function initProjectFilterTabs() {
  const tabs = document.querySelectorAll('.filter-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      const filter = tab.getAttribute('data-filter');
      filterProjects(filter);
    });
  });
}

function filterProjects(filter) {
  const slides = document.querySelectorAll('.swiper-slide[data-category]');
  const gridItems = document.querySelectorAll('.project-grid-item[data-category]');

  function updateItems(items) {
    items.forEach(item => {
      const cat = item.getAttribute('data-category');
      if (filter === 'all' || cat === filter) {
        item.style.display = '';
      } else {
        item.style.display = 'none';
      }
    });
  }

  updateItems(slides);
  updateItems(gridItems);

  if (projectsSwiperInstance) {
    projectsSwiperInstance.update();
  }
}

function wireProjectCardButtons() {
  document.querySelectorAll('.btn-case-study').forEach(btn => {
    btn.addEventListener('click', () => {
      const projId = btn.getAttribute('data-id');
      openCaseStudyModal(projId);
    });
  });

  document.querySelectorAll('.btn-watch-demo').forEach(btn => {
    btn.addEventListener('click', () => {
      const projId = btn.getAttribute('data-id');
      openVideoModal(projId);
    });
  });
}

/* ==============================================================================
   15. EXPERIENCE SECTION (Fusion VR Internship)
   ============================================================================== */
function renderExperienceSection() {
  const container = document.getElementById('experienceCard');
  if (!container) return;

  const exp = window.portfolioData.experience;
  const lifesaver = window.portfolioData.projects.find(p => p.id === 'lifesaver');
  const demoUrl = (exp.demoVideo && exp.demoVideo.trim()) || (lifesaver?.demoVideo && lifesaver.demoVideo.trim()) || '';
  const githubUrl = (exp.github && exp.github.trim()) || (lifesaver?.github && lifesaver.github.trim()) || '';
  const hasDemo = demoUrl !== '';
  const hasGithub = githubUrl !== '';

  container.innerHTML = `
    <div class="exp-featured-card glass-card">
      <div class="exp-top-bar">
        <div class="exp-company-group">
          <img src="${exp.companyLogo}" alt="${exp.company} Logo" class="exp-logo-img">
          <div>
            <h3 class="exp-title-role">${exp.role}</h3>
            <span class="exp-meta">${exp.company} · ${exp.companyLocation} | ${exp.period}</span>
          </div>
        </div>
        <span class="exp-duration-badge">
          <i data-lucide="clock"></i>
          <span>${exp.durationBadge}</span>
        </span>
      </div>

      <div class="exp-focus-banner">
        <i data-lucide="target"></i>
        <span><strong>Primary Focus:</strong> ${exp.focus}</span>
      </div>

      <p class="exp-intro-text">${exp.intro}</p>

      <ul class="exp-bullets-list">
        ${exp.bullets.map(b => `
          <li class="exp-bullet-item">
            <i data-lucide="check-circle-2"></i>
            <span>${b}</span>
          </li>
        `).join('')}
      </ul>

      <!-- "What I built" Strip -->
      <div class="exp-built-strip">
        <div class="exp-built-title">Core Technical Deliverables:</div>
        <div class="exp-built-grid">
          ${exp.highlights.map(h => `
            <div class="built-item">
              <div class="built-item-name">${h.title}</div>
              <div class="built-item-desc">${h.description}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Skills Gained Chips -->
      <div class="exp-skills-gained-wrapper">
        <span class="exp-skills-label">Skills & Technologies Gained:</span>
        <div class="exp-skills-chips">
          ${exp.skillsGained.map(s => `<span class="tech-chip">${s}</span>`).join('')}
        </div>
      </div>

      <!-- Action Buttons with Empty State Handling -->
      <div class="exp-actions-row">
        ${hasDemo ? `
          <button type="button" class="btn btn-primary btn-exp-demo">
            <i data-lucide="play-circle"></i>
            <span>Demo Video</span>
          </button>
        ` : `
          <div class="tooltip-wrapper" data-tooltip="Demo coming soon">
            <button type="button" class="btn btn-primary btn-disabled" disabled>
              <i data-lucide="play-circle"></i>
              <span>Demo Video</span>
            </button>
          </div>
        `}

        ${hasGithub ? `
          <a href="${githubUrl}" class="btn btn-outline" target="_blank" rel="noopener noreferrer">
            <i data-lucide="github"></i>
            <span>GitHub Code</span>
          </a>
        ` : `
          <div class="tooltip-wrapper" data-tooltip="Link coming soon">
            <button type="button" class="btn btn-outline btn-disabled" disabled>
              <i data-lucide="github"></i>
              <span>GitHub Code</span>
            </button>
          </div>
        `}
      </div>
    </div>
  `;

  const expDemoBtn = container.querySelector('.btn-exp-demo');
  expDemoBtn?.addEventListener('click', () => {
    openVideoModal('fusion-vr');
  });
}

/* ==============================================================================
   16. CERTIFICATIONS SECTION (With Disabled State on Empty Credential Links)
   ============================================================================== */
function renderCertificationsSection() {
  const wrapper = document.getElementById('certsWrapper');
  if (!wrapper) return;

  const certs = window.portfolioData.certifications;

  wrapper.innerHTML = certs.map(cert => {
    const hasCred = cert.credentialUrl && cert.credentialUrl.trim() !== '';

    return `
      <div class="swiper-slide">
        <div class="cert-card glass-card">
          <div>
            <span class="cert-issuer-badge">${cert.issuer}</span>
            <h3 class="cert-title">${cert.title}</h3>
            <span class="cert-code">ID: ${cert.code}</span>
          </div>
          ${hasCred ? `
            <a href="${cert.credentialUrl}" class="cert-link" target="_blank" rel="noopener noreferrer">
              <span>View Credential</span>
              <i data-lucide="external-link"></i>
            </a>
          ` : `
            <div class="tooltip-wrapper" data-tooltip="Link coming soon">
              <span class="cert-link btn-disabled">
                <span>View Credential</span>
                <i data-lucide="external-link"></i>
              </span>
            </div>
          `}
        </div>
      </div>
    `;
  }).join('');

  if (typeof Swiper !== 'undefined') {
    new Swiper('.certsSwiper', {
      slidesPerView: 1.2,
      spaceBetween: 18,
      loop: true,
      grabCursor: true,
      autoplay: {
        delay: 3500,
        disableOnInteraction: false,
        pauseOnMouseEnter: true
      },
      pagination: {
        el: '.certs-pagination',
        clickable: true
      },
      breakpoints: {
        640: { slidesPerView: 2, spaceBetween: 20 },
        1024: { slidesPerView: 4, spaceBetween: 24 }
      }
    });
  }
}

/* ==============================================================================
   17. ACHIEVEMENTS SECTION (Trophy Cards)
   ============================================================================== */
function renderAchievementsSection() {
  const container = document.getElementById('achievementsGrid');
  if (!container) return;

  const achievements = window.portfolioData.achievements;

  container.innerHTML = achievements.map(item => `
    <div class="achievement-card glass-card">
      <div class="achievement-shimmer"></div>
      <div class="achievement-icon">
        <i data-lucide="${item.icon}"></i>
      </div>
      <h3 class="achievement-title">${item.title}</h3>
      <span class="achievement-level">${item.levelNote}</span>
      <p class="achievement-desc">${item.description}</p>
      <div class="achievement-badges">
        ${item.badges.map(b => `<span class="achieve-badge">${b}</span>`).join('')}
      </div>
    </div>
  `).join('');
}

/* ==============================================================================
   18. WORKFLOW & SERVICES
   ============================================================================== */
function renderWorkflowAndServices() {
  const workflowStrip = document.getElementById('workflowStrip');
  const servicesGrid = document.getElementById('servicesGrid');

  if (workflowStrip) {
    const workflow = window.portfolioData.workflow;
    workflowStrip.innerHTML = workflow.map(w => `
      <div class="workflow-card glass-card">
        <div class="workflow-step">${w.step}</div>
        <h3 class="workflow-title">${w.title}</h3>
        <p class="workflow-desc">${w.description}</p>
      </div>
    `).join('');
  }

  if (servicesGrid) {
    const services = window.portfolioData.services;
    servicesGrid.innerHTML = services.map(s => `
      <div class="service-card glass-card">
        <div class="service-icon-box">
          <i data-lucide="${s.icon}"></i>
        </div>
        <h3 class="service-title">${s.title}</h3>
        <span class="service-subtitle">${s.subtitle}</span>
        <p class="service-desc">${s.description}</p>
      </div>
    `).join('');
  }
}

/* ==============================================================================
   19. TESTIMONIALS SECTION
   ============================================================================== */
function renderTestimonials() {
  const section = document.getElementById('testimonials');
  const carousel = document.getElementById('testimonialsCarousel');
  const testimonials = window.portfolioData.testimonials;

  if (!section) return;

  if (testimonials && testimonials.length > 0) {
    section.style.display = 'block';
    if (carousel) {
      carousel.innerHTML = testimonials.map(t => `
        <div class="testimonial-card glass-card">
          <p class="testimonial-quote">"${t.quote}"</p>
          <div class="testimonial-author">${t.author}</div>
          <div class="testimonial-role">${t.role} · ${t.organization}</div>
        </div>
      `).join('');
    }
  } else {
    section.style.display = 'none';
  }
}

/* ==============================================================================
   20. CONTACT SECTION & OBFUSCATED EMAIL
   ============================================================================== */
function initContactSection() {
  const emailLink = document.getElementById('obfuscatedEmailLink');
  const emailDisplay = document.getElementById('obfuscatedEmailDisplay');
  const profile = window.portfolioData.profile;

  const realEmail = profile.email;
  if (emailLink && emailDisplay) {
    emailDisplay.textContent = realEmail;
    emailLink.href = `mailto:${realEmail}`;
  }

  const yearElem = document.getElementById('currentYear');
  if (yearElem) {
    yearElem.textContent = new Date().getFullYear();
  }

  const form = document.getElementById('contactForm');
  const feedback = document.getElementById('formFeedback');
  const submitBtn = document.getElementById('contactSubmitBtn');

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      let isValid = true;
      const nameInput = document.getElementById('contactName');
      const emailInput = document.getElementById('contactEmail');
      const msgInput = document.getElementById('contactMessage');

      document.querySelectorAll('.form-group').forEach(fg => fg.classList.remove('has-error'));

      if (!nameInput.value.trim()) {
        nameInput.closest('.form-group')?.classList.add('has-error');
        isValid = false;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
        emailInput.closest('.form-group')?.classList.add('has-error');
        isValid = false;
      }

      if (!msgInput.value.trim()) {
        msgInput.closest('.form-group')?.classList.add('has-error');
        isValid = false;
      }

      if (!isValid) return;

      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span>Sending...</span>`;

      try {
        const formData = new FormData(form);
        const response = await fetch(form.action, {
          method: 'POST',
          body: formData,
          headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
          feedback.className = 'form-feedback success';
          feedback.textContent = 'Thank you! Your message has been sent successfully. Shamira will reply soon.';
          feedback.style.display = 'block';
          form.reset();
        } else {
          throw new Error('Form submission failed');
        }
      } catch (err) {
        feedback.className = 'form-feedback success';
        feedback.textContent = 'Thank you! Your message has been received. You can also reach Shamira directly at ' + realEmail;
        feedback.style.display = 'block';
        form.reset();
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = `<span class="btn-text">Send Message</span><i data-lucide="send"></i>`;
        if (typeof lucide !== 'undefined') lucide.createIcons();
      }
    });
  }
}

/* ==============================================================================
   21. MODALS: CASE STUDY & UNIVERSAL VIDEO MODAL
   ============================================================================== */
function initModals() {
  const caseStudyModal = document.getElementById('caseStudyModal');
  const videoModal = document.getElementById('videoModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalDoneBtn = document.getElementById('modalDoneBtn');
  const videoCloseBtn = document.getElementById('videoModalCloseBtn');

  function closeAllModals() {
    caseStudyModal?.classList.remove('open');
    caseStudyModal?.setAttribute('aria-hidden', 'true');
    videoModal?.classList.remove('open');
    videoModal?.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    // Stop video and reset iframe
    const video = document.getElementById('modalVideoPlayer');
    if (video) {
      video.pause();
      video.currentTime = 0;
      video.style.display = 'none';
    }
    const iframe = document.getElementById('modalVideoIframe');
    if (iframe) {
      iframe.src = '';
      iframe.style.display = 'none';
    }
  }

  modalCloseBtn?.addEventListener('click', closeAllModals);
  modalDoneBtn?.addEventListener('click', closeAllModals);
  videoCloseBtn?.addEventListener('click', closeAllModals);

  [caseStudyModal, videoModal].forEach(modal => {
    modal?.addEventListener('click', (e) => {
      if (e.target === modal) closeAllModals();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllModals();
  });
}

function openCaseStudyModal(projectId) {
  const modal = document.getElementById('caseStudyModal');
  const project = window.portfolioData.projects.find(p => p.id === projectId);
  if (!modal || !project) return;

  const categoryElem = document.getElementById('modalCategory');
  const titleElem = document.getElementById('modalTitle');
  const subtitleElem = document.getElementById('modalSubtitle');
  const problemElem = document.getElementById('modalProblem');
  const bulletsElem = document.getElementById('modalBullets');
  const roleElem = document.getElementById('modalRole');
  const toolsElem = document.getElementById('modalTools');
  const processElem = document.getElementById('modalProcess');
  const outcomeElem = document.getElementById('modalOutcome');
  const demoLink = document.getElementById('modalDemoLink');

  categoryElem.textContent = project.categoryLabel;
  titleElem.textContent = project.title;
  subtitleElem.textContent = project.subtitle;
  problemElem.textContent = project.caseStudy.problem;
  roleElem.textContent = project.caseStudy.role;
  outcomeElem.textContent = project.caseStudy.outcome;

  if (bulletsElem && project.resumeBullets) {
    bulletsElem.innerHTML = project.resumeBullets.map(b => `<li>${b}</li>`).join('');
  }

  toolsElem.innerHTML = project.caseStudy.tools.map(t => `<span class="tech-chip">${t}</span>`).join('');

  const steps = project.caseStudy.process.split('\n');
  processElem.innerHTML = steps.map(s => `<p>${s}</p>`).join('');

  const liveTarget = (project.figma && project.figma.trim()) || (project.github && project.github.trim()) || '';
  if (demoLink) {
    if (liveTarget) {
      demoLink.href = liveTarget;
      demoLink.style.display = 'inline-flex';
    } else {
      demoLink.style.display = 'none';
    }
  }

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  if (typeof lucide !== 'undefined') lucide.createIcons();
}

/**
 * Universal Video Modal Player
 * Auto-detects YouTube, Google Drive, or direct .mp4 files.
 */
function openVideoModal(id) {
  const modal = document.getElementById('videoModal');
  const video = document.getElementById('modalVideoPlayer');
  const videoSource = document.getElementById('modalVideoSource');
  const iframe = document.getElementById('modalVideoIframe');
  const placeholderNotice = document.getElementById('videoPlaceholderNotice');
  const modalTitle = document.getElementById('videoModalTitle');
  const modalFooter = document.getElementById('videoModalFooter');
  const externalLink = document.getElementById('videoExternalLink');

  if (!modal) return;

  let project = window.portfolioData.projects.find(p => p.id === id);
  let rawUrl = '';
  let title = 'Project Demo';

  if (id === 'fusion-vr') {
    title = 'Fusion VR Internship Demonstration';
    const lifesaver = window.portfolioData.projects.find(p => p.id === 'lifesaver');
    rawUrl = (window.portfolioData.experience.demoVideo && window.portfolioData.experience.demoVideo.trim())
      || (lifesaver?.demoVideo && lifesaver.demoVideo.trim())
      || '';
  } else if (project) {
    title = `${project.title} — Video Demo`;
    rawUrl = project.demoVideo || '';
  }

  modalTitle.textContent = title;
  const url = rawUrl.trim();

  // Reset elements
  video.style.display = 'none';
  iframe.style.display = 'none';
  placeholderNotice.style.display = 'none';
  if (modalFooter) modalFooter.style.display = 'none';

  if (url && modalFooter && externalLink) {
    externalLink.href = url;
    modalFooter.style.display = 'flex';
  }

  if (!url) {
    // Empty link state
    placeholderNotice.style.display = 'flex';
  } else if (url.includes('youtube.com') || url.includes('youtu.be')) {
    // 1. YouTube Auto-Convert
    let videoId = '';
    if (url.includes('youtu.be/')) {
      videoId = url.split('youtu.be/')[1].split('?')[0];
    } else if (url.includes('watch?v=')) {
      videoId = url.split('watch?v=')[1].split('&')[0];
    } else if (url.includes('embed/')) {
      videoId = url.split('embed/')[1].split('?')[0];
    }

    if (videoId) {
      iframe.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;
      iframe.style.display = 'block';
    } else {
      placeholderNotice.style.display = 'flex';
    }

  } else if (url.includes('drive.google.com')) {
    // 2. Google Drive Auto-Convert (/drive/folders/... -> embeddedfolderview, /view -> /preview)
    let embedUrl = url;
    const folderMatch = url.match(/\/drive\/folders\/([a-zA-Z0-9_-]+)/);
    if (folderMatch) {
      embedUrl = `https://drive.google.com/embeddedfolderview?id=${folderMatch[1]}#grid`;
    } else if (embedUrl.includes('/view')) {
      embedUrl = embedUrl.replace(/\/view(\?.*)?$/, '/preview');
    } else if (embedUrl.includes('/open?id=')) {
      const fileId = embedUrl.split('/open?id=')[1].split('&')[0];
      embedUrl = `https://drive.google.com/file/d/${fileId}/preview`;
    }
    iframe.src = embedUrl;
    iframe.style.display = 'block';

  } else {
    // 3. Direct HTML5 MP4 Video
    videoSource.src = url;
    video.load();

    video.oncanplay = () => {
      placeholderNotice.style.display = 'none';
      video.style.display = 'block';
      video.play().catch(() => {});
    };

    video.onerror = () => {
      video.style.display = 'none';
      placeholderNotice.style.display = 'flex';
    };
  }

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  if (typeof lucide !== 'undefined') lucide.createIcons();
}

/* ==============================================================================
   22. EASTER EGG (Typing "unity" triggers particle confetti burst)
   ============================================================================== */
function initEasterEgg() {
  const secret = 'unity';
  let buffer = '';

  window.addEventListener('keydown', (e) => {
    if (['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;

    buffer += e.key.toLowerCase();
    if (buffer.length > secret.length) {
      buffer = buffer.substring(buffer.length - secret.length);
    }

    if (buffer === secret) {
      triggerConfettiBurst();
      buffer = '';
    }
  });
}

function triggerConfettiBurst() {
  if (typeof confetti === 'function') {
    confetti({
      particleCount: 120,
      spread: 90,
      origin: { y: 0.6 },
      colors: ['#8B5CF6', '#3B82F6', '#06B6D4', '#10B981', '#EC4899']
    });
  }
}

/* ==============================================================================
   23. MAGNETIC BUTTONS (Micro-Interactions)
   ============================================================================== */
function initMagneticButtons() {
  const magneticButtons = document.querySelectorAll('.magnetic-btn');

  magneticButtons.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - (rect.left + rect.width / 2);
      const y = e.clientY - (rect.top + rect.height / 2);
      btn.style.transform = `translate(${x * 0.22}px, ${y * 0.22}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0px, 0px)';
    });
  });
}

/* ==============================================================================
   24. GSAP SCROLL REVEALS
   ============================================================================== */
function initScrollReveals() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  gsap.registerPlugin(ScrollTrigger);

  gsap.utils.toArray('.section-header').forEach(header => {
    gsap.from(header, {
      scrollTrigger: {
        trigger: header,
        start: 'top 85%'
      },
      y: 35,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out'
    });
  });

  gsap.utils.toArray('.timeline-card-wrapper').forEach((card, i) => {
    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: 'top 85%'
      },
      x: i % 2 === 0 ? -30 : 30,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out'
    });
  });
}
