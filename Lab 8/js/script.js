const contactForm = document.getElementById('contactForm');
const successMsg = document.getElementById('successMsg');

contactForm.addEventListener('submit', function (event) {
  event.preventDefault();
  successMsg.classList.remove('d-none');
  contactForm.reset();
});

const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
const menuCollapse = document.getElementById('mainNav');

navLinks.forEach(function (link) {
  link.addEventListener('click', function () {
    navLinks.forEach(function (item) {
      item.classList.remove('active');
    });
    link.classList.add('active');

    if (menuCollapse.classList.contains('show')) {
      bootstrap.Collapse.getInstance(menuCollapse).hide();
    }
  });
});