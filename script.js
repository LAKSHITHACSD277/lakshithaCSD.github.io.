// ===========================
// ANIMATED GRID BACKGROUND
// ===========================
const canvas = document.getElementById('gridCanvas');
const ctx = canvas.getContext('2d');

let W = canvas.width  = window.innerWidth;
let H = canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
  W = canvas.width  = window.innerWidth;
  H = canvas.height = window.innerHeight;
});

const CELL = 60;
let mouseX = W / 2, mouseY = H / 2;
let time = 0;

window.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function drawGrid() {
  ctx.clearRect(0, 0, W, H);
  time += 0.012;

  const cols = Math.ceil(W / CELL) + 2;
  const rows = Math.ceil(H / CELL) + 2;

  // Vertical lines
  for (let c = 0; c <= cols; c++) {
    const x = c * CELL;
    const dist = Math.abs(x - mouseX) / W;
    const wave = Math.sin(time + c * 0.4) * 4;
    const alpha = Math.max(0.03, 0.18 - dist * 0.3);
    const glow  = Math.max(0, 0.5 - dist * 1.5);

    ctx.beginPath();
    ctx.moveTo(x + wave, 0);
    ctx.lineTo(x + wave, H);
    ctx.strokeStyle = `rgba(168, 85, 247, ${alpha})`;
    ctx.lineWidth = 1 + glow;
    ctx.shadowBlur = glow > 0.15 ? 12 : 0;
    ctx.shadowColor = 'rgba(168, 85, 247, 0.6)';
    ctx.stroke();
  }

  ctx.shadowBlur = 0;

  // Horizontal lines
  for (let r = 0; r <= rows; r++) {
    const y = r * CELL;
    const dist = Math.abs(y - mouseY) / H;
    const wave = Math.sin(time + r * 0.4) * 4;
    const alpha = Math.max(0.03, 0.18 - dist * 0.3);
    const glow  = Math.max(0, 0.5 - dist * 1.5);

    ctx.beginPath();
    ctx.moveTo(0, y + wave);
    ctx.lineTo(W, y + wave);
    ctx.strokeStyle = `rgba(99, 102, 241, ${alpha})`;
    ctx.lineWidth = 1 + glow;
    ctx.shadowBlur = glow > 0.15 ? 12 : 0;
    ctx.shadowColor = 'rgba(99, 102, 241, 0.6)';
    ctx.stroke();
  }

  ctx.shadowBlur = 0;

  // Intersection dots
  for (let c = 0; c <= cols; c++) {
    for (let r = 0; r <= rows; r++) {
      const x = c * CELL;
      const y = r * CELL;
      const dx = x - mouseX, dy = y - mouseY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 160) {
        const t = 1 - dist / 160;
        ctx.beginPath();
        ctx.arc(x, y, 1.5 + t * 2.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(236, 72, 153, ${0.15 + t * 0.7})`;
        ctx.shadowBlur = t * 14;
        ctx.shadowColor = 'rgba(236, 72, 153, 0.8)';
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }
  }

  // Ambient glow orb near cursor
  const grad = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, 220);
  grad.addColorStop(0, 'rgba(168, 85, 247, 0.06)');
  grad.addColorStop(1, 'transparent');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  requestAnimationFrame(drawGrid);
}
drawGrid();

// ===========================
// NAVBAR SCROLL
// ===========================
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ===========================
// CONTACT FORM
// ===========================
function handleSubmit(e) {
  e.preventDefault();
  const success = document.getElementById('formSuccess');
  success.classList.add('show');
  e.target.reset();
  setTimeout(() => success.classList.remove('show'), 4000);
}

// ===========================
// SCROLL REVEAL
// ===========================
const revealEls = document.querySelectorAll(
  '.skill-card, .project-card, .edu-card, .achieve-card, .about-text, .contact-wrapper'
);
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(22px)';
  el.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
  observer.observe(el);
});

// ===========================
// HAMBURGER MENU
// ===========================
const hamburger = document.getElementById('hamburger');
const navLinks  = document.querySelector('.nav-links');
hamburger.addEventListener('click', () => {
  const open = navLinks.style.display === 'flex';
  navLinks.style.display    = open ? 'none' : 'flex';
  navLinks.style.flexDirection = 'column';
  navLinks.style.position   = 'absolute';
  navLinks.style.top        = '65px';
  navLinks.style.left       = '0';
  navLinks.style.right      = '0';
  navLinks.style.background = 'rgba(10,10,15,0.98)';
  navLinks.style.padding    = '1rem 5%';
  navLinks.style.borderBottom = '1px solid rgba(255,255,255,0.07)';
});