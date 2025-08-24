/* TypeScript types */

export type UserRole = 'admin' | 'designer' | 'developer' | 'viewer';

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: UserRole;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  ownerId: string;
}

export interface Component {
  id: string;
  projectId: string;
  type: string;
  properties: Record<string, any>;
}

export interface Integration {
  id: string;
  projectId: string;
  type: string;
  configuration: Record<string, any>;
}

export interface Analytics {
  id: string;
  projectId: string;
  data: any;
  generatedAt: Date;
}