const PRIMARY_API_BASE = '/api';
const FALLBACK_API_BASES = ['http://127.0.0.1:8000/api', 'http://localhost:8000/api'];

function getAuthHeader() {
  const token = localStorage.getItem('smartpark_token');
  return token ? { 'Authorization': `Bearer ${token}` } : {};
}

async function tryFetch(url, options, headers) {
  const response = await fetch(url, { ...options, headers });
  return response;
}

async function request(endpoint, options = {}) {
  const headers = {
    ...getAuthHeader(),
    ...options.headers,
  };

  if (options.body && !(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
    options.body = JSON.stringify(options.body);
  }

  const basesToTry = [PRIMARY_API_BASE, ...FALLBACK_API_BASES];
  let lastError = null;

  for (const base of basesToTry) {
    const url = `${base}${endpoint}`;
    try {
      const response = await tryFetch(url, options, headers);

      if (response.status === 401 && endpoint !== '/auth/login') {
        localStorage.removeItem('smartpark_token');
        localStorage.removeItem('smartpark_user');
      }

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        const errorMsg = data?.detail || data?.message || `Error ${response.status}: Request failed`;
        throw new Error(errorMsg);
      }

      return data;
    } catch (err) {
      lastError = err;
      // If it's a 4xx error (e.g. invalid credentials or not found), don't retry other hosts
      if (err.message && !err.message.includes('Failed to fetch') && !err.message.includes('NetworkError') && !err.message.includes('Load failed')) {
        throw err;
      }
      console.warn(`API attempt on ${url} failed, trying next fallback:`, err.message);
    }
  }

  console.error(`All API endpoints failed for ${endpoint}:`, lastError);
  throw lastError || new Error('Failed to connect to backend server. Please ensure backend is running.');
}

export const api = {
  // Auth
  login: (email, password) => 
    request('/auth/login', { method: 'POST', body: { email, password } }),
  
  register: (fullName, email, password, phone) => 
    request('/auth/register', { method: 'POST', body: { full_name: fullName, email, password, phone } }),
  
  getMe: () => 
    request('/auth/me', { method: 'GET' }),

  // Parking Slots
  getSlots: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/parking/slots${query ? `?${query}` : ''}`, { method: 'GET' });
  },

  getSlot: (id) => 
    request(`/parking/slots/${id}`, { method: 'GET' }),

  createSlot: (data) => 
    request('/parking/slots', { method: 'POST', body: data }),

  updateSlot: (id, data) => 
    request(`/parking/slots/${id}`, { method: 'PUT', body: data }),

  // Bookings
  getBookings: (status) => {
    const query = status ? `?status=${status}` : '';
    return request(`/bookings${query}`, { method: 'GET' });
  },

  getBooking: (id) => 
    request(`/bookings/${id}`, { method: 'GET' }),

  createBooking: (bookingData) => 
    request('/bookings', { method: 'POST', body: bookingData }),

  cancelBooking: (id) => 
    request(`/bookings/${id}/cancel`, { method: 'PUT' }),

  // AI Parking Analysis
  getAiSamples: () => 
    request('/ai/samples', { method: 'GET' }),

  analyzeAi: (formData) => 
    request('/ai/analyze', { method: 'POST', body: formData }),

  getAiHistory: (limit = 10) => 
    request(`/ai/history?limit=${limit}`, { method: 'GET' }),

  runBenchmark: () => 
    request('/ai/benchmark', { method: 'POST' }),

  // Analytics & Stats
  getAnalyticsOverview: () => 
    request('/analytics/overview', { method: 'GET' }),

  getAnalyticsCharts: () => 
    request('/analytics/charts', { method: 'GET' }),

  // System & GPU
  getSystemInfo: () => 
    request('/system/info', { method: 'GET' }),

  getSystemLogs: (limit = 15) => 
    request(`/system/logs?limit=${limit}`, { method: 'GET' }),

  // Admin
  getAdminUsers: () => 
    request('/admin/users', { method: 'GET' }),

  resetSlots: () => 
    request('/admin/reset-slots', { method: 'POST' }),
};
