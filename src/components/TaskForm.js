import React, { useState } from "react";
import { getTasks, saveTasks, getUsers } from "../utils/storage";
import { v4 as uuid } from "uuid";

export default function TaskForm() {
  const [title, setTitle] = useState("");
  const [assignee, setAssignee] = useState("");

  const users = getUsers().filter((u) => u.role === "user");

  const createTask = () => {
    const tasks = getTasks();
    tasks.push({
      id: uuid(),
      title,
      assigneeId: assignee,
      status: "Pending"
    });
    saveTasks(tasks);
    setTitle("");
  };

  return (
    <div>
      <h3>Create Task</h3>
      <input placeholder="Task Title" value={title} onChange={(e) => setTitle(e.target.value)} />
      <select onChange={(e) => setAssignee(e.target.value)}>
        <option>Select User</option>
        {users.map((u) => (
          <option key={u.id} value={u.id}>{u.username}</option>
        ))}
      </select>
      <button onClick={createTask}>Add</button>
    </div>
  );
}
