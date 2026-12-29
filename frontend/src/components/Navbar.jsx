import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import Logo from "./Logo.jsx";

const PUBLIC_LINKS = [{ to: "/dashboard", label: "Dashboard" }];
const TOOL_LINKS = [
  { to: "/price-prediction", label: "Price Prediction" },
  { to: "/freshness-check", label: "Freshness Desk" },
  { to: "/inspector-desk", label: "Inspector Desk" },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => setMobileOpen(false), [location.pathname]);
  useEffect(() => {
    if (!mobileOpen) return;
    function closeOnEscape(event) {
      if (event.key === "Escape") setMobileOpen(false);
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [mobileOpen]);

  const links = user
    ? [...PUBLIC_LINKS, ...TOOL_LINKS, { to: "/affordable-products", label: "Affordable Products" }, { to: "/profile", label: "Profile" }]
    : [...PUBLIC_LINKS, ...TOOL_LINKS];

  function signOut() {
    setMobileOpen(false);
    logout();
    navigate("/");
  }

  const linkStyle = (active) =>
    `rounded-full px-3 py-2 text-sm font-medium transition-colors ${
      active ? "bg-ledger-gold/15 text-ledger-gold" : "text-ledger-paper/70 hover:bg-ledger-gold/10 hover:text-ledger-gold"
    }`;

  return (
    <header className="site-nav">
      <nav className="max-w-7xl mx-auto px-5 sm:px-8 py-3 flex items-center justify-between gap-4">
        <Link to="/" aria-label="Produce Ledger home"><Logo /></Link>
        <div className="hidden lg:flex items-center gap-1">
          {links.map((link) => (
            <Link key={link.to} to={link.to} aria-current={location.pathname === link.to ? "page" : undefined}
              className={linkStyle(location.pathname === link.to)}>{link.label}</Link>
          ))}
        </div>
        <div className="hidden sm:flex items-center gap-3">
          {user ? (
            <>
              <span className="text-sm text-ledger-paper/60">{user.name}</span>
              <button onClick={signOut} className="btn-gold-outline !py-2 !px-4">Log out</button>
            </>
          ) : (
            <>
              <Link to="/login" className="landing-login">Sign in</Link>
              <Link to="/register" className="btn-gold-primary !py-2 !px-4">Create account</Link>
            </>
          )}
        </div>
        <button type="button" onClick={() => setMobileOpen(true)} aria-label="Open navigation menu"
          aria-expanded={mobileOpen} className="lg:hidden rounded-xl border border-ledger-line px-3 py-2 text-ledger-gold">☰</button>
      </nav>
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <button aria-label="Close menu" onClick={() => setMobileOpen(false)} className="absolute inset-0 bg-black/60" />
          <aside className="absolute right-0 top-0 bottom-0 w-80 max-w-[88vw] bg-ledger-panel border-l border-ledger-line p-5 flex flex-col shadow-2xl">
            <div className="flex items-center justify-between mb-8"><Logo /><button onClick={() => setMobileOpen(false)} className="text-ledger-paper text-xl">×</button></div>
            <div className="grid gap-2">
              {links.map((link) => <Link key={link.to} to={link.to} onClick={() => setMobileOpen(false)} className={linkStyle(location.pathname === link.to)}>{link.label}</Link>)}
            </div>
            <div className="mt-auto pt-5 border-t border-ledger-line">
              {user ? <button onClick={signOut} className="btn-gold-primary w-full">Log out</button> : <div className="grid gap-3"><Link to="/login" onClick={() => setMobileOpen(false)} className="btn-gold-outline">Sign in</Link><Link to="/register" onClick={() => setMobileOpen(false)} className="btn-gold-primary">Create account</Link></div>}
            </div>
          </aside>
        </div>
      )}
    </header>
  );
}
