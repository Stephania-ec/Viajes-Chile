// ACTIVAR TOOLTIPS
const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
[...tooltipTriggerList].forEach(element => new bootstrap.Tooltip(element));

// CAMBIAR NAVBAR AL HACER SCROLL
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('navbar-scrolled');
  } else {
    navbar.classList.remove('navbar-scrolled');
  }
});

// FORMULARIO DE CONTACTO
const formulario = document.querySelector('form');

if (formulario) {
  formulario.addEventListener('submit', function (event) {
    event.preventDefault();
    alert('Tu mensaje fue enviado correctamente.');
    formulario.reset();
  });
}