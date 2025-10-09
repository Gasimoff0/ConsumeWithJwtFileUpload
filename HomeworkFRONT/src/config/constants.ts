export const API_BASE_URL = 'https://localhost:7044';
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/api/Auth/login',
    REGISTER: '/api/Auth/register',
  },
  PRODUCTS: {
    BASE: '/api/Products',
    BY_ID: (id: number) => `/api/Products/${id}`,
  },
  CATEGORIES: {
    BASE: '/api/Categories',
    BY_ID: (id: number) => `/api/Categories/${id}`,
  },
};

export const TOKEN_KEY = 'auth_token';
export const USER_KEY = 'user_data';
