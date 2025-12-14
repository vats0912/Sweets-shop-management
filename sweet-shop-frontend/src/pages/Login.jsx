import { useState } from "react";
import { login } from "../api/auth";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
  e.preventDefault();
  const res = await login({ email, password });
  localStorage.setItem("token", res.data.token);
  localStorage.setItem("role", res.data.role);

  window.location.href = "/";
};


  return (
    <div className="flex justify-center items-center h-screen bg-gradient-to-r from-pink-200 to-yellow-100">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-lg w-96">
        <h2 className="text-2xl font-bold text-pink-700 mb-6">Login</h2>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className="w-full border rounded px-3 py-2 mb-4 focus:ring focus:ring-pink-300"
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className="w-full border rounded px-3 py-2 mb-4 focus:ring focus:ring-pink-300"
        />
        <button className="w-full bg-pink-600 text-white py-2 rounded hover:bg-pink-700">
          Login
        </button>
      </form>
    </div>
  );
}