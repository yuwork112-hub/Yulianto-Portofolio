// Hamburger 
const hamburger = document.querySelector('#hamburger');
const navMenu = document.querySelector('#nav-menu');

hamburger.addEventListener('click', function() {
    hamburger.classList.toggle('hamburger-active');
    navMenu.classList.toggle('hidden');
});

//navbar.fixed
window.onscroll = function() {
    const header = document.querySelector('header');
    const fixedNav = header.offsetTop;

    if (window.pageYOffset > fixedNav) {
        header.classList.add('navbar-fixed');
    } else {
        header.classList.remove('navbar-fixed');
    }
};

//EmailJS
emailjs.init('AQC9ldu0HOWZ_cmbK');

//DOMContentLoaded
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById('contact-form');

  if (!form) {
    console.error('Form dengan id "contact-form" tidak ditemukan!');
    return;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    emailjs.sendForm('Yulianto11', 'Yulianto12', this)
      .then(() => {
        alert('Already sent');
        form.reset();
      }, (error) => {
        alert('Failed Sent: ' + JSON.stringify(error));
      });
  });
});

