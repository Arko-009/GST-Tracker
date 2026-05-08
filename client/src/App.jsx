import React, { useState, useEffect } from "react";
import "./App.css";
import Admin from "./Components/Admin";
import User from "./Components/User";

const NAV_ITEMS = [
  {
    id: "user",
    label: "User Dashboard",
    short: "User",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="4" />
        <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
      </svg>
    ),
  },
  {
    id: "admin",
    label: "Admin Panel",
    short: "Admin",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14" />
        <path d="M15.54 8.46a5 5 0 0 1 0 7.07M8.46 8.46a5 5 0 0 0 0 7.07" />
      </svg>
    ),
  },
];

function Clock() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="clock">
      {time.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
    </span>
  );
}

function App() {
  const [page, setPage] = useState("user");
  const [collapsed, setCollapsed] = useState(false);
  const [animating, setAnimating] = useState(false);

  const handleNav = (id) => {
    if (id === page) return;
    setAnimating(true);
    setTimeout(() => {
      setPage(id);
      setAnimating(false);
    }, 220);
  };

  const current = NAV_ITEMS.find((n) => n.id === page);

  return (
    <div className={`app-shell ${collapsed ? "sidebar-collapsed" : ""}`}>
      {/* ── SIDEBAR ── */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="logo-mark">
            <span className="logo-icon">GST</span>
            {!collapsed && <span className="logo-text">Tracker <em>pro</em></span>}
          </div>
          <button
            className="collapse-btn"
            onClick={() => setCollapsed((v) => !v)}
            aria-label="Toggle sidebar"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {collapsed
                ? <path d="M9 18l6-6-6-6" />
                : <path d="M15 18l-6-6 6-6" />}
            </svg>
          </button>
        </div>

        <nav className="sidebar-nav">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${page === item.id ? "active" : ""}`}
              onClick={() => handleNav(item.id)}
              title={collapsed ? item.label : undefined}
            >
              <span className="nav-icon">{item.icon}</span>
              {!collapsed && <span className="nav-label">{item.short}</span>}
              {page === item.id && <span className="active-pip" />}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          {!collapsed && <span className="build-tag">v2.4.1</span>}
          <div className="status-dot" title="System online" />
        </div>
      </aside>

      <div className="main">
        <header className="topbar">
          <div className="topbar-left">
            <div className="breadcrumb">
              <span className="breadcrumb-root">GST</span>
              <svg className="breadcrumb-sep" viewBox="0 0 16 16" fill="currentColor"><path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round"/></svg>
              <span className="breadcrumb-current">{current.label}</span>
            </div>
          </div>

          <div className="topbar-right">
            <Clock />
            <div className="topbar-divider" />
            <div className="user-chip">
              <div className="avatar">
                {page === "admin" ? "A" : "U"}
              </div>
              {current.short}
            </div>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <main className={`page-body ${animating ? "page-exit" : "page-enter"}`}>
          <div className="page-inner">
            {page === "admin" ? <Admin /> : <User />}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;