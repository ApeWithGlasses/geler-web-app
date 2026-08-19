if (Auth.getSession()) {
  window.location.href = 'pages/dashboard.html';
} else {
  window.location.href = 'pages/login.html';
}
