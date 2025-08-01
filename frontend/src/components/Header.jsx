import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

function Header() {
  const navigate = useNavigate();
  const location = useLocation(); // current path nikalne ke liye

  useEffect(() => {
    const role = localStorage.getItem("role");
    const token = localStorage.getItem("token");
    const name = localStorage.getItem("name");

    if ((!role || !token || !name) && location.pathname !== "/") {
      navigate("/"); 
    }
  }, [location, navigate]);

  // Agar path "/" (login page) hai tabhi header show karo
  if (location.pathname !== "/") {
    return null;
  }

  return (
    <header className="bg-blue-600 text-white p-4 shadow-md fixed top-0 left-0 w-full">
      <div className="container mx-auto">
        <h1 className="text-xl font-bold">Machine-Test</h1>
      </div>
    </header>
  );
}

export default Header;
