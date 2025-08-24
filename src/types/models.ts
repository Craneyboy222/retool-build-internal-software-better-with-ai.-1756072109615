export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  owner_id: string;
}

export interface Component {
  id: string;
  project_id: string;
  type: string;
  properties: any;
}

export interface Integration {
  id: string;
  project_id: string;
  type: string;
  configuration: any;
}

export interface Analytics {
  id: string;
  project_id: string;
  data: any;
  generated_at: Date;
}