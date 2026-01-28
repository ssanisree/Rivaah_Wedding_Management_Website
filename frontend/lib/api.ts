const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

interface ApiResponse<T = unknown> {
  data?: T;
  error?: string;
  status: number;
}

async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  const token = typeof window !== 'undefined' ? localStorage.getItem('auth_token') : null;

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        error: data.error || 'Something went wrong',
        status: response.status,
      };
    }

    return {
      data,
      status: response.status,
    };
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : 'Network error',
      status: 0,
    };
  }
}

// Auth API
export const authApi = {
  signup: (data: { name: string; email: string; password: string; phone?: string }) =>
    request<{ message: string; user: { id: string; email: string; name: string } }>(
      '/api/auth/signup',
      {
        method: 'POST',
        body: JSON.stringify(data),
      }
    ),

  login: (data: { email: string; password: string }) =>
    request<{ token: string; user: { id: string; email: string; name: string; role: string } }>(
      '/api/auth/login',
      {
        method: 'POST',
        body: JSON.stringify(data),
      }
    ),

  getMe: () =>
    request<{ id: string; email: string; name: string; role: string }>('/api/auth/me'),
};

// Vendors API
export interface Vendor {
  id: string;
  name: string;
  category: string;
  description: string;
  state: string;
  city: string;
  address: string;
  phone: string;
  email: string;
  website?: string;
  price_range: {
    min: number;
    max: number;
    currency: string;
  };
  rating: number;
  reviews_count: number;
  images: string[];
  services: string[];
  is_verified: boolean;
  is_featured: boolean;
}

export interface VendorsResponse {
  vendors: Vendor[];
  pagination: {
    page: number;
    per_page: number;
    total: number;
    pages: number;
  };
}

export interface VendorFilters {
  state?: string;
  city?: string;
  category?: string;
  page?: number;
  per_page?: number;
}

export const vendorsApi = {
  getVendors: (filters: VendorFilters = {}) => {
    const params = new URLSearchParams();
    if (filters.state) params.append('state', filters.state);
    if (filters.city) params.append('city', filters.city);
    if (filters.category) params.append('category', filters.category);
    if (filters.page) params.append('page', filters.page.toString());
    if (filters.per_page) params.append('per_page', filters.per_page.toString());

    const queryString = params.toString();
    return request<VendorsResponse>(`/api/vendors${queryString ? `?${queryString}` : ''}`);
  },

  getVendor: (id: string) => request<Vendor>(`/api/vendors/${id}`),

  getCategories: () => request<{ categories: string[] }>('/api/vendors/categories'),

  getLocations: () =>
    request<{ locations: { state: string; cities: string[] }[] }>('/api/vendors/locations'),

  createVendor: (data: Partial<Vendor>) =>
    request<Vendor>('/api/vendors', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
};
