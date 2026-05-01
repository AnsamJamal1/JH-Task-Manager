#  JH Task Manager

A full-stack task management system built with **Node.js + Express** backend and **React** frontend. This project demonstrates professional API development, frontend-backend integration, and clean code architecture.

##  Features

### Core Features
-  **Create Tasks** - Add new tasks via a clean form interface
-  **Read Tasks** - Display all tasks with sorting by creation date
-  **Update Tasks** - Toggle task status (Done/Pending) with live UI updates
-  **Delete Tasks** - Remove tasks with confirmation dialog
-  **Task Filtering** - Filter tasks by status (All, Done, Pending)
-  **Loading Indicators** - Better UX with loading states
-  **Error Handling** - Comprehensive error messages for user feedback

### Technical Highlights
- RESTful API with proper HTTP status codes
- MongoDB database integration
- CORS-enabled for cross-origin requests
- React hooks for state management
- Axios for API communication
- Responsive and modern UI
- Input validation on both frontend and backend



##  Project Structure
```
JH-Task-Manager/
├── backend/
│   ├── controllers/
│   │   └── taskController.js       # Business logic for task operations
│   ├── models/
│   │   └── Task.js                 # MongoDB task schema
│   ├── routes/
│   │   └── taskRoutes.js           # API routes definition
│   ├── server.js                   # Express server setup
│   ├── .env                        # Environment variables
│   ├── .gitignore                  # Git ignore patterns
│   └── package.json                # Backend dependencies
│
├── frontend/
│   ├── public/
│   │   └── index.html              # HTML entry point
│   ├── src/
│   │   ├── components/
│   │   │   ├── TaskForm.js         # Task input form
│   │   │   └── TaskList.js         # Task display list
│   │   ├── api.js                  # Axios API configuration
│   │   ├── App.js                  # Main React component
│   │   ├── App.css                 # Application styling
│   │   ├── index.js                # React entry point
│   │   └── index.css               # Global styles
│   ├── .gitignore                  # Git ignore patterns
│   └── package.json                # Frontend dependencies
│
└── README.md                       # This file
```

##  Tech Stack

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB
- **Middleware:** CORS, dotenv
- **Dev Tools:** Nodemon

### Frontend
- **Library:** React
- **HTTP Client:** Axios
- **Styling:** CSS3
- **Build Tool:** React Scripts

##  Prerequisites

Before running the project, ensure you have:
- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **MongoDB Connection** - Local or Cloud (MongoDB Atlas recommended)
- **Git** - [Download](https://git-scm.com/)

##  Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/AnsamJamal1/JH-Task-Manager.git
cd JH-Task-Manager
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the backend directory (see `.env.example`):

```bash
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.nuzep3s.mongodb.net/taskdb?appName=Cluster0
PORT=3000
```

Start the backend server:

```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

The backend will be running at `http://localhost:3000`

### 3. Frontend Setup

In a new terminal, navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm start
```

The frontend will automatically open at `http://localhost:3001` 

##  API Endpoints

### Base URL
```
http://localhost:3000/api/tasks
```

### Endpoints

#### Get All Tasks
```http
GET /api/tasks
```
**Response:** Array of all tasks sorted by creation date (newest first)

#### Create a New Task
```http
POST /api/tasks
Content-Type: application/json

{
  "title": "Your task title"
}
```
**Response:** Created task object with MongoDB ID

#### Update Task Status
```http
PUT /api/tasks/:id
Content-Type: application/json

{
  "completed": true
}
```
**Response:** Updated task object

#### Delete a Task
```http
DELETE /api/tasks/:id
```
**Response:** Confirmation message

##  Frontend-Backend Integration

The frontend communicates with the backend through `src/api.js`:

```javascript
import axios from 'axios'

const API_URL = 'http://localhost:3000/api/tasks'
const api = axios.create({
  baseURL: API_URL,
})

export default api
```

All API calls in components use this pre-configured axios instance.

##  User Interface

### Components

**TaskForm.js** - Input component for adding new tasks
- Text input field with placeholder
- Submit button with validation
- Auto-clears input after submission

**TaskList.js** - Display component for task list
- Renders all tasks with status
- Toggle completion on click
- Delete button with confirmation
- Visual feedback for completed tasks (strikethrough)
- Empty state message

**App.js** - Main component
- State management with hooks
- Task CRUD operations
- Filter functionality (All/Done/Pending)
- Loading and error states
- Responsive layout

##  Testing the Application

### Manual Testing Steps

1. **Create a Task:**
   - Enter text in the input field
   - Click "Add Task" button
   - New task appears at the top of the list

2. **Mark Task as Done:**
   - Click on a task title
   - Task background changes to yellow
   - Text shows strikethrough

3. **Filter Tasks:**
   - Click "All" - shows all tasks
   - Click "Done" - shows only completed tasks
   - Click "Pending" - shows only incomplete tasks

4. **Delete a Task:**
   - Click "Delete" button on any task
   - Confirm deletion in dialog
   - Task is removed from list

5. **Error Handling:**
   - Try disconnecting from internet
   - Error message appears at top
   - Message clears when connection restored

##  Checklist - Requirements Met

### Backend Requirements 
-  RESTful API with all CRUD operations
-  Node.js + Express framework
-  MongoDB database integration
-  Organized project structure (Routes, Controllers, Models)
-  Proper error handling with HTTP status codes
-  Input validation on server side

### Frontend Requirements 
-  React user interface
-  Display list of tasks
-  Add new task via form
-  Update task status (Done/Pending)
-  Delete task functionality
-  Full API integration
-  Clean and user-friendly UI
-  Error messages for user feedback

### General Requirements 
-  Git repository initialized
-  Source code organized properly
-  Comprehensive README with setup instructions
-  Working frontend-backend integration
-  Professional code structure

### Bonus Features 
-  Task filtering (Done / Pending / All)
-  Loading indicators
-  Improved UX with animations and visual feedback
-  Confirmation dialogs for destructive actions
-  Auto-sorting of tasks (newest first)

##  Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB URI in `.env` is correct
- Check MongoDB Atlas IP whitelist includes your IP
- Verify network connectivity

### CORS Error
- Backend already has CORS enabled
- Ensure frontend API URL matches backend URL
- Check `api.js` configuration

### Port Already in Use
- Backend: Change `PORT` in `.env`
- Frontend: Change port via environment variable
  ```bash
  PORT=3001 npm start
  ```

### Module Not Found
- Run `npm install` in both frontend and backend
- Delete `node_modules` and `package-lock.json`, then run `npm install` again

##  Code Quality Features

- **Consistent Naming:** Clear, descriptive variable and function names
- **Error Handling:** Try-catch blocks in async operations
- **Separation of Concerns:** Business logic in controllers, DB queries in models
- **React Best Practices:** Hooks, functional components, key props
- **Input Validation:** Server-side validation with error messages
- **Comments:** Clear comments for complex logic

##  Deployment Ready

The project follows best practices for deployment:
- Environment variables for configuration
- CORS properly configured
- RESTful API design
- React build optimization ready
- Proper HTTP status codes
- Error handling for production

##  Environment Variables

Create `.env` in the backend folder:

```env
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.nuzep3s.mongodb.net/taskdb?appName=Cluster0
PORT=3000
```

##  Developer Notes

This project demonstrates:
1. **Full-Stack Development:** Both backend and frontend implementation
2. **Database Design:** Proper schema with validation
3. **API Design:** RESTful principles and proper HTTP methods
4. **Frontend State Management:** React hooks for local state
5. **Error Handling:** Comprehensive error management
6. **Code Organization:** Clear separation of concerns
7. **User Experience:** Loading states, error messages, confirmations

##  Support

For issues or questions:
1. Check the Troubleshooting section above
2. Verify all prerequisites are installed
3. Check browser console for JavaScript errors
4. Check server logs for backend errors

##  License

This project is open source and available under the ISC License.

---

**Project Status:**  Complete and Production Ready

All requirements from the JH Development Task Proposal have been successfully implemented and tested.
