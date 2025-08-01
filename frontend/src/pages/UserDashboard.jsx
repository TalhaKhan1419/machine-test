import { useState, useEffect } from "react";
import { FaBars, FaTimes, FaHome, FaTasks, FaSignOutAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

function UserDashboard() {
  const [isOpen, setIsOpen] = useState(false);
  const [tasks, setTasks] = useState([]);
  const navigate = useNavigate();

  // ✅ Logout function
  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  // ✅ Fetch agent's own tasks from backend
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/tasks/my-tasks", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        setTasks(res.data.tasks || []);
      } catch (err) {
        console.error(err);
        toast.error(err.response?.data?.msg || "Failed to fetch tasks");
      }
    };

    fetchTasks();
  }, []);

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div
        className={`fixed md:static top-0 left-0 h-full w-60 bg-blue-700 text-white transform ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0 transition-transform duration-300 ease-in-out z-50`}
      >
        <div className="p-4 text-2xl font-bold border-b border-blue-300">
          Agent Dashboard
        </div>
        <ul className="mt-6 space-y-4 p-4">
          <li className="flex items-center gap-3 cursor-pointer hover:bg-blue-600 p-2 rounded">
            <FaHome /> Home
          </li>
          <li className="flex items-center gap-3 cursor-pointer hover:bg-blue-600 p-2 rounded">
            <FaTasks /> My Tasks
          </li>
          <li
            onClick={handleLogout}
            className="flex items-center gap-3 cursor-pointer hover:bg-blue-600 p-2 rounded"
          >
            <FaSignOutAlt /> Logout
          </li>
        </ul>
      </div>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black opacity-50 md:hidden"
          onClick={() => setIsOpen(false)}
        ></div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Topbar */}
        <div className="flex items-center justify-between bg-white p-4 shadow-md md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-2xl">
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
          <h1 className="text-xl font-bold">Agent Dashboard</h1>
        </div>

        {/* Page Content */}
        <div className="p-6">
          <h2 className="text-2xl font-semibold mb-4">📋 My Assigned Tasks</h2>

          {tasks.length === 0 ? (
            <p className="text-gray-500">No tasks assigned yet.</p>
          ) : (
            <ul className="space-y-3">
              {tasks.map((task, index) => (
                <li
                  key={index}
                  className="p-3 border rounded bg-white shadow-sm hover:bg-gray-50"
                >
                  <p><strong>Name:</strong> {task.firstName}</p>
                  <p><strong>Phone:</strong> {task.phone}</p>
                  <p><strong>Notes:</strong> {task.notes}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default UserDashboard;
