# TaskFlow - Task Management System

TaskFlow is a responsive full-stack task management application built using the MERN stack. It enables users to organize tasks, monitor progress and manage daily activities through a simple dashboard.

Developed as part of the Software Developer Intern technical assessment for Frigga Cloud Labs.

## Features

- Create, view, update and delete tasks.
- Manage Pending, In Progress and Completed task statuses.
- Dynamic dashboard task counters.
- Edit task titles, descriptions and statuses.
- Delete confirmation and cancellation.
- Input validation and error handling.
- Persistent storage using MongoDB Atlas.
- Responsive desktop and mobile layouts.
- Loading indicators and request handling.
- RESTful backend API.

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| API Communication | Fetch API, REST |
| Configuration | dotenv |
| Version Control | Git and GitHub |
| AI Development Tool | CodeZero VS Code Extension |
| Code Quality | Oxlint, npm audit |

## System Architecture

TaskFlow follows a three-tier architecture.

```mermaid
flowchart TD
    A[React Frontend] -->|HTTP REST Requests| B[Express API]
    B --> C[Mongoose Models]
    C --> D[(MongoDB Atlas)]
    D --> C
    C --> B
    B -->|JSON Responses| A
```

The React frontend manages the user interface and application state.

The Express backend provides REST API endpoints, validates incoming requests and handles errors.

Mongoose manages the data model and communicates with MongoDB Atlas for persistent storage.

## Project Structure

```text
taskflow/
├── client/
│   ├── public/
│   │   └── taskflow.svg
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
├── server/
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── tasks.js
│   ├── index.js
│   ├── .env.example
│   └── package.json
├── docs/
│   └── screenshots/
│       ├── dashboard.png
│       └── mobile.png
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- Git
- MongoDB Atlas account or compatible MongoDB instance
- Visual Studio Code (recommended)

The application was developed using Node.js v26.8.1 and npm v11.19.0.

### 1. Clone the Repository

Clone this repository using its GitHub HTTPS URL and open the project directory.

### 2. Configure the Backend

```bash
cd server
npm ci
cp .env.example .env
```

Update the .env file with your own MongoDB connection string.

```env
PORT=8000
MONGO_URI=mongodb+srv://USERNAME:PASSWORD@CLUSTER_ADDRESS/taskflow
```

Configure a database user and network access permissions in MongoDB Atlas. URL-encode special characters in the database password when required.

Never commit actual database credentials.

Start the backend:

```bash
npm start
```

For development with automatic restart:

```bash
npm run dev
```

Backend URL: http://localhost:8000

Health check: http://localhost:8000/api/health

### 3. Configure the Frontend

Open a separate terminal from the project root.

```bash
cd client
npm ci
npm run dev
```

Open the local URL displayed by Vite, normally http://localhost:5173.

The frontend uses http://localhost:8000/api/tasks by default.

To configure a different backend URL, create a client .env file containing:

```env
VITE_API_URL=http://localhost:8000/api/tasks
```

Keep both frontend and backend servers running.

## REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | API availability |
| GET | /api/health | Backend and database health |
| GET | /api/tasks | Retrieve all tasks |
| POST | /api/tasks | Create a task |
| PUT | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

### Example Request

POST /api/tasks

```json
{
  "title": "Complete Project",
  "description": "Build a MERN application",
  "status": "In Progress"
}
```

### HTTP Status Codes

| Status Code | Meaning |
|---|---|
| 200 | Successful request |
| 201 | Task created successfully |
| 400 | Invalid request |
| 404 | Task or route not found |
| 500 | Internal server error |
| 503 | Database unavailable during health check |

## Task Data Model

| Field | Type | Validation |
|---|---|---|
| title | String | Required, trimmed, maximum 100 characters |
| description | String | Optional, maximum 1000 characters |
| status | String | Pending, In Progress or Completed |
| createdAt | Date | Automatically generated |
| updatedAt | Date | Automatically updated |

MongoDB automatically generates a unique identifier for each task.

## Application Screenshots

### Desktop Dashboard

![TaskFlow Desktop Dashboard](docs/screenshots/dashboard.png)

### Mobile Responsive View

![TaskFlow Mobile View](docs/screenshots/mobile.png)

The mobile layout was verified using Chrome DevTools device emulation.

## CodeZero Integration and Development Activities

The CodeZero extension by Frigga Labs was used during development in Visual Studio Code.

Three development activities were completed. Generated code was independently reviewed, corrected where necessary and tested before final integration.

### Activity 1: Task Editing and Deletion

**Objective:** Extend the React application with task editing and deletion functionality.

**CodeZero Contribution:**

- Generated updated React component code.
- Implemented edit mode, save and cancel operations.
- Added deletion confirmation and title validation.
- Preserved dashboard counters and task creation.

**Independent Verification:**

- Reviewed and manually integrated the generated code.
- Tested task creation, editing and deletion.
- Verified edit and deletion cancellation.
- Verified whitespace-only title rejection.
- Confirmed dashboard counts updated correctly.

**Outcome:** Working frontend CRUD functionality.

**Related Commit:** 1301785

### Activity 2: Responsive Dashboard and UI Improvements

**Objective:** Improve readability, visual consistency and responsiveness.

**CodeZero Contribution:**

- Reviewed React and CSS files.
- Suggested improved dashboard layout, typography and spacing.
- Generated responsive styling and button designs.

**Independent Verification:**

- Reviewed and refined the generated CSS.
- Improved text contrast and focus indicators.
- Improved mobile button layout.
- Tested the dashboard on desktop and Chrome mobile emulation.
- Verified existing task functionality remained operational.

**Outcome:** A readable, responsive and consistent dashboard interface.

**Related Commit:** 3420997

### Activity 3: Backend CRUD API Development

**Objective:** Implement REST API endpoints using Express and Mongoose.

**CodeZero Contribution:**

- Reviewed the existing Task model.
- Generated Express Router code for CRUD operations.
- Suggested ObjectId validation and error handling.

**Independent Verification:**

- Identified weaknesses in generated input validation.
- Corrected invalid status handling.
- Improved empty title validation.
- Added explicit input type checks.
- Enabled Mongoose update validators.
- Improved HTTP error responses.
- Restricted writable fields.
- Executed 11 manual backend API test cases.

**Outcome:** A validated REST API integrated with MongoDB Atlas and the React frontend.

**Related Commit:** cda8a77

### Responsible AI Usage

CodeZero was used as a development assistant rather than an unquestioned source of code.

Generated suggestions were reviewed, corrected where necessary and tested.

Some initial requests encountered repository indexing and execution difficulties. These were addressed by initializing Git, using correct project paths and requesting focused code-generation tasks.

The extension also made unexpected file modifications during some activities. These changes were reviewed, restored or replaced as appropriate before final integration.

## Testing and Verification

### Backend API Testing

The following 11 manual API tests were executed successfully.

| Test | Expected Result | Result |
|---|---|---|
| Retrieve tasks | HTTP 200 | Pass |
| Create valid task | HTTP 201 | Pass |
| Update existing task | HTTP 200 | Pass |
| Delete existing task | HTTP 200 | Pass |
| Create whitespace-only title | HTTP 400 | Pass |
| Create invalid status | HTTP 400 | Pass |
| Delete invalid ObjectId | HTTP 400 | Pass |
| Delete nonexistent task | HTTP 404 | Pass |
| Update with whitespace-only title | HTTP 400 | Pass |
| Update with invalid status | HTTP 400 | Pass |
| Create numeric title | HTTP 400 | Pass |

The invalid update requests were rejected during validation before database lookup.

### Frontend Testing

- Task creation and retrieval.
- Task status updates.
- Task deletion and cancellation.
- Dashboard count updates.
- Database persistence after server restart.
- Responsive desktop and mobile layouts.

### Build and Code Quality

| Verification | Result |
|---|---|
| Production build | Successful |
| Build duration | 623 ms |
| Frontend lint errors | 0 |
| Frontend lint warnings | 0 |
| Frontend npm audit | 0 known vulnerabilities reported |
| Backend npm audit | 0 known vulnerabilities reported |

Verification performed on December 26, 2026.

To repeat frontend checks:

```bash
cd client
npm run build
npm run lint
npm audit
```

To check backend dependencies:

```bash
cd server
npm audit
```

## Security Considerations

- Database credentials are stored in environment variables.
- Private environment files are excluded from Git.
- Request fields and MongoDB identifiers are validated.
- Only supported task fields are used for database writes.
- Unexpected backend errors return generic error messages.
- Dependency security audits were performed.

## Known Limitations

- User authentication and authorization are not implemented.
- Tasks are shared rather than isolated by user account.
- CORS is unrestricted for local development.
- Automated test suites are not implemented.
- Testing is primarily manual.
- Mobile verification was performed using browser emulation.
- Search, filtering, pagination and task deadlines are not implemented.
- The application is intended as a local development demonstration and is not deployed as a production service.

## Future Enhancements

- User authentication and authorization.
- Task priorities, deadlines and categories.
- Search, filtering and sorting.
- Automated unit and integration tests.
- Production deployment.
- Restricted CORS configuration.
- Improved accessibility and error recovery.

## Author

Abhinandu

Software Developer Intern Technical Assessment

Frigga Cloud Labs
