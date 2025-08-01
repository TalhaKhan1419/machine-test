import { useState, useEffect } from "react";
import { FaBars, FaTimes, FaHome, FaUser, FaFileUpload, FaTasks, FaSignOutAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import FileUpload from "./FileUpload";  
import axios from "axios";
import toast from "react-hot-toast";
import Header from "../components/Header";

function Dashboard() {
  const [isOpen, setIsOpen] = useState(false);
  const [activePage, setActivePage] = useState("home"); 
  const [tasks, setTasks] = useState([]); // 👈 store all tasks here
  const navigate = useNavigate();
  const [role] = useState(localStorage.getItem("role"));

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  // ✅ Fetch all tasks for admin
  const fetchAllTasks = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/admin/all-tasks", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      setTasks(res.data.tasks);
      toast.success("Fetched all tasks!");
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.msg || "Failed to fetch tasks");
    }
  };

  useEffect(() => {
    if (activePage === "all-tasks") {
      fetchAllTasks();
    }
  }, [activePage]);

  return (
    <div className="flex h-screen flex-col">
      {/* Topbar */}
      <div className="h-16 bg-gray-100 shadow-md flex items-center justify-between px-4">
        <button onClick={() => setIsOpen(!isOpen)} className="text-2xl md:hidden">
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      <div className="flex flex-1">
        {/* Sidebar */}
        <div
          className={`fixed md:static top-16 left-0 h-[calc(100vh-64px)] w-64 bg-blue-700 text-white transform ${
            isOpen ? "translate-x-0" : "-translate-x-full"
          } md:translate-x-0 transition-transform duration-300 ease-in-out z-50`}
        >
          <div className="p-4 text-2xl font-bold border-b border-blue-500">
            Admin Dashboard
          </div>
          <ul className="mt-6 space-y-4 p-4">
            <li
              onClick={() => setActivePage("home")}
              className="flex items-center gap-3 cursor-pointer hover:bg-blue-600 p-2 rounded"
            >
              <FaHome /> Home
            </li>
            <li
              onClick={() => navigate("/add-agent")}
              className="flex items-center gap-3 cursor-pointer hover:bg-blue-600 p-2 rounded"
            >
              <FaUser /> Add Agent
            </li>
            <li
              onClick={() => setActivePage("upload")}
              className="flex items-center gap-3 cursor-pointer hover:bg-blue-300 p-2 rounded"
            >
              <FaFileUpload /> File Upload
            </li>
            <li
              onClick={() => setActivePage("all-tasks")}
              className="flex items-center gap-3 cursor-pointer hover:bg-blue-500 p-2 rounded"
            >
              <FaTasks /> View All Tasks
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
        <div className="flex-1 p-6 overflow-y-auto">
          {activePage === "home" && (
            <>
              <h2 className="text-2xl font-semibold mb-4">Welcome {role}</h2>
              {/* <p className="text-gray-700">Select an option from the sidebar to continue.</p> */}
            </>
          )}

          {activePage === "upload" && <FileUpload />} 

          {activePage === "all-tasks" && (
            <div>
              <h2 className="text-2xl font-semibold mb-4">All Agents' Tasks</h2>
              {tasks.length === 0 ? (
                <p className="text-gray-600">No tasks found.</p>
              ) : (
                <div className="space-y-4">
                  {tasks.map((agent, i) => (
                    <div key={i} className="bg-white shadow-md p-4 rounded">
                      <h3 className="font-bold text-lg text-blue-700">
                        {agent.agent.name} ({agent.agent.email})
                      </h3>
                      <ul className="list-disc list-inside mt-2">
                        {agent.tasks.map((task, idx) => (
                          <li key={idx}>
                            <span className="font-medium">{task.firstName}</span> - {task.phone} ({task.notes})
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
