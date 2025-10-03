// ===================== FADE-IN SCROLL PARA TARJETAS =====================
const cards = document.querySelectorAll('.receta-card');

if ('IntersectionObserver' in window && cards.length) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = 1;
        entry.target.style.transform = 'translateY(0)';
        entry.target.style.transition = 'all 0.6s ease-out';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  cards.forEach(card => observer.observe(card));
} else {
  cards.forEach(card => {
    card.style.opacity = 1;
    card.style.transform = 'translateY(0)';
  });
}

// ===================== EFECTO POP HOVER PARA BOTONES =====================
const botones = document.querySelectorAll('button, .boton-receta');
botones.forEach(btn => {
  btn.addEventListener('mouseenter', () => btn.style.transform = 'scale(1.05)');
  btn.addEventListener('mouseleave', () => btn.style.transform = 'scale(1)');
});

// ===================== TOGGLE TEMA OSCURO =====================
const themeBtn = document.getElementById('theme-toggle');

if (localStorage.getItem('tema') === 'oscuro') {
  document.body.classList.add('oscuro');
}

if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('oscuro');
    localStorage.setItem('tema', document.body.classList.contains('oscuro') ? 'oscuro' : 'claro');
  });
}

// ===================== MENU HAMBURGUESA =====================
const hamburger = document.querySelector('.hamburger');
const sidebar = document.querySelector('.sidebar');
const closeBtn = document.querySelector('.close-btn');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    sidebar.classList.add('active');
  });
}

if (closeBtn) {
  closeBtn.addEventListener('click', () => {
    sidebar.classList.remove('active');
  });
}

document.addEventListener('click', (e) => {
  if (sidebar.classList.contains('active') && 
      !sidebar.contains(e.target) && 
      !hamburger.contains(e.target)) {
    sidebar.classList.remove('active');
  }
});

// ===================== NEWSLETTER =====================
const form = document.getElementById('newsletter-form');
const mensaje = document.getElementById('mensaje');

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value.trim();

    if (email) {
      localStorage.setItem('suscriptor', email);
      mensaje.textContent = "✅ ¡Gracias por suscribirte!";
      mensaje.style.color = "green";
      form.reset();
    } else {
      mensaje.textContent = "❌ Ingresa un correo válido.";
      mensaje.style.color = "red";
    }
  });
}

