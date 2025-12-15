import React, { useEffect, useState } from "react";
import { getTasks, saveTasks } from "../utils/storage";
import { useAuth } from "../contexts/AuthContext";

export default function TaskList() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    setTasks(getTasks());
  }, []);

  const completeTask = (id) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, status: "Completed" } : task
    );
    saveTasks(updatedTasks);
    setTasks(updatedTasks);
  };

  const visibleTasks =
    user.role === "admin"
      ? tasks
      : tasks.filter((task) => task.assigneeId == user.id);

  return (
    <div className="task-list">
      <h3>Tasks</h3>

      {visibleTasks.length === 0 && (
        <p>No tasks available.</p>
      )}

      {visibleTasks.map((task) => (
        <div
          key={task.id}
          className={`task-item ${
            task.status === "Completed" ? "completed" : ""
          }`}
        >
          <div>
            <strong>{task.title}</strong>
            <div>Status: {task.status}</div>
          </div>

          {user.role === "user" && task.status !== "Completed" && (
            <button onClick={() => completeTask(task.id)}>
              Mark Complete
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
