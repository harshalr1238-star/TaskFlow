# Code0 AI Development Activity Log

This document records the development activities, AI assistance, independent verification, and testing performed during the development of TaskFlow.

## Activity 1 – Project Planning

- **Prompt used:** "Inspect the TaskFlow requirements and propose a clean React, Express and MongoDB folder structure."
- **How Code0 helped:** Assisted with planning the project structure and organizing the frontend and backend components.
- **Independent verification:** Inspected the project folders and verified that the frontend, backend, models, and routes directories were present.

## Activity 2 – Frontend Components

- **Prompt used:** "Help implement the task dashboard, task form, search and filters in React."
- **How Code0 helped:** Assisted with React component development and the implementation of task management features, including task creation, editing, completion, searching, and filtering.
- **Independent verification:** Started the frontend using Vite and tested the application in the browser.

## Activity 3 – Backend API

- **Prompt used:** "Review or generate Express CRUD endpoints for tasks using Mongoose."
- **How Code0 helped:** Assisted with backend API implementation and task-related operations using Express.js and Mongoose.
- **Independent verification:** Started the backend server and verified the API health endpoint. Tested task creation, editing, completion, and deletion through the application.

## Activity 4 – Database Integration

- **Prompt used:** "Help configure the MongoDB connection using environment variables and explain the Task schema."
- **How Code0 helped:** Assisted with MongoDB configuration, environment variables, and database integration.
- **Independent verification:** Connected to the local MongoDB database using MongoDB Compass. Verified that the `taskflow` database and `tasks` collection contained saved task documents with descriptions, completion status, and timestamps.

## Activity 5 – Debugging and Quality Review

- **Prompt used:** "Review TaskFlow for validation, error handling and common bugs. Explain each suggested change."
- **How Code0 helped:** Assisted with identifying and resolving development issues and reviewing application functionality.
- **Independent verification:** Ran the frontend and backend locally, tested task operations, refreshed the application to verify persistence, and checked the API health endpoint.

## Final Outcome

Successfully developed and uploaded the TaskFlow task management application to GitHub.

**Verified functionality:**
- Create and view tasks.
- Edit existing tasks.
- Mark tasks as completed or active.
- Search and filter tasks.
- Delete tasks.
- Store task data in MongoDB.
- Verify database persistence after refreshing the application.
- Verify backend API health.

**Known limitations:**
- No user authentication or multi-user permissions.
- No due dates or reminders.
- No notifications or collaboration features.

**GitHub Repository:** https://github.com/harshalr1238-star/TaskFlow

