
import { useState } from "react";

import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import TaskStats from "../components/TaskStats";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

import "../styles/Dashboard.css";

function Dashboard() {

  const [tasks, setTasks] = useState([]);

  // Add new task
  const handleAddTask = (title) => {

    const newTask = {
      id: Date.now(),
      title: title,
      completed: false
    };

    setTasks((previousTasks) => [
      ...previousTasks,
      newTask
    ]);
  };

  // Complete or uncomplete task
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

  // Calculate statistics
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingTasks = totalTasks - completedTasks;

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

          <TaskStats
            totalTasks={totalTasks}
            completedTasks={completedTasks}
            pendingTasks={pendingTasks}
          />

          <TaskForm onAddTask={handleAddTask} />

          <TaskList
            tasks={tasks}
            onToggle={handleToggleTask}
            onDelete={handleDeleteTask}
          />

        </main>

      </div>

    </div>
  );
}

export default Dashboard;
