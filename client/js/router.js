window.Router = (() => {
  const routes = {
    '/': '/pages/home.html',
    '/premium': '/pages/premium.html',
    '/jasa': '/pages/jasa.html',
    '/dashboard': '/pages/dashboard.html',
    '/admin': '/pages/admin.html'
  };

  function normalize(hash) {
    const path = hash.replace('#', '') || '/';
    return routes[path] ? path : '/';
  }

  async function load(path) {
    const pagePath = routes[path] || routes['/'];
    const response = await fetch(pagePath);
    const html = await response.text();
    return { path, html };
  }

  return {
    routes,
    normalize,
    load
  };
})();
