/* ====== JM SYSTEMS — Script JS ====== */

// ---- NAVBAR SCROLL ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ---- HAMBURGER MENU ----
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ---- PARTICLE CANVAS ----
(function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles, animFrame;

  const COLORS = ['rgba(41,121,255,', 'rgba(21,101,192,', 'rgba(68,138,255,', 'rgba(130,177,255,'];

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function createParticles() {
    particles = [];
    const count = Math.min(80, Math.floor(W / 18));
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.8 + 0.4,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        alpha: Math.random() * 0.5 + 0.15,
        color: COLORS[Math.floor(Math.random() * COLORS.length)]
      });
    }
  }

  function drawLine(p1, p2, dist) {
    const maxDist = 130;
    const alpha = (1 - dist / maxDist) * 0.12;
    ctx.beginPath();
    ctx.strokeStyle = `rgba(41,121,255,${alpha})`;
    ctx.lineWidth = 0.5;
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.stroke();
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = W;
      if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H;
      if (p.y > H) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color + p.alpha + ')';
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x, dy = p.y - q.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 130) drawLine(p, q, dist);
      }
    }
    animFrame = requestAnimationFrame(draw);
  }

  resize();
  createParticles();
  draw();
  window.addEventListener('resize', () => { resize(); createParticles(); });
})();

// ---- COUNTER ANIMATION ----
function animateCounter(el, target, suffix, duration = 1800) {
  const start = performance.now();
  const startVal = 0;
  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(startVal + (target - startVal) * ease);
    el.textContent = current;
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target;
  }
  requestAnimationFrame(step);
}

// ---- INTERSECTION OBSERVER ----
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Counter
      if (entry.target.classList.contains('stat-number')) {
        const target = parseInt(entry.target.dataset.target);
        animateCounter(entry.target, target, '', 1800);
        io.unobserve(entry.target);
      }
    }
  });
}, { threshold: 0.15 });

// Observe fade-in-up elements
document.querySelectorAll('.sobre-card, .sol-card, .diff-card, .flow-step, .pf-item, .contact-item').forEach(el => {
  el.classList.add('fade-in-up');
  io.observe(el);
});

// Observe counters
document.querySelectorAll('.stat-number').forEach(el => io.observe(el));

// ---- SMOOTH SCROLL for nav ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ---- ACTIVE NAV LINK ----
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 100) {
      current = section.getAttribute('id');
    }
  });
  navItems.forEach(link => {
    link.style.color = '';
    if (link.getAttribute('href') === '#' + current) {
      link.style.color = 'var(--blue-bright)';
    }
  });
});

// ---- DASHBOARD MOCKUP hover ----
document.querySelectorAll('.sidebar-item').forEach(item => {
  item.addEventListener('click', () => {
    document.querySelectorAll('.sidebar-item').forEach(i => i.classList.remove('active'));
    item.classList.add('active');
  });
});

// ---- MODULE ITEMS animation ----
document.querySelectorAll('.module-item').forEach(item => {
  item.addEventListener('mouseenter', () => {
    item.style.transform = 'translateY(-4px) scale(1.04)';
  });
  item.addEventListener('mouseleave', () => {
    item.style.transform = '';
  });
});

// ---- FORM SUBMIT ----
const form = document.getElementById('contato-form');
const successMsg = document.getElementById('form-success');
const submitBtn = document.getElementById('submit-btn');

if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    if (!nome || !email) return;

    submitBtn.textContent = 'Enviando...';
    submitBtn.disabled = true;

    setTimeout(() => {
      successMsg.classList.add('show');
      submitBtn.textContent = '✓ Enviado!';
      submitBtn.style.background = 'linear-gradient(135deg, #0E8A4A, #1DB86A)';
      form.reset();
      setTimeout(() => {
        successMsg.classList.remove('show');
        submitBtn.textContent = 'Enviar Mensagem';
        submitBtn.disabled = false;
        submitBtn.style.background = '';
      }, 5000);
    }, 1200);
  });
}

// ---- SCROLL-TRIGGERED CHART BARS ----
const chartBars = document.querySelectorAll('.chart-bar');
const chartObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.transition = 'height 1s cubic-bezier(0.4,0,0.2,1)';
    }
  });
}, { threshold: 0.3 });
chartBars.forEach(bar => chartObs.observe(bar));

// ---- FLOW STEP HOVER GLOW ----
document.querySelectorAll('.flow-step').forEach(step => {
  step.addEventListener('mouseenter', () => {
    step.querySelector('.flow-icon').style.transform = 'scale(1.1)';
  });
  step.addEventListener('mouseleave', () => {
    step.querySelector('.flow-icon').style.transform = '';
  });
});

// ---- PARALLAX HERO ----
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const heroContent = document.querySelector('.hero-content');
  if (heroContent && scrollY < window.innerHeight) {
    heroContent.style.transform = `translateY(${scrollY * 0.12}px)`;
    heroContent.style.opacity = 1 - scrollY / (window.innerHeight * 0.8);
  }
});

// ---- DASHBOARD INTERATIVO ----
(function initDashboard() {
  const dataset = {
    geral: {
      '7d': {
        labels: ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"],
        producao: [5800, 6200, 6000, 6500, 6400, 5600, 6000],
        refugo: [52, 58, 48, 62, 59, 42, 59],
        taxa: "0.89%",
        oee: "87.4%"
      },
      '24h': {
        labels: ["00:00", "04:00", "08:00", "12:00", "16:00", "20:00"],
        producao: [1200, 800, 2400, 2800, 2600, 1800],
        refugo: [8, 6, 28, 32, 24, 14],
        taxa: "0.97%",
        oee: "86.3%"
      },
      '30d': {
        labels: ["Sem 1", "Sem 2", "Sem 3", "Sem 4"],
        producao: [41000, 43500, 42000, 44000],
        refugo: [390, 380, 360, 410],
        taxa: "0.90%",
        oee: "87.3%"
      }
    },
    metalurgica: {
      '7d': {
        labels: ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"],
        producao: [3200, 3500, 3400, 3600, 3700, 3100, 3500],
        refugo: [38, 42, 35, 41, 39, 31, 38],
        taxa: "1.10%",
        oee: "83.6%"
      },
      '24h': {
        labels: ["00:00", "04:00", "08:00", "12:00", "16:00", "20:00"],
        producao: [600, 400, 1400, 1600, 1500, 1000],
        refugo: [8, 5, 20, 22, 18, 12],
        taxa: "1.31%",
        oee: "81.2%"
      },
      '30d': {
        labels: ["Sem 1", "Sem 2", "Sem 3", "Sem 4"],
        producao: [23000, 24500, 23800, 25000],
        refugo: [270, 280, 250, 290],
        taxa: "1.13%",
        oee: "83.3%"
      }
    },
    injecao: {
      '7d': {
        labels: ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"],
        producao: [1800, 1900, 1750, 1850, 1800, 1600, 1800],
        refugo: [10, 12, 8, 11, 9, 8, 10],
        taxa: "0.54%",
        oee: "89.2%"
      },
      '24h': {
        labels: ["00:00", "04:00", "08:00", "12:00", "16:00", "20:00"],
        producao: [400, 300, 700, 800, 750, 550],
        refugo: [2, 1, 5, 4, 3, 2],
        taxa: "0.49%",
        oee: "89.5%"
      },
      '30d': {
        labels: ["Sem 1", "Sem 2", "Sem 3", "Sem 4"],
        producao: [12000, 13000, 12200, 13500],
        refugo: [65, 70, 60, 72],
        taxa: "0.53%",
        oee: "89.3%"
      }
    },
    montagem: {
      '7d': {
        labels: ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"],
        producao: [800, 800, 850, 900, 900, 900, 850],
        refugo: [6, 7, 5, 8, 9, 8, 5],
        taxa: "0.80%",
        oee: "87.1%"
      },
      '24h': {
        labels: ["00:00", "04:00", "08:00", "12:00", "16:00", "20:00"],
        producao: [200, 100, 300, 400, 350, 250],
        refugo: [2, 0, 3, 4, 3, 2],
        taxa: "0.88%",
        oee: "85.5%"
      },
      '30d': {
        labels: ["Sem 1", "Sem 2", "Sem 3", "Sem 4"],
        producao: [5800, 6000, 5900, 6100],
        refugo: [45, 48, 42, 50],
        taxa: "0.78%",
        oee: "86.7%"
      }
    }
  };

  let activeLinha = 'geral';
  let activePeriodo = '7d';

  const btnLinhas = document.querySelectorAll('#filter-linha .btn-filter');
  const btnPeriodos = document.querySelectorAll('#filter-periodo .btn-filter');
  
  const kpiProducao = document.getElementById('kpi-producao');
  const kpiRefugo = document.getElementById('kpi-refugo');
  const kpiTaxa = document.getElementById('kpi-taxa');
  const kpiOee = document.getElementById('kpi-oee');
  const kpiStatus = document.getElementById('kpi-status');
  const chartBarsWrap = document.getElementById('chart-bars-wrap');

  function updateDashboard() {
    const data = dataset[activeLinha][activePeriodo];
    if (!data) return;

    // Calculate totals
    const totalProd = data.producao.reduce((a, b) => a + b, 0);
    const totalRefugo = data.refugo.reduce((a, b) => a + b, 0);
    
    // Format large numbers with dots
    kpiProducao.textContent = totalProd.toLocaleString('pt-BR');
    kpiRefugo.textContent = totalRefugo.toLocaleString('pt-BR');
    kpiTaxa.textContent = data.taxa;
    kpiOee.textContent = data.oee;

    // Set OEE Status text
    const numericTaxa = parseFloat(data.taxa);
    if (kpiStatus) {
      if (numericTaxa <= 0.6) {
        kpiStatus.textContent = 'Abaixo da Meta (Excelente)';
        kpiStatus.className = 'kpi-status status-good';
        kpiStatus.style.background = '';
        kpiStatus.style.color = '';
      } else if (numericTaxa <= 1.0) {
        kpiStatus.textContent = 'Dentro da Meta (Aceitável)';
        kpiStatus.className = 'kpi-status';
        kpiStatus.style.background = 'rgba(255, 145, 0, 0.1)';
        kpiStatus.style.color = '#FF9100';
      } else {
        kpiStatus.textContent = 'Acima da Meta (Atenção)';
        kpiStatus.className = 'kpi-status';
        kpiStatus.style.background = 'rgba(255, 82, 82, 0.1)';
        kpiStatus.style.color = '#FF5252';
      }
    }

    // Render bars
    const maxVal = Math.max(...data.producao);
    chartBarsWrap.innerHTML = '';
    
    data.labels.forEach((label, idx) => {
      const prodVal = data.producao[idx];
      const scrapVal = data.refugo[idx];
      
      // Calculate heights in %
      const prodHeight = maxVal > 0 ? (prodVal / maxVal) * 85 : 0; // max 85% to leave room for tooltip
      // Amplify scrap height by 10 to make it visible, capping at 85%
      const scrapHeight = maxVal > 0 ? Math.min(85, ((scrapVal * 10) / maxVal) * 85) : 0;
      
      const barGroup = document.createElement('div');
      barGroup.className = 'chart-bar-group';
      
      barGroup.innerHTML = `
        <div class="chart-bars-inner">
          <div class="bar-production" style="height: 0%;" data-value="${prodVal.toLocaleString('pt-BR')} pçs"></div>
          <div class="bar-scrap" style="height: 0%;" data-value="${scrapVal.toLocaleString('pt-BR')} pçs"></div>
        </div>
        <span class="chart-bar-label">${label}</span>
      `;
      
      chartBarsWrap.appendChild(barGroup);
      
      // Trigger animations after insertion
      setTimeout(() => {
        const pBar = barGroup.querySelector('.bar-production');
        const sBar = barGroup.querySelector('.bar-scrap');
        if (pBar) pBar.style.height = `${prodHeight}%`;
        if (sBar) sBar.style.height = `${scrapHeight}%`;
      }, 50 + idx * 30); // staggered animation
    });
  }

  // Event Listeners
  btnLinhas.forEach(btn => {
    btn.addEventListener('click', () => {
      btnLinhas.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeLinha = btn.dataset.value;
      updateDashboard();
    });
  });

  btnPeriodos.forEach(btn => {
    btn.addEventListener('click', () => {
      btnPeriodos.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activePeriodo = btn.dataset.value;
      updateDashboard();
    });
  });

  // Initialize
  if (kpiProducao) {
    updateDashboard();
  }
})();

console.log('%cJM Systems — Tecnologia Industrial', 'color:#2979FF;font-size:18px;font-weight:bold;');
console.log('%cTransformamos processos em resultados.', 'color:#8EADD4;font-size:13px;');
