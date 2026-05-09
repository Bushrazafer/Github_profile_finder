// src/components/Loader.jsx

function Loader() {
  return (
    <div className="loader-wrapper">

      {/* ── Skeleton: User Card ── */}
      <div className="skeleton-card">
        <div className="skeleton-avatar pulse" />

        <div className="skeleton-lines">
          <div className="skeleton-line pulse" style={{ width: "60%" }} />
          <div className="skeleton-line pulse" style={{ width: "40%" }} />
          <div className="skeleton-line pulse" style={{ width: "80%" }} />
        </div>

        {/* Skeleton stats row */}
        <div className="skeleton-stats">
          <div className="skeleton-stat pulse" />
          <div className="skeleton-stat pulse" />
          <div className="skeleton-stat pulse" />
        </div>
      </div>

      {/* ── Skeleton: Repo Cards ── */}
      <div className="skeleton-repos">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="skeleton-repo-card pulse" />
        ))}
      </div>

    </div>
  );
}

export default Loader;