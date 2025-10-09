import apiClient from './api';
import { API_ENDPOINTS } from '../config/constants';
import { Product, ProductFormData } from '../types';

export const productService = {
  async getAll(): Promise<Product[]> {
    const response = await apiClient.get<Product[]>(API_ENDPOINTS.PRODUCTS.BASE);
    return response.data;
  },

  async getById(id: number): Promise<Product> {
    const response = await apiClient.get<Product>(API_ENDPOINTS.PRODUCTS.BY_ID(id));
    return response.data;
  },

  async create(data: ProductFormData): Promise<Product> {
    const formData = new FormData();
    formData.append('name', data.name);
    formData.append('description', data.description);
    formData.append('price', data.price.toString());
    formData.append('stock', data.stock.toString());
    formData.append('categoryId', data.categoryId.toString());
    
    if (data.image) {
      formData.append('image', data.image);
    }

    const response = await apiClient.post<Product>(API_ENDPOINTS.PRODUCTS.BASE, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  async update(id: number, data: ProductFormData): Promise<Product> {
    const formData = new FormData();
    formData.append('name', data.name);
    formData.append('description', data.description);
    formData.append('price', data.price.toString());
    formData.append('stock', data.stock.toString());
    formData.append('categoryId', data.categoryId.toString());
    
    if (data.image) {
      formData.append('image', data.image);
    }

    const response = await apiClient.put<Product>(API_ENDPOINTS.PRODUCTS.BY_ID(id), formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  async delete(id: number): Promise<void> {
    await apiClient.delete(API_ENDPOINTS.PRODUCTS.BY_ID(id));
  },
};
