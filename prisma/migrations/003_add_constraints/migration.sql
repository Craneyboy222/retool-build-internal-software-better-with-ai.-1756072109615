ALTER TABLE Users ADD CONSTRAINT chk_role CHECK (role IN ('admin', 'editor', 'viewer'));
ALTER TABLE Projects ADD CONSTRAINT fk_projects_owner_id FOREIGN KEY (owner_id) REFERENCES Users(id) ON DELETE CASCADE;
ALTER TABLE Components ADD CONSTRAINT fk_components_project_id FOREIGN KEY (project_id) REFERENCES Projects(id) ON DELETE CASCADE;
ALTER TABLE Integrations ADD CONSTRAINT fk_integrations_project_id FOREIGN KEY (project_id) REFERENCES Projects(id) ON DELETE CASCADE;
ALTER TABLE Analytics ADD CONSTRAINT fk_analytics_project_id FOREIGN KEY (project_id) REFERENCES Projects(id) ON DELETE CASCADE;