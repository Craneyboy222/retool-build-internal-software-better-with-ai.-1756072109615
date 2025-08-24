export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  role: string;
}

export interface Project {
  id: number;
  name: string;
  description: string;
  owner_id: number;
}

export interface Component {
  id: number;
  project_id: number;
  type: string;
  properties: string;
}

export interface Integration {
  id: number;
  project_id: number;
  type: string;
  configuration: string;
}

export interface Analytics {
  id: number;
  project_id: number;
  data: string;
  generated_at: Date;
}