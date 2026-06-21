import { create } from 'zustand';
import { Project, ProjectFormData } from '@/types/project';
import { api } from '@/lib/api';

interface ProjectStore {
  projects: Project[];
  loading: boolean;
  error: string | null;
  fetchProjects: () => Promise<void>;
  createProject: (data: ProjectFormData) => Promise<void>;
  updateProject: (id: number, data: Partial<ProjectFormData>) => Promise<void>;
}

export const useProjectStore = create<ProjectStore>((set) => ({
  projects: [
    {
      id: 1,
      name: 'Website Redesign',
      description: 'Complete redesign of company website',
      status: 'IN_PROGRESS',
      startDate: '2024-01-15',
      endDate: '2024-03-15',
      clientId: 1,
      managerId: 1,
      technologies: [1, 2],
      budget: 50000,
    },
    {
      id: 2,
      name: 'Mobile App Development',
      description: 'Native mobile app for iOS and Android',
      status: 'PLANNING',
      startDate: '2024-02-01',
      endDate: '2024-06-01',
      clientId: 2,
      managerId: 2,
      technologies: [3, 4],
      budget: 75000,
    },
  ],
  loading: false,
  error: null,
  fetchProjects: async () => {
    set({ loading: true });
    try {
      // Mock API call - replace with real API when backend is ready
      await new Promise(resolve => setTimeout(resolve, 500));
      set({ error: null });
    } catch (error) {
      set({ error: 'Failed to fetch projects' });
    } finally {
      set({ loading: false });
    }
  },
  createProject: async (data) => {
    set({ loading: true });
    try {
      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 500));
      const newProject: Project = {
        ...data,
        id: Date.now(),
        clientId: 1,
        managerId: 1,
        technologies: [],
      };
      set((state) => ({ 
        projects: [...state.projects, newProject], 
        error: null 
      }));
    } catch (error) {
      set({ error: 'Failed to create project' });
    } finally {
      set({ loading: false });
    }
  },
  updateProject: async (id, data) => {
    set({ loading: true });
    try {
      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 500));
      set((state) => ({ 
        projects: state.projects.map(p => p.id === id ? { ...p, ...data } : p), 
        error: null 
      }));
    } catch (error) {
      set({ error: 'Failed to update project' });
    } finally {
      set({ loading: false });
    }
  },
}));
