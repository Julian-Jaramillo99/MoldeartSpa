/* ==========================================================
   MOLDEART SPA — Script principal
   ========================================================== */

/* Navbar shrink al hacer scroll */
const nav = document.getElementById('nav');
if (nav) {
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  });
}

/* Menú móvil */
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');
if (burger && navLinks) {
  burger.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => navLinks.classList.remove('open'))
  );
}

/* Scroll reveal con IntersectionObserver */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: .12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* Formulario de contacto -> WhatsApp */
function enviarFormulario(form) {
  const nombre = form.nombre?.value.trim() || '';
  const tel = form.telefono?.value.trim() || '';
  const email = form.email?.value.trim() || '';
  const servicio = form.servicio?.value || '';
  const sede = form.sede?.value || '';
  const mensaje = form.mensaje?.value.trim() || '';

  let texto = `Hola Moldeart Spa, soy ${nombre}.`;
  if (tel) texto += `\nTelefono: ${tel}`;
  if (email) texto += `\nCorreo: ${email}`;
  if (servicio) texto += `\nServicio: ${servicio}`;
  if (sede) texto += `\nSede: ${sede}`;
  if (mensaje) texto += `\nMensaje: ${mensaje}`;

  window.open(`https://wa.me/573007784844?text=${encodeURIComponent(texto)}`, '_blank');
}

/* FAQ acordeón */
document.querySelectorAll('.faq-item').forEach(item => {
  const q = item.querySelector('.faq-q');
  if (q) {
    q.addEventListener('click', () => {
      const open = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
      if (!open) item.classList.add('open');
    });
  }
});

/* Filtros de galería */
const filterBtns = document.querySelectorAll('.gallery-filter');
const galleryItems = document.querySelectorAll('.gallery-full .gallery-item');
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.filter;
    galleryItems.forEach(item => {
      const matches = cat === 'all' || item.dataset.cat === cat;
      item.style.display = matches ? '' : 'none';
    });
  });
});

/* Marcar link activo en el navbar según la página actual */
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(link => {
  const href = link.getAttribute('href');
  if (href === currentPage || (currentPage === '' && href === 'index.html')) {
    link.classList.add('active');
  }
});
