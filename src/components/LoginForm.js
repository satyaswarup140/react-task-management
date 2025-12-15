import React, { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { getUsers, saveUsers } from "../utils/storage";

export default function LoginForm() {
  const { login } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (getUsers().length === 0) {
      saveUsers([
        { id: 1, username: "admin", password: "admin123", role: "admin" },
        { id: 2, username: "user1", password: "user123", role: "user" }
      ]);
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const user = getUsers().find(
      (u) => u.username === username && u.password === password
    );
    if (user) login(user);
    else alert("Invalid credentials");
  };

  return (
    <div className="container">
      <form onSubmit={handleSubmit}>
        <h2>Login</h2>

        <input
          type="text"
          placeholder="Username"
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}
