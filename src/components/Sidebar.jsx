import { Link, useLocation } from "react-router-dom";
import { Home, Code2, FolderGit2, Mail } from "lucide-react";

const navItems = [
  { path: "/", label: "About", icon: <Home size={18} /> },
  { path: "/skills", label: "Skills", icon: <Code2 size={18} /> },
  { path: "/projects", label: "Projects", icon: <FolderGit2 size={18} /> },
  { path: "/contact", label: "Contact", icon: <Mail size={18} /> },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <aside className="w-64 bg-[#111] border-r border-gray-800 p-6 sticky top-0 h-screen hidden md:flex flex-col">
      <h1 className="text-2xl font-bold text-primary mb-10">CJ Kakai</h1>

      <nav className="flex flex-col gap-6">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-2 transition-colors ${
                isActive ? "text-primary" : "text-gray-400 hover:text-primary"
              }`}
            >
              {item.icon}
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto text-sm text-gray-600">
        © {new Date().getFullYear()} CJ Kakai
      </div>
    </aside>
  );
}
