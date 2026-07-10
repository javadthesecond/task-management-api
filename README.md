# Task Management API

A RESTful task and project management API built with NestJS, MongoDB, Mongoose, and Zod.

The application allows users to create projects, attach tasks to projects, update their statuses, retrieve paginated results, and delete projects or tasks.

## Features

- Create, retrieve, update, and delete projects
- Create, retrieve, update, and delete tasks
- Associate tasks with projects
- Filter projects and tasks by status
- Paginated project and task listings
- MongoDB document relationships
- Zod request validation
- Environment-based configuration
- Docker Compose support for MongoDB

## Technologies

- Node.js
- TypeScript
- NestJS
- MongoDB
- Mongoose
- Zod
- Docker

## Project Structure

```text
src/
├── common/
│   └── pipes/
├── config/
├── enums/
├── projects/
│   ├── dto/
│   ├── schemas/
│   ├── projects.controller.ts
│   ├── projects.module.ts
│   └── projects.service.ts
├── tasks/
│   ├── dto/
│   ├── schemas/
│   ├── tasks.controller.ts
│   ├── tasks.module.ts
│   └── tasks.service.ts
├── app.module.ts
└── main.ts
```

## Requirements

Install the following before running the project:

- Node.js 20 or later
- npm
- MongoDB, or Docker with Docker Compose

## Installation

Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/task-management-api.git
cd task-management-api
```

Install dependencies:

```bash
npm install
```

Create your environment file:

```bash
cp .env.example .env
```

Example environment configuration:

```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/task-management
```

## Running MongoDB with Docker

Start MongoDB:

```bash
docker compose up -d
```

Stop MongoDB:

```bash
docker compose down
```

## Running the Application

Development mode:

```bash
npm run start:dev
```

Production build:

```bash
npm run build
npm run start:prod
```

The API is available at:

```text
http://localhost:3000/api/v1
```

## API Endpoints

### Projects

| Method | Endpoint               | Description                   |
| ------ | ---------------------- | ----------------------------- |
| POST   | `/api/v1/projects`     | Create a project              |
| GET    | `/api/v1/projects`     | Get paginated projects        |
| GET    | `/api/v1/projects/:id` | Get one project and its tasks |
| PATCH  | `/api/v1/projects/:id` | Update a project              |
| DELETE | `/api/v1/projects/:id` | Delete a project              |

### Tasks

| Method | Endpoint            | Description         |
| ------ | ------------------- | ------------------- |
| POST   | `/api/v1/tasks`     | Create a task       |
| GET    | `/api/v1/tasks`     | Get paginated tasks |
| GET    | `/api/v1/tasks/:id` | Get one task        |
| PATCH  | `/api/v1/tasks/:id` | Update a task       |
| DELETE | `/api/v1/tasks/:id` | Delete a task       |

## Query Parameters

Project listings support:

```text
GET /api/v1/projects?page=1&limit=10&status=enable
```

Task listings support:

```text
GET /api/v1/tasks?page=1&limit=10&status=doing
```

## Create a Project

```http
POST /api/v1/projects
Content-Type: application/json
```

```json
{
  "name": "Portfolio Website",
  "status": "enable"
}
```

Available project statuses:

```text
enable
disable
```

## Create a Task

```http
POST /api/v1/tasks
Content-Type: application/json
```

```json
{
  "title": "Build authentication",
  "description": "Create the login and registration endpoints",
  "status": "set",
  "projectId": "MONGODB_PROJECT_ID"
}
```

Available task statuses:

```text
set
doing
done
cancel
```

## Scripts

```bash
npm run start:dev
npm run build
npm run start:prod
npm run lint
npm run lint:fix
npm run format
npm run format:check
npm run test
npm run test:cov
```

## Current Limitations

This project is intended as a learning and portfolio project.

The current version does not include:

- Authentication
- User ownership
- Role-based access control
- Rate limiting
- API documentation with Swagger
- Complete automated test coverage
- Production deployment configuration

These should be added before using the API in a real production environment.

## Future Improvements

- Add JWT authentication
- Add project ownership
- Add role-based authorization
- Add Swagger/OpenAPI documentation
- Add unit and end-to-end tests
- Add task deadlines and priorities
- Add project members
- Add text search
- Add soft deletion
- Add MongoDB transactions
- Add CI checks with GitHub Actions

## License

This project is licensed under the MIT License.
