# TaskFlow – Task Management System

TaskFlow is a simple full-stack task management application that allows users to create, view, update, complete, search, filter, and delete tasks. It provides a clean interface for managing daily tasks, with data stored persistently in MongoDB.

## Features

- Create new tasks with a title and description.
- View all tasks.
- Edit existing tasks.
- Mark tasks as completed or active.
- Search tasks.
- Filter tasks by status.
- Delete tasks.
- Store tasks persistently in MongoDB.
- Display API errors to users.

## Technology Stack

- **Frontend:** React.js, Vite, CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **ODM:** Mongoose
- **Development Assistant:** Code0

## Project Structure

```text
TaskFlow/
│
├── backend/
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── tasks.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── style.css
│   ├── .env.example
│   ├── index.html
│   ├── package-lock.json
│   └── package.json
│
├── .gitignore
├── CODE0-ACTIVITY-LOG.md
└── README.md
```

## Requirements

Before running the application, install:

- Node.js (LTS version)
- npm (included with Node.js)
- MongoDB Community Server or a MongoDB Atlas database

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/harshalr1238-star/TaskFlow.git
cd TaskFlow
```

### 2. Configure the Backend

Open a terminal and navigate to the backend directory:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder by copying `.env.example`.

Configure the environment variables:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/taskflow
```

Make sure MongoDB is running before starting the backend.

Start the backend development server:

```bash
npm run dev
```

The backend API will run at:

`http://localhost:5000`

### 3. Configure the Frontend

Open a second terminal in the project directory.

Navigate to the frontend directory:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

## API Endpoints

The backend provides the following REST API endpoints.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check API status |
| GET | `/api/tasks` | Retrieve all tasks |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update task details or completion status |
| DELETE | `/api/tasks/:id` | Delete a task |

## Validation and Error Handling

- Task title is required and trimmed.
- Title and description have length limits defined in the Mongoose schema.
- The API returns appropriate HTTP status codes, including 400, 404, and 500.
- The frontend displays API errors to users.

## Testing Checklist

- [ ] Create a task with a title.
- [ ] Try creating a task with an empty title.
- [ ] Edit an existing task.
- [ ] Mark a task as completed.
- [ ] Mark a completed task as active.
- [ ] Search for tasks.
- [ ] Filter tasks by status.
- [ ] Delete a task.
- [ ] Refresh the page and verify that tasks remain stored in MongoDB.
- [ ] Check the API health endpoint.

## Architecture

TaskFlow follows a client-server architecture.

1. The React frontend provides the user interface.
2. The frontend sends HTTP requests to the Express REST API.
3. Express handles incoming requests and validates task data.
4. Mongoose communicates with MongoDB.
5. MongoDB stores task documents persistently.
6. The API returns responses to the frontend for display.

## Demo Video

Watch the TaskFlow application demonstration:

**[View TaskFlow Demo Video]:TaskFlow - Google Chrome 2026-12-15 15-51-34-compress-video-to-size.mp4**

The demonstration covers the application's main features, including:

- Creating and managing tasks.
- Editing and deleting tasks.
- Marking tasks as completed.
- Searching and filtering tasks.
- MongoDB data persistence.

## Code0 AI Development Experience

The `CODE0-ACTIVITY-LOG.md` file documents the development activities involving Code0, how the assistance was used, and how the implementation was independently verified.

## Known Limitations

- No user authentication or multi-user permissions.
- No due dates or reminders.
- No notifications or collaboration features.
- This is a demonstration MVP, not a production-ready application.

## Repository

GitHub: https://github.com/harshalr1238-star/TaskFlow

---

**TaskFlow – Simple and Efficient Task Management.**
