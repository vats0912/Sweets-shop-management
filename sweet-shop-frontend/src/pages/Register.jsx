import { useState } from "react";
import { register } from "../api/auth";
import toast from "react-hot-toast";


export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await register({ email, password });
    toast.success("Registered successfully!");
    setTimeout(()=>{
    window.location.href = "/login";
    },1000)
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gradient-to-r from-yellow-100 to-pink-200">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-lg w-96">
        <h2 className="text-2xl font-bold text-pink-700 mb-6">Register</h2>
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
          Register
        </button>
      </form>
    </div>
  );
}