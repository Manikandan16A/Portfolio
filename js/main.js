/**
 * MANIKANDAN A - SOURAV-INSPIRED 3D PORTFOLIO (#05141d, #e20e17, #ededed)
 */

document.addEventListener('DOMContentLoaded', () => {
  initLoadingScreen();
  initThreeScene();
  initScrollProgress();
  initNavbar();
  initProjectFilters();
  init3DTilt();
  initProjectModals();
  initResumeModal();
  initContactForm();
  initBackToTop();
  initFooterYear();
  initCursorTrail();
  initScrollReveal();
  initTextReveal();
  initMagneticButtons();
  initParallax();
  initTypewriter();
  initCardGlow();
});

/* ===========================================
   LOADING SCREEN
   =========================================== */
function initLoadingScreen() {
  const loader = document.createElement('div');
  loader.className = 'loading-screen';
  loader.innerHTML = `
    <div class="loader-ring"></div>
    <div class="loading-text">Loading Portfolio</div>
  `;
  document.body.prepend(loader);

  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('hidden'), 500);
    setTimeout(() => loader.remove(), 1100);
  });
}

/* ===========================================
   CURSOR TRAIL / MAGNETIC CURSOR
   =========================================== */
function initCursorTrail() {
  if (window.matchMedia('(pointer: coarse)').matches) return;

  const dot = document.createElement('div');
  dot.className = 'cursor-dot';
  const ring = document.createElement('div');
  ring.className = 'cursor-ring';
  document.body.append(dot, ring);

  let mouseX = 0, mouseY = 0;
  let dotX = 0, dotY = 0;
  let ringX = 0, ringY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    document.body.classList.add('cursor-visible');
  });

  document.addEventListener('mouseleave', () => {
    document.body.classList.remove('cursor-visible');
  });

  // Magnetic elements
  const magneticEls = document.querySelectorAll('a, button, .project-card, .skill-card, .experience-card, .highlight-card, .contact-info-card, .contact-form-card');
  magneticEls.forEach(el => {
    el.addEventListener('mouseenter', () => {
      ring.style.width = '60px';
      ring.style.height = '60px';
      ring.style.borderColor = 'var(--accent-light)';
    });
    el.addEventListener('mouseleave', () => {
      ring.style.width = '40px';
      ring.style.height = '40px';
      ring.style.borderColor = 'var(--accent)';
    });
  });

  function animate() {
    dotX += (mouseX - dotX) * 0.3;
    dotY += (mouseY - dotY) * 0.3;
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;

    dot.style.transform = `translate(${dotX}px, ${dotY}px) translate(-50%, -50%)`;
    ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;

    requestAnimationFrame(animate);
  }
  animate();
}

/* ===========================================
   SCROLL REVEAL (IntersectionObserver)
   =========================================== */
function initScrollReveal() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  // Add reveal classes to sections
  document.querySelectorAll('section').forEach((section, i) => {
    section.classList.add('reveal');
    section.style.transitionDelay = `${i * 0.05}s`;
    observer.observe(section);
  });

  // Stagger grids
  document.querySelectorAll('.skills-grid, .projects-grid, .about-highlights, .experience-timeline').forEach(grid => {
    grid.classList.add('reveal', 'stagger');
    observer.observe(grid);
  });

  // Individual cards
  document.querySelectorAll('.project-card, .skill-card, .experience-card, .highlight-card').forEach((card, i) => {
    card.style.transitionDelay = `${(i % 8) * 0.05}s`;
  });
}

/* ===========================================
   TEXT REVEAL (Split Text Animation)
   =========================================== */
function initTextReveal() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const targets = document.querySelectorAll('.section-title, .hero-name, .hero-role, .hero-greeting, .about-text p, .highlight-card h3, .project-body h3, .contact-form-card h3');

  targets.forEach(el => {
    if (el.dataset.split) return; // Already processed
    const text = el.textContent.trim();
    if (!text) return;

    const words = text.split(' ');
    el.innerHTML = words.map((word, i) => `<span style="transition-delay: ${i * 0.03}s">${word}</span>`).join(' ');
    el.classList.add('text-reveal');
    el.dataset.split = 'true';
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('.text-reveal').forEach(el => observer.observe(el));
}

/* ===========================================
   MAGNETIC BUTTONS
   =========================================== */
function initMagneticButtons() {
  if (window.matchMedia('(pointer: coarse)').matches) return;

  const magneticBtns = document.querySelectorAll('.btn-primary, .btn-secondary, .nav-contact, .filter-pill, .c-btn, .project-links a, .project-links button, .footer-repo-btn, .back-top-btn');

  magneticBtns.forEach(btn => {
    btn.classList.add('magnetic');
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0, 0)';
    });
  });
}

/* ===========================================
   PARALLAX EFFECTS
   =========================================== */
function initParallax() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const parallaxEls = document.querySelectorAll('.hero-glow, .hero-ring-one, .hero-ring-two, .bg-code, .bg-node');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const hero = document.getElementById('home');
    if (!hero) return;
    const heroRect = hero.getBoundingClientRect();
    if (heroRect.bottom < 0) return;

    const progress = 1 - Math.max(0, heroRect.bottom / (window.innerHeight + heroRect.height));

    parallaxEls.forEach((el, i) => {
      const speed = 0.3 + i * 0.05;
      el.style.transform = `translateY(${scrollY * speed * 0.5}px)`;
    });

    // Hero content parallax
    const heroContent = hero.querySelector('.hero-content');
    const heroVisual = hero.querySelector('.hero-visual');
    if (heroContent) heroContent.style.transform = `translateY(${scrollY * 0.15}px)`;
    if (heroVisual) heroVisual.style.transform = `translateY(${-scrollY * 0.1}px)`;
  }, { passive: true });
}

/* ===========================================
   TYPEWRITER EFFECT
   =========================================== */
function initTypewriter() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const heroRole = document.querySelector('.hero-role');
  if (!heroRole) return;

  const text = heroRole.textContent;
  heroRole.textContent = '';
  heroRole.style.borderRight = '2px solid var(--accent-light)';

  let i = 0;
  function type() {
    if (i < text.length) {
      heroRole.textContent += text.charAt(i);
      i++;
      setTimeout(type, 50 + Math.random() * 50);
    } else {
      heroRole.style.borderRight = 'none';
      // Add blinking cursor
      const cursor = document.createElement('span');
      cursor.className = 'typewriter-cursor';
      heroRole.appendChild(cursor);
    }
  }

  // Start after hero loads
  setTimeout(type, 800);
}

/* ===========================================
   CARD MOUSE GLOW EFFECT
   =========================================== */
function initCardGlow() {
  if (window.matchMedia('(pointer: coarse)').matches) return;

  const cards = document.querySelectorAll('.project-card, .skill-card, .experience-card, .highlight-card, .contact-info-card, .contact-form-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty('--mx', `${x}%`);
      card.style.setProperty('--my', `${y}%`);
    });
  });
}

/* ===========================================
   THREE.JS SCENE (Enhanced with Red Theme)
   =========================================== */
function initThreeScene() {
  const canvas = document.getElementById('three-canvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 18;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Main geometric shape - Icosahedron with red accent
  const ico = new THREE.Mesh(
    new THREE.IcosahedronGeometry(3.3, 1),
    new THREE.MeshBasicMaterial({ color: 0xe20e17, wireframe: true, transparent: true, opacity: 0.2 })
  );
  ico.position.set(6, 1, -5);
  scene.add(ico);

  // Secondary rotating torus
  const torus = new THREE.Mesh(
    new THREE.TorusGeometry(2.5, 0.4, 16, 32),
    new THREE.MeshBasicMaterial({ color: 0xff3b30, wireframe: true, transparent: true, opacity: 0.15 })
  );
  torus.position.set(-5, -2, 3);
  scene.add(torus);

  // Particles/Stars with red theme
  const starCount = 800;
  const starGeo = new THREE.BufferGeometry();
  const starPos = new Float32Array(starCount * 3);
  const starColors = new Float32Array(starCount * 3);
  const starSizes = new Float32Array(starCount);
  const cRed = new THREE.Color(0xe20e17);
  const cLightRed = new THREE.Color(0xff3b30);
  const cWhite = new THREE.Color(0xededed);

  for (let i = 0; i < starCount; i++) {
    const i3 = i * 3;
    const radius = 15 + Math.random() * 25;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);

    starPos[i3] = radius * Math.sin(phi) * Math.cos(theta);
    starPos[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    starPos[i3 + 2] = radius * Math.cos(phi);

    const r = Math.random();
    let c;
    if (r < 0.3) c = cRed;
    else if (r < 0.6) c = cLightRed;
    else c = cWhite;

    starColors[i3] = c.r; starColors[i3 + 1] = c.g; starColors[i3 + 2] = c.b;
    starSizes[i] = 0.05 + Math.random() * 0.15;
  }

  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
  starGeo.setAttribute('size', new THREE.BufferAttribute(starSizes, 1));

  const starMat = new THREE.PointsMaterial({ size: 0.12, vertexColors: true, transparent: true, opacity: 0.7, sizeAttenuation: true });
  const stars = new THREE.Points(starGeo, starMat);
  scene.add(stars);

  // Floating geometric shapes
  const shapes = [];
  const shapeGeos = [
    new THREE.OctahedronGeometry(0.8, 0),
    new THREE.TetrahedronGeometry(0.7, 0),
    new THREE.BoxGeometry(0.9, 0.9, 0.9)
  ];

  for (let i = 0; i < 12; i++) {
    const geo = shapeGeos[Math.floor(Math.random() * shapeGeos.length)];
    const mat = new THREE.MeshBasicMaterial({
      color: Math.random() > 0.5 ? 0xe20e17 : 0xff3b30,
      wireframe: true,
      transparent: true,
      opacity: 0.12
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(
      (Math.random() - 0.5) * 40,
      (Math.random() - 0.5) * 30,
      (Math.random() - 0.5) * 30
    );
    mesh.userData = {
      rotSpeed: { x: (Math.random() - 0.5) * 0.01, y: (Math.random() - 0.5) * 0.01, z: (Math.random() - 0.5) * 0.01 },
      floatOffset: Math.random() * Math.PI * 2,
      floatSpeed: 0.3 + Math.random() * 0.4
    };
    shapes.push(mesh);
    scene.add(mesh);
  }

  let mouseX = 0, mouseY = 0, scrollP = 0;
  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });
  window.addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    scrollP = max > 0 ? window.scrollY / max : 0;
  });
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    // Main icosahedron
    ico.rotation.x = t * 0.14 + scrollP * Math.PI * 1.4;
    ico.rotation.y = t * 0.2 + scrollP * Math.PI;
    ico.position.x = 6 - scrollP * 12;

    // Torus
    torus.rotation.x = t * 0.2;
    torus.rotation.y = t * 0.3;
    torus.position.x = -5 + Math.sin(t * 0.5) * 2;

    // Stars
    stars.rotation.y = t * 0.02 + scrollP * 0.6;
    stars.rotation.x = scrollP * 0.3;

    // Floating shapes
    shapes.forEach((shape, i) => {
      shape.rotation.x += shape.userData.rotSpeed.x;
      shape.rotation.y += shape.userData.rotSpeed.y;
      shape.rotation.z += shape.userData.rotSpeed.z;
      shape.position.y += Math.sin(t * shape.userData.floatSpeed + shape.userData.floatOffset) * 0.008;
    });

    // Camera follow mouse
    camera.position.x += (mouseX * 1.8 - camera.position.x) * 0.03;
    camera.position.y += (-mouseY * 1.4 - camera.position.y) * 0.03;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
  }
  animate();
}

/* ===========================================
   SCROLL PROGRESS BAR
   =========================================== */
function initScrollProgress() {
  const bar = document.getElementById('scroll-progress-bar');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
  }, { passive: true });
}

/* ===========================================
   NAVBAR
   =========================================== */
function initNavbar() {
  const hamburger = document.getElementById('hamburger-toggle');
  const navLinks = document.getElementById('nav-links');
  const links = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section');
  const navbar = document.querySelector('.navbar');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
    links.forEach((l) => l.addEventListener('click', () => navLinks.classList.remove('open')));
  }

  window.addEventListener('scroll', () => {
    const pos = window.scrollY + 180;
    let current = 'home';
    sections.forEach((s) => {
      if (pos >= s.offsetTop && pos < s.offsetTop + s.offsetHeight) current = s.id;
    });
    links.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === `#${current}`));

    // Navbar scroll state
    if (window.scrollY > 50) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  }, { passive: true });
}

/* ===========================================
   PROJECT FILTERS
   =========================================== */
function initProjectFilters() {
  const pills = document.querySelectorAll('.filter-pill');
  const cards = document.querySelectorAll('.project-card');
  pills.forEach((p) => {
    p.addEventListener('click', () => {
      pills.forEach((b) => b.classList.remove('active'));
      p.classList.add('active');
      const f = p.getAttribute('data-filter');
      cards.forEach((c) => {
        const cat = c.getAttribute('data-category') || '';
        c.style.display = f === 'all' || cat.includes(f) ? 'block' : 'none';
      });
    });
  });
}

/* ===========================================
   3D TILT EFFECT
   =========================================== */
function init3DTilt() {
  if (window.matchMedia('(pointer: coarse)').matches) return;
  document.querySelectorAll('.tilt-card').forEach((card) => {
    const glare = document.createElement('div');
    glare.className = 'tilt-glare';
    card.appendChild(glare);

    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      const rx = ((y - r.height / 2) / (r.height / 2)) * -7;
      const ry = ((x - r.width / 2) / (r.width / 2)) * 7;
      card.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale3d(1.02,1.02,1.02)`;
      card.classList.add('tilt-active');
      card.style.setProperty('--glare-x', `${((x / r.width) * 100).toFixed(1)}%`);
      card.style.setProperty('--glare-y', `${((y / r.height) * 100).toFixed(1)}%`);
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)';
      card.classList.remove('tilt-active');
    });
  });
}

/* ===========================================
   PROJECT MODALS
   =========================================== */
const projectData = {
  'resume-analyzer': {
    title: 'Resume Analyzer',
    category: 'TypeScript · ATS Evaluator',
    overview: 'TypeScript application designed to parse, evaluate, and score resumes against job requirements with actionable ATS feedback.',
    tech: ['TypeScript', 'React', 'ATS Analysis'],
    github: 'https://github.com/Manikandan16A/Resume-Analyzer'
  },
  petition: {
    title: 'Petition Digitalizer',
    category: 'Full Stack · React, Express.js, PostgreSQL',
    overview: 'Digital petition management platform built with React, Express.js, and PostgreSQL featuring user authentication, petition tracking, and role-based dashboards.',
    tech: ['React', 'Express.js', 'PostgreSQL', 'Node.js', 'SDLC'],
    github: 'https://github.com/Manikandan16A/Petition-Digitalizer'
  },
  'product-search': {
    title: 'Product Listing & Search',
    category: 'Internship · PHP & MySQL (Hudsmer Business Solutions)',
    overview: 'Product listing and filtered search module using PHP and optimized MySQL database schemas for fast product discovery.',
    tech: ['PHP', 'MySQL', 'Query Optimization', 'Bootstrap'],
    github: 'https://github.com/Manikandan16A/Product-Listing-and-Searching'
  },
  billing: {
    title: 'Billing Software Application',
    category: 'Internship · Python (Shanmuga AI Technologies)',
    overview: 'Python billing software application automating invoice generation, payment tracking, and customer ledger management.',
    tech: ['Python', 'Relational DB', 'Automation', 'Testing'],
    github: 'https://github.com/Manikandan16A/Billing_Software'
  },
  'farmer-crate': {
    title: 'FarmerCrate Platform',
    category: 'Full Stack AgriTech · Node.js, PostgreSQL, Flutter',
    overview: 'Multi-role agricultural marketplace and supply chain platform connecting farmers, transporters, and consumers.',
    tech: ['Node.js', 'Express.js', 'PostgreSQL', 'Flutter/Dart'],
    github: 'https://github.com/Manikandan16A/FarmerCrate'
  },
  'sweety-tracker': {
    title: 'Sweety Blood Glucose Tracker',
    category: 'JavaScript · HealthTech',
    overview: 'Interactive health tracking web application built with JavaScript to log, monitor, and visualize daily blood glucose readings.',
    tech: ['JavaScript', 'HTML5', 'CSS3', 'HealthTech'],
    github: 'https://github.com/Manikandan16A/Sweety-blood-glucose-tracker-'
  }
};

function initProjectModals() {
  const modal = document.getElementById('project-modal');
  const content = document.getElementById('modal-content');
  const closeBtn = document.getElementById('modal-close');
  if (!modal || !content) return;

  document.querySelectorAll('.project-modal-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const data = projectData[btn.getAttribute('data-project')];
      if (!data) return;
      content.innerHTML = `
        <p style="font-size:0.82rem; color:var(--accent-light); margin-bottom:0.35rem;">${data.category}</p>
        <h3 style="font-size:1.5rem; margin-bottom:0.85rem;">${data.title}</h3>
        <p style="color:var(--muted); margin-bottom:1.25rem; line-height:1.6;">${data.overview}</p>
        <div style="display:flex; flex-wrap:wrap; gap:0.5rem; margin-bottom:1.5rem;">
          ${data.tech.map((t) => `<span style="font-family:var(--mono); font-size:0.78rem; padding:0.25rem 0.65rem; background:var(--bg); border:1px solid var(--border); border-radius:9999px;">${t}</span>`).join('')}
        </div>
        <a href="${data.github}" target="_blank" rel="noopener noreferrer" class="btn-primary">
          <i class="fa-brands fa-github"></i> View Repository
        </a>
      `;
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  const close = () => {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  };
  if (closeBtn) closeBtn.addEventListener('click', close);
  modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
}

/* ===========================================
   RESUME MODAL
   =========================================== */
function initResumeModal() {
  const modal = document.getElementById('resume-modal');
  const openBtn = document.getElementById('btn-open-resume');
  const closeBtn = document.getElementById('resume-modal-close');
  if (!modal || !openBtn) return;

  openBtn.addEventListener('click', () => {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  });
  if (closeBtn) closeBtn.addEventListener('click', () => {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  });
  modal.addEventListener('click', (e) => { if (e.target === modal) { modal.classList.remove('active'); document.body.style.overflow = ''; } });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { modal.classList.remove('active'); document.body.style.overflow = ''; } });
}

/* ===========================================
   CONTACT FORM
   =========================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('form-name').value.trim();
    const email = document.getElementById('form-email').value.trim();
    const phone = document.getElementById('form-phone').value.trim();
    const message = document.getElementById('form-message').value.trim();
    window.location.href = `mailto:manikandanmk1657@gmail.com?subject=${encodeURIComponent('Portfolio Inquiry from ' + name)}&body=${encodeURIComponent(`From: ${name} (${email})\nPhone: ${phone}\n\n${message}`)}`;
    form.reset();
  });
}

/* ===========================================
   BACK TO TOP
   =========================================== */
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 300);
  }, { passive: true });

  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ===========================================
   FOOTER YEAR
   =========================================== */
function initFooterYear() {
  const el = document.getElementById('current-year');
  if (el) el.textContent = new Date().getFullYear();
}