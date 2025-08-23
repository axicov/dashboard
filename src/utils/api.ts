import axios from 'axios';
import { API_URL } from '@/constants';

const api = axios.create({
  baseURL: API_URL,
});

// Enhanced response interceptor with better UX
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear authentication data
      if (typeof window !== 'undefined') {
        sessionStorage.removeItem("message");
        sessionStorage.removeItem("signature");
        
        // Dispatch logout event for immediate UI updates
        window.dispatchEvent(new CustomEvent('auth:logout'));
        
        // Show user-friendly message (optional)
        console.log('Session expired. Redirecting to login...');
        
        // Smooth redirect with a slight delay for UX
        setTimeout(() => {
          window.location.href = "/auth";
        }, 100);
      }
    }
    
    // Handle network errors gracefully
    if (!error.response) {
      console.error('Network error:', error.message);
    }
    
    return Promise.reject(error);
  }
);

// Request interceptor to add loading states
api.interceptors.request.use(
  (config) => {
    // Add timestamp to prevent caching issues
    if (config.method === 'get') {
      config.params = {
        ...config.params,
        _t: Date.now()
      };
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;