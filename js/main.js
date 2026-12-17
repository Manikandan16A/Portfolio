/**
 * MANIKANDAN A - ATTRACTIVE DARK-MINIMAL 3D PORTFOLIO JS
 */

document.addEventListener('DOMContentLoaded', () => {
  initThreeScene();
  initCursorSpotlight();
  initScrollProgress();
  initTypewriter();
  initAsciiCanvas();
  initAccordion();
  initPillNav();
  initProjectFilters();
  init3DTilt();
  init3DScrollReveal();
  initProjectModals();
  initResumeModal();
  initContactForm();
  initFooterYear();
});

/* ==========================================================================
   1. 3D Three.js Background (Icosahedron + Orbital Ring + Particle Galaxy)
   ========================================================================== */
function initThreeScene() {
  const canvas = document.getElementById('three-canvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 18;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Main 3D Icosahedron Wireframe
  const icoGeo = new THREE.IcosahedronGeometry(3.4, 1);
  const icoMat = new THREE.MeshBasicMaterial({
    color: 0x8a2be2,
    wireframe: true,
    transparent: true,
    opacity: 0.22
  });
  const icosahedron = new THREE.Mesh(icoGeo, icoMat);
  icosahedron.position.set(6, 1, -4);
  scene.add(icosahedron);

  // Orbital 3D Ring
  const ringGeo = new THREE.TorusGeometry(5.2, 0.04, 16, 100);
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0xf4f6fc,
    transparent: true,
    opacity: 0.18
  });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.position.set(6, 1, -4);
  ring.rotation.x = Math.PI / 3;
  scene.add(ring);

  // 3D Starfield / Galaxy
  const starCount = 700;
  const starGeo = new THREE.BufferGeometry();
  const starPos = new Float32Array(starCount * 3);
  const starColors = new Float32Array(starCount * 3);
  const cPurple = new THREE.Color(0x8a2be2);
  const cCyan = new THREE.Color(0xf4f6fc);

  for (let i = 0; i < starCount; i++) {
    const i3 = i * 3;
    starPos[i3] = (Math.random() - 0.5) * 60;
    starPos[i3 + 1] = (Math.random() - 0.5) * 60;
    starPos[i3 + 2] = (Math.random() - 0.5) * 50;
    const c = Math.random() > 0.5 ? cPurple : cCyan;
    starColors[i3] = c.r;
    starColors[i3 + 1] = c.g;
    starColors[i3 + 2] = c.b;
  }

  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));

  const stars = new THREE.Points(
    starGeo,
    new THREE.PointsMaterial({ size: 0.12, vertexColors: true, transparent: true, opacity: 0.7 })
  );
  scene.add(stars);

  let mouseX = 0;
  let mouseY = 0;
  let scrollProgress = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  window.addEventListener('scroll', () => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    scrollProgress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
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

    icosahedron.rotation.x = t * 0.15 + scrollProgress * Math.PI * 1.5;
    icosahedron.rotation.y = t * 0.22 + scrollProgress * Math.PI * 1.2;
    icosahedron.position.x = 6 - scrollProgress * 12;
    icosahedron.position.y = 1 - Math.sin(scrollProgress * Math.PI) * 2;

    ring.rotation.z = t * 0.25;
    ring.rotation.y = Math.sin(t * 0.3) * 0.4 + scrollProgress * Math.PI;
    ring.position.x = icosahedron.position.x;
    ring.position.y = icosahedron.position.y;

    stars.rotation.y = t * 0.025 + scrollProgress * 0.7;
    stars.rotation.x = scrollProgress * 0.35;

    camera.position.x += (mouseX * 1.6 - camera.position.x) * 0.05;
    camera.position.y += (-mouseY * 1.2 - camera.position.y) * 0.05;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
  }
  animate();
}

/* ==========================================================================
   2. Cursor Spotlight & Scroll Progress Bar
   ========================================================================== */
function initCursorSpotlight() {
  const spot = document.getElementById('cursor-spotlight');
  if (!spot) return;

  window.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth) * 100;
    const y = (e.clientY / window.innerHeight) * 100;
    spot.style.setProperty('--spot-x', `${x.toFixed(1)}%`);
    spot.style.setProperty('--spot-y', `${y.toFixed(1)}%`);
  });
}

function initScrollProgress() {
  const bar = document.getElementById('scroll-progress-bar');
  if (!bar) return;

  window.addEventListener('scroll', () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
    bar.style.width = `${progress.toFixed(1)}%`;
  });
}

/* ==========================================================================
   3. Typewriter Effect
   ========================================================================== */
function initTypewriter() {
  const el = document.getElementById('typewriter-text');
  if (!el) return;

  const phrases = [
    'React, Node.js & PostgreSQL apps',
    'Python & Django backend APIs',
    'optimized SQL database systems',
    'clean algorithmic solutions'
  ];

  let idx = 0;
  let char = 0;
  let deleting = false;

  function tick() {
    const word = phrases[idx];
    if (deleting) {
      el.textContent = word.substring(0, --char);
    } else {
      el.textContent = word.substring(0, ++char);
    }

    let delay = deleting ? 38 : 75;
    if (!deleting && char === word.length) {
      deleting = true;
      delay = 2000;
    } else if (deleting && char === 0) {
      deleting = false;
      idx = (idx + 1) % phrases.length;
      delay = 350;
    }
    setTimeout(tick, delay);
  }
  tick();
}

/* ==========================================================================
   4. Animated ASCII / Matrix Code Canvas
   ========================================================================== */
function initAsciiCanvas() {
  const canvas = document.getElementById('ascii-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let columns = 0;
  let drops = [];
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*+=-<>[]{}';
  const fontSize = 13;

  function resize() {
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight;
    columns = Math.floor(canvas.width / fontSize);
    drops = Array.from({ length: columns }, () => Math.random() * 20);
  }
  resize();
  window.addEventListener('resize', resize);

  function draw() {
    ctx.fillStyle = 'rgba(24, 24, 38, 0.22)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.font = `${fontSize}px "JetBrains Mono", monospace`;

    for (let i = 0; i < drops.length; i++) {
      const char = chars[Math.floor(Math.random() * chars.length)];
      const rand = Math.random();
      ctx.fillStyle =
        rand > 0.94
          ? 'rgba(244, 246, 252, 0.9)'
          : rand > 0.84
          ? 'rgba(138, 43, 226, 0.9)'
          : 'rgba(182, 187, 212, 0.26)';
      ctx.fillText(char, i * fontSize, drops[i] * fontSize);

      if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i] += 0.35;
    }
    requestAnimationFrame(draw);
  }
  draw();
}

/* ==========================================================================
   5. Accordion, Pill Nav & Project Filters
   ========================================================================== */
function initAccordion() {
  const items = document.querySelectorAll('.accordion-item');
  items.forEach((item) => {
    item.querySelector('.accordion-trigger').addEventListener('click', () => {
      const wasActive = item.classList.contains('active');
      items.forEach((i) => i.classList.remove('active'));
      if (!wasActive) item.classList.add('active');
    });
  });
}

function initPillNav() {
  const links = document.querySelectorAll('.pill-link');
  const sections = document.querySelectorAll('section');

  window.addEventListener('scroll', () => {
    const pos = window.scrollY + 180;
    let current = 'home';
    sections.forEach((sec) => {
      if (pos >= sec.offsetTop && pos < sec.offsetTop + sec.offsetHeight) {
        current = sec.getAttribute('id');
      }
    });
    links.forEach((l) => {
      l.classList.toggle('active', l.getAttribute('data-section') === current);
    });
  });
}

function initProjectFilters() {
  const pills = document.querySelectorAll('.filter-pill');
  const cards = document.querySelectorAll('.project-card');

  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      pills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      const filter = pill.getAttribute('data-filter');

      cards.forEach((card) => {
        const cat = card.getAttribute('data-category') || '';
        card.style.display = filter === 'all' || cat.includes(filter) ? 'block' : 'none';
      });
    });
  });
}

/* ==========================================================================
   6. 3D Tilt & Glare on Project Cards AND Hero Photo Card
   ========================================================================== */
function init3DTilt() {
  if (window.matchMedia('(pointer: coarse)').matches) return;

  document.querySelectorAll('.tilt-card').forEach((card) => {
    const glareTarget = card.querySelector('.project-preview') || card;
    const glare = document.createElement('div');
    glare.className = 'tilt-glare';
    glareTarget.appendChild(glare);

    const maxTilt = card.classList.contains('hero-photo-card') ? 10 : 7;

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rx = ((y - rect.height / 2) / (rect.height / 2)) * -maxTilt;
      const ry = ((x - rect.width / 2) / (rect.width / 2)) * maxTilt;

      card.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`;
      card.classList.add('tilt-active');
      card.style.setProperty('--glare-x', `${((x / rect.width) * 100).toFixed(1)}%`);
      card.style.setProperty('--glare-y', `${((y / rect.height) * 100).toFixed(1)}%`);
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      card.classList.remove('tilt-active');
    });
  });
}

function init3DScrollReveal() {
  const targets = document.querySelectorAll('.reveal-3d');
  if (!('IntersectionObserver' in window)) {
    targets.forEach((t) => t.classList.add('revealed'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  targets.forEach((t) => observer.observe(t));
}

/* ==========================================================================
   7. Project Details Modal, Resume Modal, Contact Form & Footer Year
   ========================================================================== */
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
    title: 'Billing Software',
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
        <p style="font-size:0.82rem; color:var(--accent); margin-bottom:0.35rem;">${data.category}</p>
        <h3 style="font-size:1.5rem; margin-bottom:0.85rem;">${data.title}</h3>
        <p style="color:var(--muted); margin-bottom:1.25rem; line-height:1.6;">${data.overview}</p>
        <div style="display:flex; flex-wrap:wrap; gap:0.5rem; margin-bottom:1.5rem;">
          ${data.tech.map((t) => `<span style="font-family:var(--mono); font-size:0.78rem; padding:0.25rem 0.6rem; background:var(--bg); border:1px solid var(--border); border-radius:6px;">${t}</span>`).join('')}
        </div>
        <a href="${data.github}" target="_blank" rel="noopener noreferrer" class="resume-pill-btn">
          <i class="fa-brands fa-github"></i> View Repository
        </a>
      `;
      modal.classList.add('active');
    });
  });

  const close = () => modal.classList.remove('active');
  if (closeBtn) closeBtn.addEventListener('click', close);
  modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
}

function initResumeModal() {
  const modal = document.getElementById('resume-modal');
  const openBtn = document.getElementById('btn-open-resume');
  const closeBtn = document.getElementById('resume-modal-close');
  if (!modal || !openBtn) return;

  openBtn.addEventListener('click', () => modal.classList.add('active'));
  if (closeBtn) closeBtn.addEventListener('click', () => modal.classList.remove('active'));
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('active'); });
}

function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('form-name').value.trim();
    const email = document.getElementById('form-email').value.trim();
    const message = document.getElementById('form-message').value.trim();
    window.location.href = `mailto:manikandanmk1657@gmail.com?subject=${encodeURIComponent('Portfolio Inquiry from ' + name)}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;
    form.reset();
  });
}

function initFooterYear() {
  const el = document.getElementById('current-year');
  if (el) el.textContent = new Date().getFullYear();
}
