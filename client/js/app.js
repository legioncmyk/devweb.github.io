window.App = (() => {
  const state = {
    products: [],
    users: [],
    currentPath: '/',
    currentUser: JSON.parse(localStorage.getItem('zallstore_user') || 'null'),
    adminLoggedIn: sessionStorage.getItem('zallstore_admin') === 'true'
  };

  const services = [
    { icon: '🎬', title: 'Editing Video Cinematic', description: 'Color grading premium, transisi dinamis, sound design, dan output siap upload.', level: 'Best Seller', price: 'Mulai Rp 350.000' },
    { icon: '📸', title: 'Foto Produk Profesional', description: 'Foto clean, lighting commercial, retouch detail untuk katalog dan marketplace.', level: 'Studio Grade', price: 'Mulai Rp 250.000' },
    { icon: '📱', title: 'Konten Sosial Media', description: 'Produksi short-form video, desain carousel, dan strategi visual yang engaging.', level: 'Growth Pack', price: 'Mulai Rp 500.000' }
  ];

  async function init() {
    renderShell();
    await hydrateData();
    hideLoader();
    window.addEventListener('hashchange', renderRoute);
    document.addEventListener('submit', handleSubmit);
    document.addEventListener('click', handleClick);
    document.addEventListener('change', handleChange);
    document.addEventListener('input', handleInput);
    await renderRoute();
  }

  function renderShell() {
    document.getElementById('topbar').innerHTML = Components.topbar();
  }

  async function hydrateData() {
    const [products, users] = await Promise.all([API.getProducts(), API.getUsers()]);
    state.products = products;
    state.users = users;
  }

  function hideLoader() {
    setTimeout(() => document.getElementById('loading-screen').classList.add('hidden'), 700);
  }

  async function renderRoute() {
    const path = Router.normalize(window.location.hash);
    state.currentPath = path;
    const { html } = await Router.load(path);
    document.getElementById('app').innerHTML = html;
    document.getElementById('bottom-nav').innerHTML = Components.bottomNav(path);
    await renderPage(path);
  }

  async function renderPage(path) {
    const app = document.getElementById('app');
    app.classList.remove('page-enter');
    void app.offsetWidth;
    app.classList.add('page-enter');

    if (path === '/') renderHome();
    if (path === '/premium') renderPremium();
    if (path === '/jasa') renderJasa();
    if (path === '/dashboard') renderDashboard();
    if (path === '/admin') renderAdmin();
  }

  function renderHome() {
    const promoTarget = document.getElementById('promo-slider');
    const highlightTarget = document.getElementById('service-highlight');
    if (promoTarget) {
      promoTarget.innerHTML = state.products.slice(0, 5).map((product) => `
        <article class="card promo-card">
          <div class="tag">${product.category}</div>
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          <div class="meta-row">
            <span class="price">Rp ${Components.currency(product.price)}</span>
            ${Components.statusBadge(product.status)}
          </div>
        </article>
      `).join('');
    }

    if (highlightTarget) {
      highlightTarget.innerHTML = services.map(Components.serviceCard).join('');
    }

    const stats = {
      productCount: state.products.length,
      availableCount: state.products.filter((item) => item.status === 'tersedia').length,
      serviceCount: services.length,
      userCount: state.users.length
    };

    document.getElementById('hero-stats').innerHTML = `
      <div class="stat-chip">🛍 ${stats.productCount}+ produk digital</div>
      <div class="stat-chip">✅ ${stats.availableCount} ready stock</div>
      <div class="stat-chip">🎥 ${stats.serviceCount} creative services</div>
      <div class="stat-chip">👥 ${stats.userCount} member aktif</div>
    `;
  }

  function renderPremium() {
    const target = document.getElementById('premium-list');
    if (target) {
      target.innerHTML = state.products.map(Components.productCard).join('');
    }
  }

  function renderJasa() {
    const target = document.getElementById('jasa-list');
    if (target) {
      target.innerHTML = services.map(Components.serviceCard).join('');
    }
  }

  function renderDashboard() {
    const loggedSection = document.getElementById('dashboard-user-data');
    const guestSection = document.getElementById('dashboard-auth');
    if (!loggedSection || !guestSection) return;

    if (state.currentUser) {
      guestSection.classList.add('hidden');
      loggedSection.classList.remove('hidden');
      loggedSection.innerHTML = `
        <div class="grid cols-2">
          <div class="card">
            <div class="tag">User Profile</div>
            <h3>${state.currentUser.name}</h3>
            <p>${state.currentUser.email}</p>
            <div class="notice">Akun ini tersimpan menggunakan <strong>localStorage</strong> dan tervalidasi dari API backend JSON.</div>
          </div>
          <div class="card">
            <div class="tag">Benefit Member</div>
            <ul>
              <li>Akses riwayat produk unggulan.</li>
              <li>Prioritas respon order premium.</li>
              <li>Konsultasi jasa visual dan konten.</li>
            </ul>
            <button class="btn btn-primary" data-action="logout-user">Logout</button>
          </div>
        </div>
      `;
    } else {
      guestSection.classList.remove('hidden');
      loggedSection.classList.add('hidden');
    }
  }

  function renderAdmin() {
    const authPanel = document.getElementById('admin-auth');
    const dashboard = document.getElementById('admin-dashboard');
    if (!authPanel || !dashboard) return;

    if (!state.adminLoggedIn) {
      authPanel.classList.remove('hidden');
      dashboard.classList.add('hidden');
      return;
    }

    authPanel.classList.add('hidden');
    dashboard.classList.remove('hidden');

    document.getElementById('admin-stats').innerHTML = `
      <article class="card kpi-card"><div class="service-icon">🧾</div><h4>Total Produk</h4><div class="kpi-value">${state.products.length}</div></article>
      <article class="card kpi-card"><div class="service-icon">📦</div><h4>Total Stok</h4><div class="kpi-value">${state.products.reduce((a, b) => a + Number(b.stock), 0)}</div></article>
      <article class="card kpi-card"><div class="service-icon">✅</div><h4>Ready</h4><div class="kpi-value">${state.products.filter(p => p.status === 'tersedia').length}</div></article>
      <article class="card kpi-card"><div class="service-icon">⛔</div><h4>Habis</h4><div class="kpi-value">${state.products.filter(p => p.status === 'habis').length}</div></article>
    `;

    document.getElementById('admin-products-table').innerHTML = state.products.map((product) => `
      <tr>
        <td>${product.id}</td>
        <td>${product.name}</td>
        <td>${product.category}</td>
        <td><input class="inline-edit" type="number" min="0" value="${product.price}" data-field="price" data-id="${product.id}" /></td>
        <td><input class="inline-edit" type="number" min="0" value="${product.stock}" data-field="stock" data-id="${product.id}" /></td>
        <td>
          <select class="inline-edit" data-field="status" data-id="${product.id}">
            <option value="tersedia" ${product.status === 'tersedia' ? 'selected' : ''}>tersedia</option>
            <option value="habis" ${product.status === 'habis' ? 'selected' : ''}>habis</option>
          </select>
        </td>
        <td>
          <button class="btn" data-action="delete-product" data-id="${product.id}">Hapus</button>
        </td>
      </tr>
    `).join('');
  }

  async function handleSubmit(event) {
    const form = event.target;
    if (form.matches('#user-login-form')) {
      event.preventDefault();
      const payload = Object.fromEntries(new FormData(form).entries());
      try {
        const user = await API.loginUser(payload);
        state.currentUser = user;
        localStorage.setItem('zallstore_user', JSON.stringify(user));
        renderDashboard();
      } catch (error) {
        alert(error.message);
      }
    }

    if (form.matches('#admin-login-form')) {
      event.preventDefault();
      const payload = Object.fromEntries(new FormData(form).entries());
      if (payload.username === 'admin' && payload.password === 'zallstore123') {
        state.adminLoggedIn = true;
        sessionStorage.setItem('zallstore_admin', 'true');
        renderAdmin();
      } else {
        alert('Login admin gagal. Gunakan kredensial yang benar.');
      }
    }

    if (form.matches('#product-form')) {
      event.preventDefault();
      const payload = Object.fromEntries(new FormData(form).entries());
      payload.price = Number(payload.price);
      payload.stock = Number(payload.stock);
      try {
        await API.createProduct(payload);
        await hydrateData();
        renderAdmin();
        renderPremium();
        form.reset();
      } catch (error) {
        alert(error.message);
      }
    }
  }

  async function handleClick(event) {
    const target = event.target.closest('[data-action]');
    if (!target) return;

    const action = target.dataset.action;
    if (action === 'logout-user') {
      localStorage.removeItem('zallstore_user');
      state.currentUser = null;
      renderDashboard();
    }

    if (action === 'logout-admin') {
      sessionStorage.removeItem('zallstore_admin');
      state.adminLoggedIn = false;
      renderAdmin();
    }

    if (action === 'delete-product') {
      const { id } = target.dataset;
      if (!window.confirm('Hapus produk ini?')) return;
      await API.deleteProduct(id);
      await hydrateData();
      renderAdmin();
      renderPremium();
      renderHome();
    }
  }

  async function handleChange(event) {
    const input = event.target;
    if (!input.matches('[data-field]')) return;
    const { id, field } = input.dataset;
    const current = state.products.find((product) => String(product.id) === String(id));
    if (!current) return;

    const value = field === 'status' ? input.value : Number(input.value);
    const payload = { ...current, [field]: value };
    await API.updateProduct(id, payload);
    await hydrateData();
    renderAdmin();
    renderPremium();
    renderHome();
  }

  function handleInput(event) {
    if (event.target.matches('#hero-cta-premium')) {
      window.location.hash = '#/premium';
    }
  }

  return { init };
})();

document.addEventListener('DOMContentLoaded', () => window.App.init());
