window.Components = (() => {
  const navItems = [
    { path: '/', label: 'Home', icon: '⌂' },
    { path: '/premium', label: 'Premium', icon: '◆' },
    { path: '/jasa', label: 'Jasa', icon: '✦' },
    { path: '/dashboard', label: 'Dashboard', icon: '☻' },
    { path: '/admin', label: 'Admin', icon: '⚙' }
  ];

  const waNumber = '6285169307731';
  const danaNumber = '08516930771';

  function topbar() {
    return `
      <div class="brand">
        <h1>Z<span>ALL</span>STORE DIGITAL HUB</h1>
        <p>Marketplace digital premium & creative service studio.</p>
      </div>
      <div class="inline-actions">
        <div class="status-pill">⚡ SPA Vanilla Experience</div>
        <div class="status-pill">🔐 Node + Express + JSON</div>
      </div>
    `;
  }

  function bottomNav(currentPath) {
    return navItems.map((item) => `
      <a href="#${item.path}" class="nav-item ${currentPath === item.path ? 'active' : ''}" data-link>
        <span class="nav-icon">${item.icon}</span>
        <span>${item.label}</span>
      </a>
    `).join('');
  }

  function currency(value) {
    return Number(value || 0).toLocaleString('id-ID');
  }

  function statusBadge(status) {
    return status === 'tersedia'
      ? '<span class="badge success">Tersedia</span>'
      : '<span class="badge danger">Habis</span>';
  }

  function orderLink(product) {
    const message = `Halo admin, saya ingin memesan:\n\nProduk: ${product.name}\nHarga: Rp ${currency(product.price)}\nStatus: ${product.status}\n\nSaya akan melakukan pembayaran terlebih dahulu melalui DANA ke nomor: ${danaNumber}\n\nSetelah transfer, saya akan mengirim bukti pembayaran ke nomor ini.`;
    return `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
  }

  function productCard(product) {
    return `
      <article class="card page-enter">
        <div class="meta-row">
          <div class="tag">${product.category}</div>
          ${statusBadge(product.status)}
        </div>
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="price">Rp ${currency(product.price)}</div>
        <div class="card-footer">
          <span class="stock">Stok: ${product.stock}</span>
          <a class="btn btn-primary" href="${orderLink(product)}" target="_blank" rel="noopener noreferrer">Order via WhatsApp</a>
        </div>
      </article>
    `;
  }

  function serviceCard(service) {
    return `
      <article class="card floating page-enter">
        <div class="service-icon">${service.icon}</div>
        <h3>${service.title}</h3>
        <p>${service.description}</p>
        <div class="meta-row">
          <span class="tag">${service.level}</span>
          <span class="price">${service.price}</span>
        </div>
      </article>
    `;
  }

  return {
    topbar,
    bottomNav,
    productCard,
    serviceCard,
    currency,
    statusBadge,
    orderLink,
    waNumber,
    danaNumber
  };
})();
