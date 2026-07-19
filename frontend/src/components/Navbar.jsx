import React from "react";
import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-sm font-bold text-white">
            AI
          </span>
          <span className="text-lg font-bold tracking-tight text-slate-900">
            Interview Prep
          </span>
        </Link>

        {isAuthenticated && (
          <nav className="flex items-center gap-4">
            <Link
              to="/dashboard"
              className="text-sm font-medium text-slate-600 hover:text-brand-600"
            >
              Dashboard
            </Link>
            <Link
              to="/pinned"
              className="text-sm font-medium text-slate-600 hover:text-brand-600"
            >
              Pinned
            </Link>
            <div className="hidden items-center gap-2 sm:flex">
              <span className="text-sm text-slate-500">Hi, {user?.full_name?.split(" ")[0]}</span>
            </div>
            <button onClick={handleLogout} className="btn-secondary !px-3 !py-1.5 text-sm">
              Log out
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
