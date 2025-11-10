
document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('loginForm');
  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');
  const togglePassword = document.getElementById('togglePassword');
  const rememberCheckbox = document.getElementById('remember');
  const loginBtn = document.querySelector('.btn-login');
  const waBtn = document.getElementById('waLogin');

  togglePassword.addEventListener('click', () => {
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);
    togglePassword.classList.toggle('fa-eye');
    togglePassword.classList.toggle('fa-eye-slash');
  });

  if (localStorage.getItem('qibal_remember') === 'true') {
    const savedEmail = localStorage.getItem('qibal_user');
    if (savedEmail) {
      emailInput.value = savedEmail;
      rememberCheckbox.checked = true;
    }
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const remember = rememberCheckbox.checked;

    if (!email || !password) {
      alert('Email dan kata sandi wajib diisi!');
      return;
    }

    loginBtn.classList.add('loading');
    loginBtn.disabled = true;

    setTimeout(() => {

      if (remember) {
        localStorage.setItem('qibal_user', email);
        localStorage.setItem('qibal_remember', 'true');
      } else {
        localStorage.removeItem('qibal_user');
        localStorage.removeItem('qibal_remember');
      }
      

      loginBtn.classList.remove('loading');
      loginBtn.disabled = false;

      window.location.href = 'home.html'; 
    }, 1600);
  });

  });
