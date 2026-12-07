# TaskFlow – React Task Manager

TaskFlow is a task management application built with React and Vite.

## Features

- Add new tasks
- Edit existing tasks
- Save or cancel task editing
- Delete tasks
- Mark tasks as Completed or Pending
- Filter tasks: All, Pending, Completed
- Save tasks in browser localStorage
- Tasks remain saved after refreshing the page
- Responsive task management interface
- Task statistics dashboard

## Technologies Used

- React
- JavaScript
- CSS
- Vite
- Browser Local Storage

## Installation

Clone the repository:

```bash
git clone https://github.com/Maryamimtiaz0306/TaskFlow.git
```

Open the project folder:

```bash
cd TaskFlow
```

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

## Local Storage

Tasks are saved using the `taskflow-tasks` localStorage key.

## Task 4 (Part 2) – Improved Data Handling

- Add, edit, and delete tasks
- Mark tasks as completed or pending
- Filter by status and priority
- Set a due date and priority (Low, Medium, High)
- Highlight overdue tasks and show an overdue statistic
- Save tasks in browser localStorage, including title, status, due date, and priority
- Automatically upgrade tasks saved by the earlier version

Helper functions live in `src/utils/taskUtils.js`.

## Project

Developed as part of the React Task Manager internship project.
