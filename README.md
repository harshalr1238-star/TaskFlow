# TaskFlow – Task Management System

TaskFlow is a simple full-stack task management application. Users can create, view, update, complete, search, filter and delete tasks.

## Technology stack
- Frontend: React.js, Vite, CSS
- Backend: Node.js, Express.js
- Database: MongoDB with Mongoose
- Development assistant: Code0

## Project structure
- `frontend/` – React user interface
- `backend/` – Express API, Mongoose model and routes

## Requirements
Install Node.js (LTS) and have MongoDB running locally or use MongoDB Atlas.

## Setup

### 1. Backend
```bash
cd backend
npm install
```
Copy `.env.example` to `.env` and set `MONGO_URI` to your MongoDB connection string.
```bash
npm run dev
```
The API runs on `http://localhost:5000`.

### 2. Frontend
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the local URL printed by Vite (usually `http://localhost:5173`).

## API endpoints
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check API status |
| GET | `/api/tasks` | List tasks |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update title, description or completion |
| DELETE | `/api/tasks/:id` | Delete a task |

## Validation and error handling
- Task title is required and trimmed.
- Title and description have length limits in the Mongoose schema.
- API returns appropriate 400, 404 and 500 responses.
- Frontend displays API errors to the user.

## Testing checklist
- [ ] Create a task with a title.
- [ ] Try creating a task with an empty title.
- [ ] Edit a task.
- [ ] Mark a task completed and active.
- [ ] Search and filter tasks.
- [ ] Delete a task.
- [ ] Refresh the page and verify tasks remain in MongoDB.
- [ ] Check `/api/health`.

## Architecture
React frontend sends HTTP requests to the Express REST API. Express validates requests and uses Mongoose to read and write task documents in MongoDB.

## Known limitations
- No user authentication or multi-user permissions.
- No due dates, notifications or collaboration features.
- This is a demonstration MVP, not a production-ready application.
