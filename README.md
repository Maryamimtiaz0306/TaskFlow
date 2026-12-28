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

## Reminders and due-date notifications

- Each task has a reminder setting (off, 1, 3 or 7 days before), saved in localStorage
- Reminder panel for overdue, due today and upcoming tasks
- Filters for Due today, Upcoming and Overdue
- "Upcoming" means the due date is within that task's reminder period
- Older saved tasks get a 3-day reminder
- Test with sample dates: `npm test`

## Project

Developed as part of the React Task Manager internship project.


## Task 4 (Beginner) – Dashboard

- Total, completed, pending and overdue counts
- Progress bar showing the percentage of tasks completed
- Separate high-priority task list
- Updates immediately when tasks are added, edited, completed or deleted


## Validation and user feedback

- Title is required (3-60 characters); spaces-only titles are rejected
- Description is optional, but must be 5-200 characters if entered
- The same rules apply when adding and editing a task
- Error messages appear under the fields; success and error messages appear as pop-up messages
- A confirmation window appears before a task is deleted
- Helpful messages appear when there are no tasks or no tasks match a filter
- Run `npm test` for the date and validation tests
