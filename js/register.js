Auth.redirectIfAuthenticated();

document.getElementById('register-form').addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('register-name').value.trim();
  const email = document.getElementById('register-email').value.trim();
  const password = document.getElementById('register-password').value;
  const confirm = document.getElementById('register-password-confirm').value;
  const errorEl = document.getElementById('register-error');

  if (password !== confirm) {
    errorEl.textContent = 'Las contraseñas no coinciden.';
    errorEl.classList.remove('hidden');
    return;
  }

  const users = Auth.getUsers();
  if (users.some((u) => u.email === email)) {
    errorEl.textContent = 'Este correo ya está registrado.';
    errorEl.classList.remove('hidden');
    return;
  }

  users.push({ name, email, password });
  Auth.saveUsers(users);
  errorEl.classList.add('hidden');

  sessionStorage.setItem('geler_registered_email', email);
  window.location.href = 'login.html';
});
