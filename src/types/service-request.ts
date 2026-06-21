export interface ServiceRequest {
  id: number;
  title: string;
  description: string;
  status: 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED';
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  createdAt: string;
  updatedAt: string;
  clientId: number;
  assigneeId?: number;
  serviceId: number;
}

export interface ServiceRequestFormData {
  title: string;
  description: string;
  priority: ServiceRequest['priority'];
  serviceId: number;
  clientId: number;
}
