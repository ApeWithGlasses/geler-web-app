const Auth = {
  USERS_KEY: 'geler_users',
  SESSION_KEY: 'geler_session',

  getUsers() {
    const stored = localStorage.getItem(this.USERS_KEY);
    if (stored) return JSON.parse(stored);
    return [{ name: 'Juan Pérez', email: 'juan@ejemplo.com', password: '123456' }];
  },

  saveUsers(users) {
    localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
  },

  getSession() {
    return JSON.parse(localStorage.getItem(this.SESSION_KEY) || 'null');
  },

  setSession(user) {
    localStorage.setItem(this.SESSION_KEY, JSON.stringify(user));
  },

  clearSession() {
    localStorage.removeItem(this.SESSION_KEY);
  },

  requireAuth(redirectTo = 'login.html') {
    if (!this.getSession()) {
      window.location.href = redirectTo;
    }
  },

  redirectIfAuthenticated(redirectTo = 'dashboard.html') {
    if (this.getSession()) {
      window.location.href = redirectTo;
    }
  }
};
