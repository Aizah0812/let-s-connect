# TaskFlow

TaskFlow is a full-stack task management application designed to help users organize their daily activities, manage tasks efficiently, and improve productivity. The application provides secure user authentication along with a simple and intuitive interface for creating, tracking, and managing tasks.

## Overview

TaskFlow allows users to create personal task lists, assign priorities, set due dates, add notes, and track task completion. The project was built to gain hands-on experience with full-stack web development, authentication, database integration, and deployment.

## Features

### Authentication

* User Registration
* User Login
* JWT-based Authentication
* Secure Password Encryption using bcryptjs

### Task Management

* Create Tasks
* Update Existing Tasks
* Delete Tasks
* Mark Tasks as Completed or Pending
* Assign Priority Levels
* Set Due Dates
* Organize Tasks by Categories
* Add Personal Notes

### Productivity Features

* Search Tasks
* Filter Tasks by Status
* Sort Tasks Using Different Criteria
* Task Progress Tracking
* Import and Export Tasks
* Dark and Light Theme Support

## Tech Stack

### Frontend

* HTML5
* CSS3
* JavaScript

### Backend

* Node.js
* Express.js

### Database

* MongoDB Atlas
* Mongoose

### Authentication

* JSON Web Tokens (JWT)
* bcryptjs

### Deployment

* Vercel (Frontend)
* Render (Backend)

## Project Structure

TaskFlow
│
├── backend
│   ├── models
│   │   ├── sign.js
│   │   └── Todo.js
│   │
│   ├── services.js
│   ├── package.json
│   ├── package-lock.json
│   └── .env
│
├── frontend
│   ├── index.html
│   ├── login.html
│   ├── index.js
│   ├── login.js
│   ├── style.css
│   ├── login.css
│   └── logo.png
│
└── README.md

## Installation

### Clone the Repository

```bash
git clone https://github.com/your-username/taskflow.git
cd taskflow
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env` file inside the backend folder:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

### Run the Backend

```bash
npm run dev
```

or

```bash
npm start
```

### Run the Frontend

Open `login.html` using Live Server or any local development server.

## API Endpoints

### Authentication

```http
POST /signup
POST /login
```

### Tasks

```http
GET    /todos/:email
POST   /todos
PUT    /todos/:id
DELETE /todos/:id
```

## What I Learned

This project helped me improve my understanding of:

* Full-Stack Web Development
* REST API Design
* Authentication and Authorization
* MongoDB Integration
* Deployment Using Vercel and Render
* Working with Real-World CRUD Applications

## Future Enhancements

* Analytics Dashboard
* Calendar Integration
* Task Reminders
* Drag-and-Drop Task Management
* Team Collaboration Features
* Mobile Responsive Improvements

## Author

Aizah Sarfaraz

GitHub: https://github.com/your-github-username

LinkedIn: https://linkedin.com/in/your-linkedin-profile
