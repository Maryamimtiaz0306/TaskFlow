import { useState, useEffect } from "react";

import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import TaskStats from "../components/TaskStats";
import ProgressOverview from "../components/ProgressOverview";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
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
      console.error("Unable to save tasks");
    }
  }, [tasks]);

  // Add new task
  const handleAddTask = ({ title, dueDate, priority, remindDays }) => {
    const newTask = {
      id: Date.now(),
      title,
      completed: false,
      dueDate,
      priority,
      remindDays
    };

    setTasks((previousTasks) => [...previousTasks, newTask]);
  };

  // Toggle task status
  const handleToggleTask = (id) => {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  // Delete task
  const handleDeleteTask = (id) => {
    setTasks((previousTasks) =>
      previousTasks.filter((task) => task.id !== id)
    );
  };

  // Edit task (title, due date and priority)
  const handleEditTask = (id, updates) => {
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

          <TaskForm onAddTask={handleAddTask} />

          <TaskList
            tasks={filteredTasks}
            totalCount={totalTasks}
            statusFilter={statusFilter}
            priorityFilter={priorityFilter}
            onStatusFilterChange={setStatusFilter}
            onPriorityFilterChange={setPriorityFilter}
            onToggle={handleToggleTask}
            onDelete={handleDeleteTask}
            onEdit={handleEditTask}
          />

        </main>

      </div>

    </div>
  );
}

export default Dashboard;
