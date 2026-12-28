import { useState, useEffect } from "react";

import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import TaskStats from "../components/TaskStats";
import ProgressOverview from "../components/ProgressOverview";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import Toast from "../components/Toast";
import ConfirmDialog from "../components/ConfirmDialog";
import Reminders from "../components/Reminders";
import { getReminderStatus, getToday, isOverdue, normalizeTask } from "../utils/taskUtils";

import "../styles/Dashboard.css";

const STORAGE_KEY = "taskflow-tasks";

function Dashboard() {

  // Load tasks from local storage
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return Array.isArray(saved) ? saved.map(normalizeTask) : [];
    } catch {
      return [];
    }
  });

  // Success / error messages and the delete confirmation
  const [toasts, setToasts] = useState([]);
  const [taskToDelete, setTaskToDelete] = useState(null);

  const closeToast = (id) =>
    setToasts((previous) => previous.filter((toast) => toast.id !== id));

  const notify = (type, message) => {
    const id = Date.now() + Math.random();
    setToasts((previous) => [
      ...previous.filter((toast) => toast.message !== message).slice(-2),
      { id, type, message }
    ]);
    setTimeout(() => closeToast(id), 4000);
  };

  // Status and priority filters
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");

  // Re-check the date every minute so reminders change at midnight
  const [, setToday] = useState(getToday);
  useEffect(() => {
    const timer = setInterval(() => setToday(getToday()), 60000);
    return () => clearInterval(timer);
  }, []);

  // Save every task whenever tasks change
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(tasks)
      );
    } catch {
      setTimeout(() => notify("error", "Could not save your tasks. Browser storage may be full or blocked."), 0);
    }
  }, [tasks]);

  // Add new task
  const handleAddTask = ({ title, description, dueDate, priority, remindDays }) => {
    const newTask = {
      id: Date.now(),
      title,
      description,
      completed: false,
      dueDate,
      priority,
      remindDays
    };

    setTasks((previousTasks) => [...previousTasks, newTask]);
    notify("success", `Task "${title}" was added.`);
  };

  // Toggle task status
  const handleToggleTask = (id) => {
    const task = tasks.find((item) => item.id === id);
    if (task) {
      notify("success", task.completed ? "Task moved back to pending." : "Task marked as completed.");
    }
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  // Delete task
  const askToDelete = (id) => {
    setTaskToDelete(tasks.find((task) => task.id === id) || null);
  };

  const confirmDelete = () => {
    setTasks((previousTasks) =>
      previousTasks.filter((task) => task.id !== taskToDelete.id)
    );
    notify("success", `Task "${taskToDelete.title}" was deleted.`);
    setTaskToDelete(null);
  };

  // Edit task (title, due date and priority)
  const handleEditTask = (id, updates) => {
    notify("success", "Task updated successfully.");
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id
          ? { ...task, ...updates }
          : task
      )
    );
  };

  // Apply status and priority filters together
  const filteredTasks = tasks.filter((task) => {

    if (statusFilter === "completed" && !task.completed) return false;
    if (statusFilter === "pending" && task.completed) return false;
    if (
      ["today", "upcoming", "overdue"].includes(statusFilter) &&
      getReminderStatus(task) !== statusFilter
    ) return false;

    if (priorityFilter !== "all" && task.priority !== priorityFilter) {
      return false;
    }

    return true;
  });

  // Statistics
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingTasks = totalTasks - completedTasks;

  const overdueTasks = tasks.filter(isOverdue).length;

  return (
    <div className="dashboard">

      <Toast toasts={toasts} onClose={closeToast} />

      {taskToDelete && (
        <ConfirmDialog
          task={taskToDelete}
          onConfirm={confirmDelete}
          onCancel={() => setTaskToDelete(null)}
        />
      )}

      <Header />

      <div className="dashboard-layout">

        <Sidebar />

        <main className="dashboard-content">

          <div className="welcome-section">
            <div>
              <p className="welcome-label">
                WORKSPACE OVERVIEW
              </p>

              <h1>Welcome to TaskFlow</h1>

              <p>
                Organize your work, manage your tasks,
                and achieve your goals.
              </p>
            </div>
          </div>

          <Reminders tasks={tasks} />

          <TaskStats
            totalTasks={totalTasks}
            completedTasks={completedTasks}
            pendingTasks={pendingTasks}
            overdueTasks={overdueTasks}
          />

          <ProgressOverview tasks={tasks} onToggle={handleToggleTask} />

          <TaskForm onAddTask={handleAddTask} notify={notify} />

          <TaskList
            tasks={filteredTasks}
            totalCount={totalTasks}
            statusFilter={statusFilter}
            priorityFilter={priorityFilter}
            onStatusFilterChange={setStatusFilter}
            onPriorityFilterChange={setPriorityFilter}
            onToggle={handleToggleTask}
            onDelete={askToDelete}
            onEdit={handleEditTask}
            notify={notify}
            onClearFilters={() => {
              setStatusFilter("all");
              setPriorityFilter("all");
            }}
          />

        </main>

      </div>

    </div>
  );
}

export default Dashboard;
