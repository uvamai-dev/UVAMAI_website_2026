export interface TeamMember {
  id: number;
  name: string;
  email: string;
  role: string;
  department: string;
  skills: string[];
  projectIds: number[];
  availability: 'AVAILABLE' | 'PARTIALLY_AVAILABLE' | 'UNAVAILABLE';
  joinedAt: string;
}

export interface TeamMemberFormData {
  name: string;
  email: string;
  role: string;
  department: string;
  skills: string[];
}
