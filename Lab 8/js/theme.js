document.getElementById('footerYear').textContent = new Date().getFullYear();

const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
const menuCollapse = document.getElementById('mainNav');

navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
        if (menuCollapse.classList.contains('show')) {
            bootstrap.Collapse.getInstance(menuCollapse).hide();
        }
    });
});

const form = document.getElementById('bookingForm');
const alertBox = document.getElementById('formAlert');

form.addEventListener('submit', function (event) {
    event.preventDefault();

    if (!form.checkValidity()) {
        form.classList.add('was-validated');
        alertBox.classList.add('d-none');
    } else {
        form.classList.remove('was-validated');
        form.reset();
        alertBox.classList.remove('d-none');
    }
});