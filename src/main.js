import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './style.css';

const nav = document.querySelector('#mainNav');
const form = document.querySelector('#contactForm');
const status = document.querySelector('#formStatus');

const updateNav = () => {
  nav.classList.toggle('scrolled', window.scrollY > 24);
};

window.addEventListener('scroll', updateNav, { passive: true });
updateNav();

form.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    form.classList.add('was-validated');
    return;
  }

  const name = new FormData(form).get('name');
  status.textContent = `感謝 ${name}！我們已收到您的資訊，將盡快與您聯繫。`;
  form.reset();
  form.classList.remove('was-validated');
});
