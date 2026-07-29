document.addEventListener('DOMContentLoaded', () => {
  // --- 1. EFECTO TYPEWRITER ---
  const typewriterElement = document.getElementById('typewriter');
  const textToType = typewriterElement.getAttribute('data-text');
  let charIndex = 0;

  function typeEffect() {
    if (charIndex < textToType.length) {
      typewriterElement.textContent += textToType.charAt(charIndex);
      charIndex++;
      setTimeout(typeEffect, 60); // Velocidad de escritura en ms
    }
  }
  
  // Inicia el tipeado con un leve delay
  setTimeout(typeEffect, 300);

  // --- 2. EFECTO TILT 3D INTERACTIVO ---
  const card = document.getElementById('card');

  function handleMove(e) {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX || e.touches[0].clientX) - rect.left;
    const y = (e.clientY || e.touches[0].clientY) - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -8; // Grados de inclinación Y
    const rotateY = ((x - centerX) / centerX) * 8;  // Grados de inclinación X

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  }

  function resetTilt() {
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
  }

  card.addEventListener('mousemove', handleMove);
  card.addEventListener('mouseleave', resetTilt);
  card.addEventListener('touchmove', handleMove);
  card.addEventListener('touchend', resetTilt);

  // --- 3. FONDO ANIMADO DE NODOS DE ROBÓTICA/CIRCUITOS ---
  const canvas = document.getElementById('bg-canvas');
  const ctx = canvas.getContext('2d');

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const particles = [];
  const particleCount = 40;

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.8,
      vy: (Math.random() - 0.5) * 0.8,
      radius: Math.random() * 2 + 1
    });
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Dibujar y mover partículas
    particles.forEach((p, index) => {
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = '#0055ff';
      ctx.fill();

      // Conectar nodos cercanos
      for (let j = index + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
        if (dist < 100) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(0, 85, 255, ${1 - dist / 100})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    });

    requestAnimationFrame(animateParticles);
  }

  animateParticles();
});