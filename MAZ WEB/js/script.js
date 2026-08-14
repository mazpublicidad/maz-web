document.addEventListener('DOMContentLoaded', () => {

    /* ---------- Año dinámico en footer ---------- */
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  
    /* ---------- Nav: estado "scrolled" ---------- */
    const nav = document.getElementById('nav');
    const onScroll = () => {
      if (window.scrollY > 40) nav.classList.add('is-scrolled');
      else nav.classList.remove('is-scrolled');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  
    /* ---------- Nav: menú mobile ---------- */
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
  
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('is-open');
      navLinks.classList.toggle('is-open');
    });
  
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('is-open');
        navLinks.classList.remove('is-open');
      });
    });
  
    /* ---------- Scroll reveal ---------- */
    const revealEls = document.querySelectorAll('.reveal');
  
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            // pequeño stagger entre elementos vecinos
            setTimeout(() => entry.target.classList.add('is-visible'), i * 40);
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
  
      revealEls.forEach(el => observer.observe(el));
    } else {
      // Fallback: sin soporte de IntersectionObserver, mostrar todo
      revealEls.forEach(el => el.classList.add('is-visible'));
    }
  
    /* ---------- Formulario -> mensaje de WhatsApp ---------- */
    const form = document.getElementById('contactForm');
    const WHATSAPP_NUMBER = '5491178285565';
  
    form.addEventListener('submit', (e) => {
      e.preventDefault();
  
      const data = {
        nombre: form.nombre.value.trim(),
        empresa: form.empresa.value.trim(),
        whatsapp: form.whatsapp.value.trim(),
        email: form.email.value.trim(),
        cantidad: form.cantidad.value.trim(),
        prenda: form.prenda.value.trim(),
        mensaje: form.mensaje.value.trim()
      };
  
      const lineas = [
        'Hola MAZ! Quiero solicitar un presupuesto:',
        `Nombre: ${data.nombre}`,
        data.empresa && `Empresa: ${data.empresa}`,
        `WhatsApp: ${data.whatsapp}`,
        data.email && `Email: ${data.email}`,
        data.cantidad && `Cantidad aproximada: ${data.cantidad}`,
        data.prenda && `Tipo de prenda: ${data.prenda}`,
        data.mensaje && `Mensaje: ${data.mensaje}`
      ].filter(Boolean);
  
      const texto = encodeURIComponent(lineas.join('\n'));
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${texto}`;
  
      window.open(url, '_blank');
    });
  
  });