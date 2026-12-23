/**
 * API Service for MGM Property Suite
 * Communicates with Laravel backend (/api or full API URL)
 */

const BASE_URL = import.meta.env.VITE_API_URL || '/api';

async function request(endpoint, options = {}) {
  const url = `${BASE_URL}${endpoint}`;
  const headers = {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  try {
    const response = await fetch(url, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `API error ${response.status}: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.warn(`[API Error: ${endpoint}]`, error.message);
    throw error;
  }
}

export const api = {
  // System & Health
  checkHealth: () => request('/health'),
  getDashboardSummary: () => request('/dashboard/summary'),

  // Rooms
  getRooms: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/rooms${query ? `?${query}` : ''}`);
  },
  createRoom: (roomData) => request('/rooms', { method: 'POST', body: JSON.stringify(roomData) }),
  updateRoom: (id, roomData) => request(`/rooms/${id}`, { method: 'PUT', body: JSON.stringify(roomData) }),
  deleteRoom: (id) => request(`/rooms/${id}`, { method: 'DELETE' }),
  checkoutRoom: (id) => request(`/rooms/${id}/checkout`, { method: 'POST' }),
  toggleMaintenance: (id, notes = '') => request(`/rooms/${id}/toggle-maintenance`, { method: 'POST', body: JSON.stringify({ notes }) }),

  // Reservations
  getReservations: () => request('/reservations'),
  createReservation: (data) => request('/reservations', { method: 'POST', body: JSON.stringify(data) }),
  updateReservation: (id, data) => request(`/reservations/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteReservation: (id) => request(`/reservations/${id}`, { method: 'DELETE' }),

  // Activity Logs
  getLogs: () => request('/logs'),
  createLog: (logData) => request('/logs', { method: 'POST', body: JSON.stringify(logData) }),

  // Restaurant Tables
  getTables: () => request('/tables'),
  createTable: (tableData) => request('/tables', { method: 'POST', body: JSON.stringify(tableData) }),
  updateTable: (id, tableData) => request(`/tables/${id}`, { method: 'PUT', body: JSON.stringify(tableData) }),
  settleTable: (id) => request(`/tables/${id}/settle`, { method: 'POST' }),
  voidTable: (id, data) => request(`/tables/${id}/void`, { method: 'POST', body: JSON.stringify(data) }),

  // Menu Items
  getMenuItems: () => request('/menu-items'),
  createMenuItem: (data) => request('/menu-items', { method: 'POST', body: JSON.stringify(data) }),
  updateMenuItem: (id, data) => request(`/menu-items/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteMenuItem: (id) => request(`/menu-items/${id}`, { method: 'DELETE' }),

  // Orders & Kitchen
  getOrders: () => request('/orders'),
  createOrder: (orderData) => request('/orders', { method: 'POST', body: JSON.stringify(orderData) }),
  updateOrderStatus: (id, status) => request(`/orders/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),
  getKitchenCards: () => request('/kitchen-cards'),
  getVoidLogs: () => request('/void-logs'),

  // Inventory
  getInventory: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/inventory${query ? `?${query}` : ''}`);
  },
  createInventoryItem: (data) => request('/inventory', { method: 'POST', body: JSON.stringify(data) }),
  updateInventoryItem: (id, data) => request(`/inventory/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  adjustStock: (id, delta) => request(`/inventory/${id}/adjust`, { method: 'POST', body: JSON.stringify({ delta }) }),
  deleteInventoryItem: (id) => request(`/inventory/${id}`, { method: 'DELETE' }),

  // Staff
  getStaff: () => request('/staff'),
  createStaff: (data) => request('/staff', { method: 'POST', body: JSON.stringify(data) }),
  updateStaff: (id, data) => request(`/staff/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteStaff: (id) => request(`/staff/${id}`, { method: 'DELETE' }),

  // Customers
  getCustomers: () => request('/customers'),
  createCustomer: (data) => request('/customers', { method: 'POST', body: JSON.stringify(data) }),
  updateCustomer: (id, data) => request(`/customers/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteCustomer: (id) => request(`/customers/${id}`, { method: 'DELETE' }),

  // Expenses & Accounting
  getExpenses: () => request('/expenses'),
  createExpense: (data) => request('/expenses', { method: 'POST', body: JSON.stringify(data) }),
  deleteExpense: (id) => request(`/expenses/${id}`, { method: 'DELETE' }),

  // Settings
  getSettings: () => request('/settings'),
  updateSettings: (settingsData) => request('/settings', { method: 'PUT', body: JSON.stringify(settingsData) }),
};

export default api;
