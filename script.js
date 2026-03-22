(() => {
  /* ───── Animated Background ───── */
  const canvas = document.getElementById('bg-canvas');
  const ctx = canvas.getContext('2d');
  let w, h, particles;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }

  function createParticles() {
    const count = Math.floor((w * h) / 12000);
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.8 + 0.4,
      dx: (Math.random() - 0.5) * 0.3,
      dy: (Math.random() - 0.5) * 0.3,
      color: ['#ff2daa', '#00f0ff', '#b44dff', '#39ff14', '#ffe600'][Math.floor(Math.random() * 5)],
      alpha: Math.random() * 0.5 + 0.15,
    }));
  }

  function drawParticles() {
    ctx.clearRect(0, 0, w, h);
    for (const p of particles) {
      p.x += p.dx;
      p.y += p.dy;
      if (p.x < 0) p.x = w;
      if (p.x > w) p.x = 0;
      if (p.y < 0) p.y = h;
      if (p.y > h) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.alpha;
      ctx.shadowBlur = p.r * 6;
      ctx.shadowColor = p.color;
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
    requestAnimationFrame(drawParticles);
  }

  window.addEventListener('resize', () => {
    resize();
    createParticles();
  });

  resize();
  createParticles();
  drawParticles();

  /* ───── Scroll Reveal ───── */
  const revealEls = document.querySelectorAll('.feature-card, .step, .price-card');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('visible'), i * 80);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealEls.forEach((el) => observer.observe(el));

  /* ───── Parallax Glow on Mouse ───── */
  const hero = document.querySelector('.hero');
  const glows = document.querySelectorAll('.hero-glow');
  hero?.addEventListener('mousemove', (e) => {
    const rx = (e.clientX / w - 0.5) * 2;
    const ry = (e.clientY / h - 0.5) * 2;
    glows.forEach((g, i) => {
      const factor = (i + 1) * 15;
      g.style.transform = `translate(${rx * factor}px, ${ry * factor}px)`;
    });
  });

  /* ───── Navbar Blur on Scroll ───── */
  const nav = document.querySelector('.nav');
  window.addEventListener('scroll', () => {
    nav?.classList.toggle('nav-scrolled', window.scrollY > 40);
  });
})();
