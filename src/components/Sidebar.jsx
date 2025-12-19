import { NavLink, useNavigate } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const linkClass =
    "block px-4 py-2 rounded hover:bg-gray-800";

  return (
    <aside className="w-64 bg-gray-900 text-white min-h-screen p-4">
      <h2 className="text-2xl font-bold mb-6">
        CMS Admin
      </h2>

      <nav className="space-y-2">
        <NavLink to="/dashboard" className={linkClass}>
          Dashboard
        </NavLink>

        <NavLink to="/about" className={linkClass}>
          About
        </NavLink>

        <NavLink to="/skills" className={linkClass}>
          Skills
        </NavLink>

        <NavLink to="/projects" className={linkClass}>
          Projects
        </NavLink>
        <NavLink to="/experience" className={linkClass}>
          Experience
        </NavLink>

        <NavLink to="/blogs" className={linkClass}>
          Blogs
        </NavLink>
        
        <NavLink to="/services" className={linkClass}>
          Services
        </NavLink>
        <NavLink to="/testimonials" className={linkClass}>
          Testimonials
        </NavLink>
        
        <NavLink to="/messages" className={linkClass}>
          Messages
        </NavLink>





      </nav>

      <button
        onClick={logout}
        className="mt-10 w-full bg-red-600 py-2 rounded"
      >
        Logout
      </button>
    </aside>
  );
}
