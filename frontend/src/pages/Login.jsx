import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast"; // ✅ import toast
import Dashboard from "./Dashbboard";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate=useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:3000/api/admin/login", {
        email,
        password,
      });

      console.log("Login Success:", response.data);

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("role",response.data.user.role)
      localStorage.setItem("name",response.data.user.name)
      // ✅ Success Toast
      toast.success("Login successful!");
      if(response.data.user.role=="admin")
         navigate('/dashboard')
      else
         navigate("/profile")
      
    } catch (error) {
      console.error("Login Error:", error.response?.data || error.message);

      // ✅ Error Toast
      toast.error("Invalid credentials");
    }
  };

  return (
    <div className="flex justify-center items-center h-[70vh] bg-white overflow-hidden">
      <div className="bg-white p-8 rounded-xl shadow-lg w-96 border">
        <h2 className="text-3xl font-bold mb-6 text-center text-blue-600">Login</h2>

        <form onSubmit={handleSubmit}>
          {/* Email */}
          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your email"
            />
          </div>

          {/* Password */}
          <div className="mb-6">
            <label className="block text-gray-700 font-medium mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your password"
            />
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition duration-200"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
