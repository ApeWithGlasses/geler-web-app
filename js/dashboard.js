Auth.requireAuth();

const session = Auth.getSession();

document.getElementById('welcome-name').textContent = session.name;
document.getElementById('dashboard-user-name').textContent = session.name;

document.getElementById('logout-btn').addEventListener('click', () => {
  Auth.clearSession();
  window.location.href = 'login.html';
});

document.getElementById('report-btn').addEventListener('click', () => {
  const msg = document.getElementById('report-msg');
  msg.classList.remove('hidden');
  setTimeout(() => msg.classList.add('hidden'), 3000);
});
