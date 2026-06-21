import { create } from 'zustand';
import { ServiceRequest, ServiceRequestFormData } from '@/types/service-request';
import { api } from '@/lib/api';

interface ServiceRequestStore {
  requests: ServiceRequest[];
  loading: boolean;
  error: string | null;
  fetchRequests: () => Promise<void>;
  createRequest: (data: ServiceRequestFormData) => Promise<void>;
  updateRequest: (id: number, data: Partial<ServiceRequest>) => Promise<void>;
}

export const useServiceRequestStore = create<ServiceRequestStore>((set) => ({
  requests: [
    {
      id: 1,
      title: 'Website Bug Fix',
      description: 'Fix login form validation issue',
      status: 'OPEN',
      priority: 'HIGH',
      serviceId: 1,
      clientId: 1,
      createdAt: '2024-01-15T10:00:00Z',
      updatedAt: '2024-01-15T10:00:00Z',
    },
    {
      id: 2,
      title: 'New Feature Request',
      description: 'Add dark mode to the application',
      status: 'IN_PROGRESS',
      priority: 'MEDIUM',
      serviceId: 2,
      clientId: 2,
      createdAt: '2024-01-10T14:30:00Z',
      updatedAt: '2024-01-12T09:15:00Z',
    },
  ],
  loading: false,
  error: null,
  fetchRequests: async () => {
    set({ loading: true });
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      set({ error: null });
    } catch (error) {
      set({ error: 'Failed to fetch service requests' });
    } finally {
      set({ loading: false });
    }
  },
  createRequest: async (data) => {
    set({ loading: true });
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      const newRequest: ServiceRequest = {
        ...data,
        id: Date.now(),
        status: 'OPEN',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      set((state) => ({ 
        requests: [...state.requests, newRequest], 
        error: null 
      }));
    } catch (error) {
      set({ error: 'Failed to create service request' });
    } finally {
      set({ loading: false });
    }
  },
  updateRequest: async (id, data) => {
    set({ loading: true });
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      set((state) => ({ 
        requests: state.requests.map(r => r.id === id ? { ...r, ...data, updatedAt: new Date().toISOString() } : r), 
        error: null 
      }));
    } catch (error) {
      set({ error: 'Failed to update service request' });
    } finally {
      set({ loading: false });
    }
  },
}));
