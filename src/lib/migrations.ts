export const migrations = [
  `CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100) UNIQUE,
    password VARCHAR(100),
    role VARCHAR(50)
  );`,
  `CREATE TABLE IF NOT EXISTS projects (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    description TEXT,
    owner_id INT REFERENCES users(id)
  );`,
  `CREATE TABLE IF NOT EXISTS components (
    id SERIAL PRIMARY KEY,
    project_id INT REFERENCES projects(id),
    type VARCHAR(50),
    properties JSONB
  );`,
  `CREATE TABLE IF NOT EXISTS integrations (
    id SERIAL PRIMARY KEY,
    project_id INT REFERENCES projects(id),
    type VARCHAR(50),
    configuration JSONB
  );`,
  `CREATE TABLE IF NOT EXISTS analytics (
    id SERIAL PRIMARY KEY,
    project_id INT REFERENCES projects(id),
    data JSONB,
    generated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  );`
];
