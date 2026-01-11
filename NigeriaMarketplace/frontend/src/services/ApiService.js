import axios from 'axios';

class ApiService {
  constructor() {
    // Base URL for the API - in production, this would be your backend URL
    this.api = axios.create({
      baseURL: process.env.REACT_APP_API_URL || 'http://localhost:8080/api',
      headers: {
        'Content-Type': 'application/json',
      }
    });

    // Add request interceptor to include token in headers
    this.api.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Add response interceptor to handle errors globally
    this.api.interceptors.response.use(
      (response) => {
        return response;
      },
      (error) => {
        if (error.response?.status === 401) {
          // Token might be expired, redirect to login
          localStorage.removeItem('token');
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  // Authentication endpoints
  login(credentials) {
    return this.api.post('/auth/signin', credentials);
  }

  register(userData) {
    return this.api.post('/auth/signup', userData);
  }

  // Product endpoints
  getProducts(params = {}) {
    return this.api.get('/products', { params });
  }

  getProduct(id) {
    return this.api.get(`/products/${id}`);
  }

  searchProducts(query, params = {}) {
    return this.api.get(`/products/search?q=${query}`, { params });
  }

  getFeaturedProducts() {
    return this.api.get('/products/featured');
  }

  // Category endpoints
  getCategories() {
    return this.api.get('/categories');
  }

  getCategory(id) {
    return this.api.get(`/categories/${id}`);
  }

  // Cart endpoints
  getCart() {
    return this.api.get('/cart');
  }

  addToCart(item) {
    return this.api.post('/cart', item);
  }

  updateCartItem(id, data) {
    return this.api.put(`/cart/${id}`, data);
  }

  removeFromCart(id) {
    return this.api.delete(`/cart/${id}`);
  }

  clearCart() {
    return this.api.delete('/cart');
  }

  // Order endpoints
  getOrders(params = {}) {
    return this.api.get('/orders', { params });
  }

  getOrder(id) {
    return this.api.get(`/orders/${id}`);
  }

  createOrder(orderData) {
    return this.api.post('/orders', orderData);
  }

  // User endpoints
  getProfile() {
    return this.api.get('/user/profile');
  }

  updateProfile(userData) {
    return this.api.put('/user/profile', userData);
  }

  // Admin endpoints
  getDashboardStats() {
    return this.api.get('/admin/dashboard-stats');
  }

  getUsers(params = {}) {
    return this.api.get('/admin/users', { params });
  }

  getUser(id) {
    return this.api.get(`/admin/users/${id}`);
  }

  updateUser(id, userData) {
    return this.api.put(`/admin/users/${id}`, userData);
  }

  deleteUser(id) {
    return this.api.delete(`/admin/users/${id}`);
  }

  getAdminProducts(params = {}) {
    return this.api.get('/admin/products', { params });
  }

  getAdminProduct(id) {
    return this.api.get(`/admin/products/${id}`);
  }

  createProduct(productData) {
    return this.api.post('/admin/products', productData);
  }

  updateProduct(id, productData) {
    return this.api.put(`/admin/products/${id}`, productData);
  }

  deleteProduct(id) {
    return this.api.delete(`/admin/products/${id}`);
  }

  getAdminOrders(params = {}) {
    return this.api.get('/admin/orders', { params });
  }

  getAdminOrder(id) {
    return this.api.get(`/admin/orders/${id}`);
  }

  updateOrderStatus(id, statusData) {
    return this.api.put(`/admin/orders/${id}/status`, statusData);
  }

  getAddresses() {
    return this.api.get('/addresses');
  }
}

export default new ApiService();