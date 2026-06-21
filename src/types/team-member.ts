export interface TeamMember {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  role: 'DEVELOPER' | 'DESIGNER' | 'PROJECT_MANAGER' | 'TEAM_LEAD' | 'QA';
  department: string;
  joinedDate: string;
  skills: string[];
  projectIds: number[];
  availability: 'AVAILABLE' | 'PARTIALLY_AVAILABLE' | 'UNAVAILABLE';
}

export interface TeamMemberFormData {
  firstName: string;
  lastName: string;
  email: string;
  role: TeamMember['role'];
  department: string;
  skills: string[];
  projectIds: number[];
}
