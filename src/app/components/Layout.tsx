import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { Sparkles, Menu, X } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { logout } from "../services/authService";

export default function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { user } = useAuth();

  const navLinks = [
    { path: "/predictor", label: "Future Predictor" },
    { path: "/loans", label: "Loans" },
    { path: "/opportunities", label: "Opportunities" },
    { path: "/chat", label: "AI Chat" },
  ];

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen relative">
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-background/30 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">

            {/* LOGO */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="relative">
                <Sparkles className="w-8 h-8 text-accent transition-transform group-hover:scale-110" />
                <div className="absolute inset-0 blur-xl bg-accent/30 group-hover:bg-accent/50 transition-all" />
              </div>
              <span className="hidden sm:block text-xl tracking-tight">
                Unified Student Platform
              </span>
            </Link>

            {/* DESKTOP NAV */}
            <div className="hidden md:flex items-center gap-2">

              {/* NORMAL LINKS */}
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="relative px-4 py-2 rounded-lg transition-colors hover:text-accent"
                >
                  {location.pathname === link.path && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute inset-0 bg-accent/10 rounded-lg border border-accent/20"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <span className="relative z-10 text-sm">{link.label}</span>
                </Link>
              ))}

              {/* DASHBOARD (CONDITIONAL) */}
              {user && (
                <Link
                  to="/dashboard"
                  className="relative px-4 py-2 rounded-lg hover:text-accent"
                >
                  {location.pathname === "/dashboard" && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute inset-0 bg-accent/10 rounded-lg border border-accent/20"
                    />
                  )}
                  <span className="relative z-10 text-sm">Dashboard</span>
                </Link>
              )}

              {/* AUTH SECTION */}
              {user ? (
                <div className="flex items-center gap-3 ml-3">

                  {/* USER EMAIL */}
                  <span className="text-xs text-accent/80 hidden lg:block">
                    {user.email}
                  </span>

                  {/* LOGOUT */}
                  <button
                    onClick={handleLogout}
                    className="px-3 py-1 rounded-lg bg-red-500/80 hover:bg-red-500 text-white text-sm"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => navigate("/auth")}
                  className="ml-3 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm"
                >
                  Login
                </button>
              )}
            </div>

            {/* MOBILE MENU BUTTON */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-accent/10 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* MOBILE NAV */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="md:hidden border-t border-border bg-background/50 backdrop-blur-xl"
          >
            <div className="px-4 py-4 space-y-2">

              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-3 rounded-lg ${
                    location.pathname === link.path
                      ? "bg-accent/10 border border-accent/20 text-accent"
                      : "hover:bg-accent/5"
                  }`}
                >
                  {link.label}
                </Link>
              ))}

              {/* DASHBOARD MOBILE */}
              {user && (
                <Link
                  to="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-3 rounded-lg hover:bg-accent/5"
                >
                  Dashboard
                </Link>
              )}

              {/* AUTH MOBILE */}
              {user ? (
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-3 rounded-lg bg-red-500/80 text-white"
                >
                  Logout
                </button>
              ) : (
                <button
                  onClick={() => {
                    navigate("/auth");
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left px-4 py-3 rounded-lg bg-blue-600 text-white"
                >
                  Login
                </button>
              )}
            </div>
          </motion.div>
        )}
      </nav>

      <main className="pt-16">
        <Outlet />
      </main>
    </div>
  );
}