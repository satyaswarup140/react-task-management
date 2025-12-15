import React from "react";
import LoginForm from "./components/LoginForm";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

function MainApp() {
  const { user, logout } = useAuth();

  if (!user) return <LoginForm />;

  return (
    <div className="container">
      <h2>Welcome, {user.username}</h2>
      <button onClick={logout}>Logout</button>

      {user.role === "admin" && <TaskForm />}
      <TaskList />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}
