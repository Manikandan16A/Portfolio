/**
 * MANIKANDAN A - DARK MINIMAL 3D PORTFOLIO JS
 */

document.addEventListener('DOMContentLoaded', () => {
  initThreeScene();
  initAsciiCanvas();
  initAccordion();
  initPillNav();
  init3DTilt();
  initProjectModals();
  initResumeModal();
  initContactForm();
  initFooterYear();
});

/* ==========================================================================
   1. Subtle 3D Three.js Background (Wireframe TorusKnot + Starfield)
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

  const torusGeo = new THREE.TorusKnotGeometry(3.2, 0.8, 100, 16);
  const torusMat = new THREE.MeshBasicMaterial({
    color: 0xa855f7,
    wireframe: true,
    transparent: true,
    opacity: 0.12
  });
  const torusKnot = new THREE.Mesh(torusGeo, torusMat);
  torusKnot.position.set(6, 1, -4);
  scene.add(torusKnot);

  const starCount = 500;
  const starGeo = new THREE.BufferGeometry();
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount * 3; i++) {
    starPos[i] = (Math.random() - 0.5) * 55;
  }
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const stars = new THREE.Points(
    starGeo,
    new THREE.PointsMaterial({ color: 0x71717a, size: 0.1, transparent: true, opacity: 0.55 })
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

    torusKnot.rotation.x = t * 0.14 + scrollProgress * Math.PI * 1.5;
    torusKnot.rotation.y = t * 0.18 + scrollProgress * Math.PI;
    torusKnot.position.x = 6 - scrollProgress * 12;

    stars.rotation.y = t * 0.02 + scrollProgress * 0.5;

    camera.position.x += (mouseX * 1.4 - camera.position.x) * 0.04;
    camera.position.y += (-mouseY * 1.1 - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
  }
  animate();
}

/* ==========================================================================
   2. Animated ASCII / Matrix Code Canvas (Right of "What I do?")
   ========================================================================== */
function initAsciiCanvas() {
  const canvas = document.getElementById('ascii-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*+=-<>[]{}';
  const fontSize = 13;
  let columns = Math.floor(canvas.width / fontSize);
  let drops = Array.from({ length: columns }, () => Math.random() * 20);

  function draw() {
    ctx.fillStyle = 'rgba(14, 14, 17, 0.18)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.font = `${fontSize}px "JetBrains Mono", monospace`;

    for (let i = 0; i < drops.length; i++) {
      const char = chars[Math.floor(Math.random() * chars.length)];
      const isHighlight = Math.random() > 0.92;
      ctx.fillStyle = isHighlight ? 'rgba(168, 85, 247, 0.85)' : 'rgba(161, 161, 170, 0.25)';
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
   3. "What I do?" Accordion
   ========================================================================== */
function initAccordion() {
  const items = document.querySelectorAll('.accordion-item');
  items.forEach((item) => {
    const trigger = item.querySelector('.accordion-trigger');
    trigger.addEventListener('click', () => {
      const wasActive = item.classList.contains('active');
      items.forEach((i) => i.classList.remove('active'));
      if (!wasActive) item.classList.add('active');
    });
  });
}

/* ==========================================================================
   4. Floating Pill Navbar Active State
   ========================================================================== */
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

/* ==========================================================================
   5. 3D Tilt & Glare on Project Cards
   ========================================================================== */
function init3DTilt() {
  if (window.matchMedia('(pointer: coarse)').matches) return;

  document.querySelectorAll('.tilt-card').forEach((card) => {
    const preview = card.querySelector('.project-preview');
    if (!preview) return;

    const glare = document.createElement('div');
    glare.className = 'tilt-glare';
    preview.appendChild(glare);

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rx = ((y - rect.height / 2) / (rect.height / 2)) * -7;
      const ry = ((x - rect.width / 2) / (rect.width / 2)) * 7;

      card.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`;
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

/* ==========================================================================
   6. Project Details Modal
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

/* ==========================================================================
   7. Resume Modal, Contact Form & Footer Year
   ========================================================================== */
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
