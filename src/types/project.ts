export interface Project {
  id: number;
  name: string;
  description: string;
  status: 'PLANNING' | 'IN_PROGRESS' | 'ON_HOLD' | 'COMPLETED';
  startDate: string;
  endDate?: string;
  clientId: number;
  managerId: number;
  technologies: number[];
  budget?: number;
}

export interface ProjectFormData {
  name: string;
  description: string;
  status: Project['status'];
  startDate: string;
  endDate?: string;
  budget?: number;
}
