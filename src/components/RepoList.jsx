// src/components/RepoList.jsx
import { useState } from "react";
import languageColors from "../utils/languageColors";

// ─── Helper: time ago ─────────────────────────────────────
function timeAgo(dateString) {
  const date  = new Date(dateString);
  const now   = new Date();
  const diffMs = now - date;
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return "Updated today";
  if (diffDays === 1) return "Updated yesterday";
  if (diffDays < 30)  return `Updated ${diffDays} days ago`;
  if (diffDays < 365) {
    const months = Math.floor(diffDays / 30);
    return `Updated ${months} month${months > 1 ? "s" : ""} ago`;
  }
  const years = Math.floor(diffDays / 365);
  return `Updated ${years} year${years > 1 ? "s" : ""} ago`;
}

// ─── Helper: truncate ─────────────────────────────────────
function truncate(str, max) {
  if (!str) return "No description provided";
  return str.length > max ? str.slice(0, max) + "..." : str;
}

// ─── Main Component ──────────────────────────────────────
function RepoList({ repos }) {
  const [sortBy,      setSortBy]      = useState("updated");
  const [filterLang,  setFilterLang]  = useState("All");
  const [showCount,   setShowCount]   = useState(9);

  if (!repos || repos.length === 0) {
    return (
      <div className="repo-list-wrapper">
        <h3 className="section-title">📁 Repositories</h3>
        <p className="no-data">No public repositories found.</p>
      </div>
    );
  }

  // ── Get unique languages for filter ──
  const languages = [
    "All",
    ...new Set(repos.map((r) => r.language).filter(Boolean)),
  ];

  // ── Filter ──
  const filtered =
    filterLang === "All"
      ? repos
      : repos.filter((r) => r.language === filterLang);

  // ── Sort ──
  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === "stars")
      return b.stargazers_count - a.stargazers_count;
    if (sortBy === "forks")
      return b.forks_count - a.forks_count;
    if (sortBy === "name")
      return a.name.localeCompare(b.name);
    // default: updated
    return new Date(b.updated_at) - new Date(a.updated_at);
  });

  const visible = sorted.slice(0, showCount);

  // ─── Render ───────────────────────────────────────────
  return (
    <div className="repo-list-wrapper">

      {/* ── Header ── */}
      <div className="repo-list-header">
        <h3 className="section-title">
          📁 Repositories
          <span className="repo-count">{filtered.length}</span>
        </h3>

        {/* Controls */}
        <div className="repo-controls">

          {/* Language Filter */}
          <select
            className="control-select"
            value={filterLang}
            onChange={(e) => {
              setFilterLang(e.target.value);
              setShowCount(9);
            }}
          >
            {languages.map((lang) => (
              <option key={lang} value={lang}>
                {lang}
              </option>
            ))}
          </select>

          {/* Sort */}
          <select
            className="control-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="updated">Recently Updated</option>
            <option value="stars">Most Stars</option>
            <option value="forks">Most Forks</option>
            <option value="name">Name A-Z</option>
          </select>

        </div>
      </div>

      {/* ── Repo Grid ── */}
      <div className="repo-grid">
        {visible.map((repo) => (
          <div key={repo.id} className="repo-card">

            {/* Repo Name */}
            <a
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="repo-name"
            >
              📂 {repo.name}
            </a>

            {/* Description */}
            <p className="repo-desc">
              {truncate(repo.description, 85)}
            </p>

            {/* Fork badge */}
            {repo.fork && (
              <span className="fork-badge">🍴 Forked</span>
            )}

            {/* Stats row */}
            <div className="repo-stats">

              {/* Language badge */}
              {repo.language && (
                <span
                  className="lang-badge"
                  style={{
                    backgroundColor:
                      (languageColors[repo.language] || "#8b949e") + "22",
                    color:
                      languageColors[repo.language] || "#8b949e",
                    borderColor:
                      languageColors[repo.language] || "#8b949e",
                  }}
                >
                  <span
                    className="lang-dot"
                    style={{
                      backgroundColor:
                        languageColors[repo.language] || "#8b949e",
                    }}
                  />
                  {repo.language}
                </span>
              )}

              {/* Stars */}
              <span className="repo-stat">
                ⭐ {repo.stargazers_count.toLocaleString()}
              </span>

              {/* Forks */}
              <span className="repo-stat">
                🍴 {repo.forks_count}
              </span>

            </div>

            {/* Updated time */}
            <span className="repo-updated">
              🕐 {timeAgo(repo.updated_at)}
            </span>

          </div>
        ))}
      </div>

      {/* ── Load More ── */}
      {showCount < sorted.length && (
        <button
          className="load-more-btn"
          onClick={() => setShowCount((prev) => prev + 9)}
        >
          Load More Repos ({sorted.length - showCount} remaining)
        </button>
      )}

    </div>
  );
}

export default RepoList;