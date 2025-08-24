import { User, Project, Component, Integration, Analytics } from './models';

export interface UserRepository {
  findById(id: string): Promise<User | null>;
  findAll(): Promise<User[]>;
  create(user: User): Promise<void>;
  update(id: string, user: Partial<User>): Promise<void>;
  delete(id: string): Promise<void>;
}

export interface ProjectRepository {
  findById(id: string): Promise<Project | null>;
  findAll(): Promise<Project[]>;
  create(project: Project): Promise<void>;
  update(id: string, project: Partial<Project>): Promise<void>;
  delete(id: string): Promise<void>;
}

export interface ComponentRepository {
  findByProjectId(projectId: string): Promise<Component[]>;
  create(component: Component): Promise<void>;
  update(id: string, component: Partial<Component>): Promise<void>;
  delete(id: string): Promise<void>;
}

export interface IntegrationRepository {
  findByProjectId(projectId: string): Promise<Integration[]>;
  create(integration: Integration): Promise<void>;
  update(id: string, integration: Partial<Integration>): Promise<void>;
  delete(id: string): Promise<void>;
}

export interface AnalyticsRepository {
  findByProjectId(projectId: string): Promise<Analytics[]>;
  create(analytics: Analytics): Promise<void>;
}