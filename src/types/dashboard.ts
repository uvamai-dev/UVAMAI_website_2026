export interface DashboardStats {
  activeServiceRequests: number;
  serviceRequestsChange: number;
  ongoingProjects: number;
  projectsChange: number;
  teamMembers: number;
  teamMembersChange: number;
  recentActivity?: Array<{
    id: string;
    type: 'SERVICE_REQUEST' | 'PROJECT' | 'TEAM';
    action: string;
    description: string;
    timestamp: string;
  }>;
}
