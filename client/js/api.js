window.API = (() => {
  const jsonHeaders = { 'Content-Type': 'application/json' };

  async function request(path, options = {}) {
    const response = await fetch(path, options);
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(data.message || 'Terjadi kesalahan pada server.');
    }
    return data;
  }

  return {
    getProducts() {
      return request('/products');
    },
    createProduct(payload) {
      return request('/products', {
        method: 'POST',
        headers: jsonHeaders,
        body: JSON.stringify(payload)
      });
    },
    updateProduct(id, payload) {
      return request(`/products/${id}`, {
        method: 'PUT',
        headers: jsonHeaders,
        body: JSON.stringify(payload)
      });
    },
    deleteProduct(id) {
      return request(`/products/${id}`, {
        method: 'DELETE'
      });
    },
    getUsers() {
      return request('/users');
    },
    loginUser(payload) {
      return request('/users/login', {
        method: 'POST',
        headers: jsonHeaders,
        body: JSON.stringify(payload)
      });
    }
  };
})();
