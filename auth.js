/**
 * Sistema de autenticação demonstrativo (LocalStorage)
 * Tudo em Linha - uso apenas educativo/demonstrativo
 */
const AUTH_KEYS = { users: 'tudoemlinha_users', current: 'tudoemlinha_currentUser' };

function getUsers() {
  try {
    const data = localStorage.getItem(AUTH_KEYS.users);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(AUTH_KEYS.users, JSON.stringify(users));
}

function getCurrentUser() {
  try {
    const data = localStorage.getItem(AUTH_KEYS.current);
    return data ? JSON.parse(data) : null;
  } catch (e) {
    return null;
  }
}

function setCurrentUser(user) {
  if (user) localStorage.setItem(AUTH_KEYS.current, JSON.stringify(user));
  else localStorage.removeItem(AUTH_KEYS.current);
}

function register(name, email, password) {
  const users = getUsers();
  if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
    return { ok: false, msg: 'Já existe uma conta com este email.' };
  }
  const id = Date.now().toString(36) + Math.random().toString(36).slice(2);
  users.push({ id, name, email: email.trim(), password });
  saveUsers(users);
  setCurrentUser({ id, name, email: email.trim() });
  return { ok: true };
}

function login(email, password) {
  const users = getUsers();
  const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
  if (!user) return { ok: false, msg: 'Email ou palavra-passe incorretos.' };
  setCurrentUser({ id: user.id, name: user.name, email: user.email });
  return { ok: true };
}

function logout() {
  setCurrentUser(null);
}

function updateNavbarAuth() {
  var containers = [document.getElementById('navAuth'), document.getElementById('mobileNavAuth')].filter(Boolean);
  if (containers.length === 0) return;
  var user = getCurrentUser();
  var html;
  if (user) {
    html = '<div class="nav-user-dropdown">' +
      '<button type="button" class="nav-login-btn nav-user-trigger" aria-expanded="false" aria-haspopup="true">' + user.name + ' <i class="fas fa-chevron-down"></i></button>' +
      '<div class="nav-user-menu">' +
      '<a href="#" class="nav-user-menu-item nav-logout-link"><i class="fas fa-sign-out-alt"></i> Sair</a>' +
      '</div></div>';
  } else {
    html = '<button type="button" class="nav-login-btn" data-auth-modal="login">Login</button>';
  }
  containers.forEach(function(container) {
    container.innerHTML = html;
  });
  if (user) {
    document.querySelectorAll('.nav-user-trigger').forEach(function(trigger) {
      var menu = trigger.nextElementSibling;
      if (menu && menu.classList.contains('nav-user-menu')) {
        trigger.addEventListener('click', function(e) { e.stopPropagation(); menu.classList.toggle('open'); trigger.setAttribute('aria-expanded', menu.classList.contains('open')); });
      }
    });
    document.addEventListener('click', function() {
      document.querySelectorAll('.nav-user-menu.open').forEach(function(m) { m.classList.remove('open'); });
      document.querySelectorAll('.nav-user-trigger').forEach(function(t) { t.setAttribute('aria-expanded', 'false'); });
    });
    document.querySelectorAll('.nav-logout-link').forEach(function(logoutBtn) {
      logoutBtn.addEventListener('click', function(e) {
        e.preventDefault();
        logout();
        document.querySelectorAll('.nav-user-menu').forEach(function(m) { m.classList.remove('open'); });
        window.location.href = 'index.html';
      });
    });
  }
}

function openAuthModal(panel) {
  var modal = document.getElementById('authModal');
  if (!modal) return;
  var loginPanel = document.getElementById('authModalLogin');
  var registerPanel = document.getElementById('authModalRegister');
  if (loginPanel) loginPanel.classList.toggle('hidden', panel !== 'login');
  if (registerPanel) registerPanel.classList.toggle('hidden', panel !== 'register');
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  var errLogin = document.getElementById('authLoginError');
  var errReg = document.getElementById('authRegisterError');
  if (errLogin) { errLogin.classList.add('hidden'); errLogin.textContent = ''; }
  if (errReg) { errReg.classList.add('hidden'); errReg.textContent = ''; }
}

function closeAuthModal() {
  var modal = document.getElementById('authModal');
  if (modal) modal.classList.add('hidden');
  document.body.style.overflow = '';
}

function initAuthModal() {
  var modal = document.getElementById('authModal');
  if (!modal) return;
  var overlay = modal.querySelector('.auth-modal-overlay');
  var closeBtn = modal.querySelector('.auth-modal-close');
  if (overlay) overlay.addEventListener('click', closeAuthModal);
  if (closeBtn) closeBtn.addEventListener('click', closeAuthModal);
  document.querySelectorAll('[data-auth-modal]').forEach(function(link) {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      openAuthModal(this.getAttribute('data-auth-modal'));
    });
  });
  var showReg = document.getElementById('authShowRegister');
  var showLogin = document.getElementById('authShowLogin');
  if (showReg) showReg.addEventListener('click', function(e) { e.preventDefault(); openAuthModal('register'); });
  if (showLogin) showLogin.addEventListener('click', function(e) { e.preventDefault(); openAuthModal('login'); });
  var loginForm = document.getElementById('authLoginForm');
  if (loginForm) loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    var email = document.getElementById('authLoginEmail').value;
    var password = document.getElementById('authLoginPassword').value;
    var errEl = document.getElementById('authLoginError');
    var r = login(email, password);
    if (r.ok) {
      closeAuthModal();
      updateNavbarAuth();
    } else {
      errEl.textContent = r.msg;
      errEl.classList.remove('hidden');
    }
  });
  var regForm = document.getElementById('authRegisterForm');
  if (regForm) regForm.addEventListener('submit', function(e) {
    e.preventDefault();
    var name = document.getElementById('authRegName').value.trim();
    var email = document.getElementById('authRegEmail').value.trim();
    var password = document.getElementById('authRegPassword').value;
    var errEl = document.getElementById('authRegisterError');
    var r = register(name, email, password);
    if (r.ok) {
      closeAuthModal();
      updateNavbarAuth();
    } else {
      errEl.textContent = r.msg;
      errEl.classList.remove('hidden');
    }
  });
}
