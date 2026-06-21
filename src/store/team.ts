import { create } from 'zustand';
import { TeamMember, TeamMemberFormData } from '@/types/team-member';

interface TeamStore {
  members: TeamMember[];
  loading: boolean;
  error: string | null;
  fetchMembers: () => Promise<void>;
  createMember: (data: TeamMemberFormData) => Promise<void>;
  updateMember: (id: number, data: Partial<TeamMemberFormData>) => Promise<void>;
}

export const useTeamStore = create<TeamStore>((set) => ({
  members: [
    {
      id: 1,
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@company.com',
      role: 'DEVELOPER',
      department: 'Engineering',
      joinedDate: '2023-01-15',
      skills: ['React', 'TypeScript', 'Node.js'],
      projectIds: [1, 2],
      availability: 'AVAILABLE',
    },
    {
      id: 2,
      firstName: 'Jane',
      lastName: 'Smith',
      email: 'jane.smith@company.com',
      role: 'DESIGNER',
      department: 'Design',
      joinedDate: '2023-02-01',
      skills: ['Figma', 'Adobe Creative Suite', 'UI/UX'],
      projectIds: [1],
      availability: 'PARTIALLY_AVAILABLE',
    },
  ],
  loading: false,
  error: null,
  fetchMembers: async () => {
    set({ loading: true });
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      set({ error: null });
    } catch (error) {
      set({ error: 'Failed to fetch team members' });
    } finally {
      set({ loading: false });
    }
  },
  createMember: async (data) => {
    set({ loading: true });
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      const newMember: TeamMember = {
        ...data,
        id: Math.floor(Math.random() * 1000000) + Date.now(),
        joinedDate: new Date().toISOString().split('T')[0],
        availability: 'AVAILABLE',
      };
      set((state) => ({ 
        members: [...state.members, newMember], 
        error: null 
      }));
    } catch (error) {
      set({ error: 'Failed to create team member' });
    } finally {
      set({ loading: false });
    }
  },
  updateMember: async (id, data) => {
    set({ loading: true });
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      set((state) => ({ 
        members: state.members.map(m => m.id === id ? { ...m, ...data } : m), 
        error: null 
      }));
    } catch (error) {
      set({ error: 'Failed to update team member' });
    } finally {
      set({ loading: false });
    }
  },
}));
