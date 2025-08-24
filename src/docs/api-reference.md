# API Reference

This document provides detailed information about the API endpoints available in the Enterprise Application.

## Authentication

### POST /api/auth/login
- **Description**: Authenticates a user and returns a JWT token.
- **Request Body**:
  - `email`: User's email address
  - `password`: User's password
- **Response**:
  - `token`: JWT token for authenticated requests

### POST /api/auth/register
- **Description**: Registers a new user.
- **Request Body**:
  - `name`: User's name
  - `email`: User's email address
  - `password`: User's password

## Projects

### GET /api/projects
- **Description**: Retrieves all projects.
- **Response**:
  - Array of projects with details like `id`, `name`, `description`, and `owner_id`

### POST /api/projects
- **Description**: Creates a new project.
- **Request Body**:
  - `name`: Project name
  - `description`: Project description
  - `owner_id`: ID of the user creating the project

## Components

### GET /api/components
- **Description**: Retrieves components for a project.
- **Response**:
  - Array of components with details such as `id`, `project_id`, `type`, and `properties`

### POST /api/components
- **Description**: Adds a new component to a project.
- **Request Body**:
  - `project_id`: Project ID
  - `type`: Component type
  - `properties`: Component properties

## Integrations

### GET /api/integrations
- **Description**: Retrieves integrations for a project.
- **Response**:
  - Array of integrations with details like `id`, `project_id`, `type`, and `configuration`

### POST /api/integrations
- **Description**: Adds a new integration to a project.
- **Request Body**:
  - `project_id`: Project ID
  - `type`: Integration type
  - `configuration`: Integration configuration