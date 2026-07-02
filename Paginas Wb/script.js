
  // Navbar scroll
  window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 60);
  });

  // Mobile menu
  function toggleMobile() {
    document.getElementById('mobileMenu').classList.toggle('open');
  }
  function closeMobile() {
    document.getElementById('mobileMenu').classList.remove('open');
  }

  // Animated counters
  function animateCounters() {
    document.querySelectorAll('[data-target]').forEach(el => {
      const target = +el.dataset.target;
      let current = 0;
      const step = target / 80;
      const timer = setInterval(() => {
        current = Math.min(current + step, target);
        el.textContent = Math.floor(current).toLocaleString();
        if (current >= target) clearInterval(timer);
      }, 20);
    });
  }

  // IntersectionObserver for fade-in and counters
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        if (entry.target.closest('#impacto')) animateCounters();
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

  // Form submit
  function submitForm() {
    const fname = document.getElementById('fname').value.trim();
    const phone = document.getElementById('phone').value.trim();
    if (!fname || !phone) {
      alert('Por favor ingresa tu nombre y teléfono para continuar.');
      return;
    }
    // Build WhatsApp message
    const producto = document.getElementById('producto').value || 'No especificado';
    const depto = document.getElementById('depto').value || 'No especificado';
    const mensaje = document.getElementById('mensaje').value || '';
    const lname = document.getElementById('lname').value.trim();
    const text = encodeURIComponent(`¡Hola Estufas Chispa! 👋\nMi nombre es ${fname} ${lname}.\nTeléfono: ${phone}\nDepartamento: ${depto}\nProducto de interés: ${producto}\n${mensaje ? 'Mensaje: ' + mensaje : ''}`);
    window.open(`https://api.whatsapp.com/send?phone=50249734331&text=${text}`, '_blank');
    showToast();
    // Clear
    ['fname','lname','phone','mensaje'].forEach(id => document.getElementById(id).value = '');
    document.getElementById('depto').selectedIndex = 0;
    document.getElementById('producto').selectedIndex = 0;
  }

  function showToast() {
    const t = document.getElementById('toast');
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 4000);
  }
