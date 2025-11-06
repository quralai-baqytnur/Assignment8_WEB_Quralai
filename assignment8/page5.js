$(document).ready(function () {
  $("#openLoginLink").click(function (e) {
    e.preventDefault();
    var loginModal = new bootstrap.Modal(document.getElementById("loginModal"));
    loginModal.show();
  });

  $("#openSignupLink").click(function (e) {
    e.preventDefault();
    var modal = bootstrap.Modal.getInstance(document.getElementById("loginModal"));
    modal.hide();
    $("html, body").animate({ scrollTop: $(".signup-box").offset().top }, 600);
  });
});

document.addEventListener('DOMContentLoaded', function () {
  var form = document.getElementById('signupForm');

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var name = document.getElementById('name');
    var email = document.getElementById('email');
    var password = document.getElementById('password');

    var nameError = document.createElement('p');
    var emailError = document.createElement('p');
    var passError = document.createElement('p');

    nameError.style.color = 'red';
    emailError.style.color = 'red';
    passError.style.color = 'red';

    document.querySelectorAll('.error-msg').forEach(function (msg) {
      msg.remove();
    });

    var good = true;

    if (name.value.trim() === '') {
      nameError.textContent = 'Please enter your name';
      nameError.classList.add('error-msg');
      name.after(nameError);
      good = false;
    }

    if (email.value.trim() === '' || !email.value.includes('@')) {
      emailError.textContent = 'Please enter a valid email';
      emailError.classList.add('error-msg');
      email.after(emailError);
      good = false;
    }

    if (password.value.length < 6) {
      passError.textContent = 'Password too short';
      passError.classList.add('error-msg');
      password.after(passError);
      good = false;
    }

    if (good) {
      alert('Account created!');
      form.reset();
    }
  });
});

document.addEventListener('DOMContentLoaded', function () {
  var loginForm = document.getElementById('loginForm');

  loginForm.addEventListener('submit', function (e) {
    e.preventDefault();

    var email = document.getElementById('loginEmail');
    var password = document.getElementById('loginPassword');

    var emailError = document.createElement('p');
    var passError = document.createElement('p');

    emailError.style.color = 'red';
    passError.style.color = 'red';

    document.querySelectorAll('.login-error').forEach(function (msg) {
      msg.remove();
    });

    var good = true;

    if (email.value.trim() === '' || !email.value.includes('@')) {
      emailError.textContent = 'Please enter a valid email';
      emailError.classList.add('login-error');
      email.after(emailError);
      good = false;
    }

    if (password.value.length < 6) {
      passError.textContent = 'Password must be at least 6 characters';
      passError.classList.add('login-error');
      password.after(passError);
      good = false;
    }

    if (good) {
      alert('Login successful!');
      loginForm.reset();
      var modal = bootstrap.Modal.getInstance(document.getElementById('loginModal'));
      modal.hide();
    }
  });
});
