import apiClient from './api';
import { API_ENDPOINTS, TOKEN_KEY, USER_KEY } from '../config/constants';
import { LoginRequest, LoginResponse, RegisterRequest, User } from '../types';

export const authService = {
  async login(credentials: LoginRequest): Promise<string> {
    console.log('=== AUTH SERVICE LOGIN ===');
    console.log('API URL:', API_ENDPOINTS.AUTH.LOGIN);
    console.log('Credentials:', credentials);
    
    try {
      const response = await apiClient.post<LoginResponse>(API_ENDPOINTS.AUTH.LOGIN, credentials);
      
      console.log('API Response received!');
      console.log('Response status:', response.status);
      console.log('Response data:', response.data);
      
      // API response format: { token: "...", username: "...", role: "..." }
      const { token, username, role } = response.data;
      
      console.log('Token from response:', token);
      console.log('Username from response:', username);
      console.log('Role from response:', role);
      
      if (!token || token === '') {
        console.error('❌ Empty token received from API!');
        throw new Error('Empty token received from server');
      }
      
      localStorage.setItem(TOKEN_KEY, token);
      console.log('✓ Token saved to localStorage');
      
      return token;
    } catch (error: any) {
      console.error('=== LOGIN API ERROR ===');
      console.error('Error:', error);
      console.error('Error response:', error.response);
      throw error;
    }
  },

  async register(data: RegisterRequest): Promise<User> {
    const response = await apiClient.post<User>(API_ENDPOINTS.AUTH.REGISTER, data);
    return response.data;
  },

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  },

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  },

  isAuthenticated(): boolean {
    return !!this.getToken();
  },

  // Decode JWT token to get user info
  getUserFromToken(): User | null {
    const token = this.getToken();
    console.log('=== TOKEN DEBUG START ===');
    console.log('Raw token:', token);
    
    if (!token) {
      console.log('No token found!');
      return null;
    }

    // Token 3 hissədən ibarət olmalıdır: header.payload.signature
    const parts = token.split('.');
    console.log('Token parts count:', parts.length);
    
    if (parts.length !== 3) {
      console.error('Invalid token format! Expected 3 parts, got:', parts.length);
      return null;
    }

    try {
      const base64Url = parts[1]; // payload hissəsi
      console.log('Base64Url payload:', base64Url);
      
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      console.log('Base64 payload:', base64);
      
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );
      console.log('JSON payload string:', jsonPayload);

      const payload = JSON.parse(jsonPayload);
      console.log('=== PARSED PAYLOAD ===');
      console.log('Payload object:', payload);
      console.log('Payload keys:', Object.keys(payload));
      console.log('Payload as JSON:', JSON.stringify(payload, null, 2));
      
      // Helper function to get value from multiple possible keys
      const getValue = (keys: string[]): string => {
        for (const key of keys) {
          if (payload[key] !== undefined && payload[key] !== null && payload[key] !== '') {
            console.log(`✓ Found value for keys [${keys.join(', ')}] in key "${key}":`, payload[key]);
            return String(payload[key]);
          }
        }
        console.log(`✗ No value found for keys:`, keys);
        return '';
      };

      const getNumberValue = (keys: string[]): number => {
        for (const key of keys) {
          if (payload[key] !== undefined && payload[key] !== null) {
            console.log(`✓ Found number for keys [${keys.join(', ')}] in key "${key}":`, payload[key]);
            return parseInt(String(payload[key]));
          }
        }
        console.log(`✗ No number found for keys:`, keys);
        return 0;
      };
      
      // .NET JWT token field adları - bütün mümkün variantlar
      const user = {
        id: getNumberValue([
          'nameid',
          'sub',
          'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier',
          'id',
          'userId'
        ]),
        username: getValue([
          'unique_name',
          'name',
          'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name',
          'username',
          'userName',
          'given_name',
          'email' // fallback
        ]),
        email: getValue([
          'email',
          'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress',
          'emailaddress',
          'mail'
        ]),
        role: getValue([
          'role',
          'http://schemas.microsoft.com/ws/2008/06/identity/claims/role',
          'roles'
        ]) || 'User',
      };
      
      console.log('=== DECODED USER ===');
      console.log('User object:', user);
      console.log('Has username?', !!user.username);
      console.log('Has email?', !!user.email);
      console.log('Has role?', !!user.role);
      
      // Əgər username hələ də boşdursa, payload-dakı ilk string value-ni istifadə et
      if (!user.username && payload) {
        console.warn('⚠️ Username not found in standard fields!');
        console.warn('Trying fallback - searching all payload fields...');
        
        for (const key in payload) {
          const value = payload[key];
          console.log(`Checking key "${key}":`, value, typeof value);
          
          if (typeof value === 'string' && value.length > 0 && value.length < 100) {
            user.username = value;
            console.log('✓ Using fallback username from key:', key, '=', value);
            break;
          }
        }
      }
      
      console.log('=== FINAL USER ===');
      console.log('Final user object:', user);
      console.log('=== TOKEN DEBUG END ===');
      
      return user;
    } catch (error) {
      console.error('Error decoding token:', error);
      return null;
    }
  },

  isAdmin(): boolean {
    const user = this.getUserFromToken();
    return user?.role?.toLowerCase() === 'admin';
  },
};
