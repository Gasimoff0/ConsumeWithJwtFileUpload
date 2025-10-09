import apiClient from './api';
import { API_ENDPOINTS } from '../config/constants';
import { Category, CategoryFormData } from '../types';

export const categoryService = {
  async getAll(): Promise<Category[]> {
    const response = await apiClient.get<Category[]>(API_ENDPOINTS.CATEGORIES.BASE);
    return response.data;
  },

  async getById(id: number): Promise<Category> {
    const response = await apiClient.get<Category>(API_ENDPOINTS.CATEGORIES.BY_ID(id));
    return response.data;
  },

  async create(data: CategoryFormData): Promise<Category> {
    const response = await apiClient.post<Category>(API_ENDPOINTS.CATEGORIES.BASE, data);
    return response.data;
  },

  async update(id: number, data: CategoryFormData): Promise<Category> {
    const response = await apiClient.put<Category>(API_ENDPOINTS.CATEGORIES.BY_ID(id), data);
    return response.data;
  },

  async delete(id: number): Promise<void> {
    await apiClient.delete(API_ENDPOINTS.CATEGORIES.BY_ID(id));
  },
};
