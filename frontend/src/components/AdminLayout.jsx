
import { useState } from "react";
import {
  NavLink,
  Outlet,
  useNavigate,
} from "react-router-dom";

import {
  LayoutDashboard,
  Users,
  Menu,
  X,
  LogOut,
  UserCircle,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  // Handle admin logout
  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // Close sidebar after selecting a page
  const handleNavigation = () => {
    setSidebarOpen(false);
  };

  return (
    <div className="admin-layout">

      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>

        <div className="sidebar-header">
          <h2>EMS</h2>
          <span>Admin Panel</span>

          <button
            className="close-sidebar"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={22} />
          </button>
        </div>

        <nav className="sidebar-nav">

          <p className="nav-heading">MAIN MENU</p>

          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
            onClick={handleNavigation}
          >
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </NavLink>

          <NavLink
            to="/employees"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
            onClick={handleNavigation}
          >
            <Users size={20} />
            <span>Employees</span>
          </NavLink>

        </nav>

        {/* Sidebar footer */}
        <div className="sidebar-footer">
          <p>Employee Management System</p>
          <span>Version 1.0</span>
        </div>

      </aside>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main content */}
      <div className="main-layout">

        {/* Top Navbar */}
        <header className="top-navbar">

          <button
            className="menu-button"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={23} />
          </button>

          <div className="navbar-title">
            <h3>Admin Dashboard</h3>
          </div>

          <div className="navbar-user">
            <UserCircle size={25} />

            <div className="user-info">
              <strong>{admin?.name || "Admin"}</strong>
              <span>Administrator</span>
            </div>

            <button
              className="logout-button"
              onClick={handleLogout}
              title="Logout"
            >
              <LogOut size={19} />
              <span>Logout</span>
            </button>
          </div>

        </header>

        {/* Page content */}
        <main className="main-content">
          <Outlet />
        </main>

      </div>

    </div>
  );
}

export default AdminLayout;
