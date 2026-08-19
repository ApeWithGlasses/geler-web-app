Auth.redirectIfAuthenticated();

const registeredEmail = sessionStorage.getItem('geler_registered_email');
if (registeredEmail) {
  document.getElementById('login-email').value = registeredEmail;
  sessionStorage.removeItem('geler_registered_email');
}

document.getElementById('login-form').addEventListener('submit', (e) => {
  e.preventDefault();

  const email = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value;
  const errorEl = document.getElementById('login-error');

  const user = Auth.getUsers().find((u) => u.email === email && u.password === password);

  if (!user) {
    errorEl.textContent = 'Correo o contraseña incorrectos.';
    errorEl.classList.remove('hidden');
    return;
  }

  errorEl.classList.add('hidden');
  Auth.setSession({ name: user.name, email: user.email });
  window.location.href = 'dashboard.html';
});
