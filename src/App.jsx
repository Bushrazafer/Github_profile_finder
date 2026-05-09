// src/App.jsx
import { useState } from "react";
import SearchBar   from "./components/SearchBar";
import UserCard    from "./components/UserCard";
import RepoList    from "./components/RepoList";
import StatsChart  from "./components/StatsChart";
import Loader      from "./components/Loader";
import useGitHub   from "./hooks/useGitHub";

function App() {
  // ─── Custom Hook ─────────────────────────────────────────
  const {
    fetchUser,
    userData,
    repos,
    loading,
    error,
    recentSearches,
    clearRecentSearches,
  } = useGitHub();

  // ─── Active Tab ──────────────────────────────────────────
  const [activeTab, setActiveTab] = useState("repos");

  // ─── Render ───────────────────────────────────────────────
  return (
    <div className="app">

      {/* ══ Header ══ */}
      <header className="app-header">
        <SearchBar
          onSearch={fetchUser}
          recentSearches={recentSearches}
          onClearRecent={clearRecentSearches}
        />
      </header>

      {/* ══ Main Content ══ */}
      <main className="app-main">

        {/* ── Loading State ── */}
        {loading && <Loader />}

        {/* ── Error State ── */}
        {error && !loading && (
          <div className="error-card">
            <span className="error-icon">⚠️</span>
            <h3>Oops! Something went wrong</h3>
            <p>{error}</p>
            <p className="error-hint">
              Please check the username and try again.
            </p>
          </div>
        )}

        {/* ── Empty State (initial) ── */}
        {!loading && !error && !userData && (
          <div className="empty-state">
            <span className="empty-icon">🐙</span>
            <h2>Find any GitHub Profile</h2>
            <p>
              Type a GitHub username above to explore their
              profile, repositories, and language statistics.
            </p>

            {/* Recent searches chips */}
            {recentSearches.length > 0 && (
              <div className="recent-chips">
                <p className="chips-label">Recent searches:</p>
                <div className="chips-row">
                  {recentSearches.map((name) => (
                    <button
                      key={name}
                      className="chip"
                      onClick={() => fetchUser(name)}
                    >
                      {name}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── Results ── */}
        {!loading && !error && userData && (
          <>
            {/* User Card */}
            <UserCard user={userData} />

            {/* ── Tabs ── */}
            <div className="tabs">
              <button
                className={`tab-btn ${activeTab === "repos" ? "active" : ""}`}
                onClick={() => setActiveTab("repos")}
              >
                📁 Repositories
                <span className="tab-badge">{repos.length}</span>
              </button>

              <button
                className={`tab-btn ${activeTab === "stats" ? "active" : ""}`}
                onClick={() => setActiveTab("stats")}
              >
                📊 Language Stats
              </button>
            </div>

            {/* Tab Content */}
            <div className="tab-content">
              {activeTab === "repos" && (
                <RepoList repos={repos} />
              )}
              {activeTab === "stats" && (
                <StatsChart repos={repos} />
              )}
            </div>
          </>
        )}

      </main>

      {/* ══ Footer ══ */}
      <footer className="app-footer">
        <p>
          Built with ❤️ using React + GitHub API &nbsp;|&nbsp;
          Data provided by{" "}
          <a
            href="https://api.github.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub API
          </a>
        </p>
      </footer>

    </div>
  );
}

export default App;