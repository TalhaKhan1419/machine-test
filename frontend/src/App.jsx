import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Login from "./pages/Login";
import { Toaster } from "react-hot-toast";
import Dashboard from "./pages/Dashbboard";
import UserDashboard from "./pages/UserDashboard";
import AddAgentForm from "./pages/AddAgentForm";
import FileUpload from "./pages/FileUpload";

function App() {
  const location = useLocation();

  return (
    <>
   <Header/>

      <Toaster position="top-right" />

      {/* Sirf login page ("/") pe Header show karna */}
      {location.pathname === "/" && <Header />}
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<UserDashboard />} />
        <Route path="/add-agent" element={<AddAgentForm />} />
        <Route path="/upload" element={<FileUpload />} />
      </Routes>
    </>
  );
}

export default App;
