CREATE INDEX idx_users_email ON Users(email);
CREATE INDEX idx_projects_owner_id ON Projects(owner_id);
CREATE INDEX idx_components_project_id ON Components(project_id);
CREATE INDEX idx_integrations_project_id ON Integrations(project_id);
CREATE INDEX idx_analytics_project_id ON Analytics(project_id);