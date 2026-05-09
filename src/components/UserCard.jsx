// src/components/UserCard.jsx

function UserCard({ user }) {
  // ─── Format date ─────────────────────────────────────────
  const joinedDate = new Date(user.created_at).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // ─── Render ───────────────────────────────────────────────
  return (
    <div className="user-card">

      {/* ── Left: Avatar ── */}
      <div className="user-avatar-wrapper">
        <img
          src={user.avatar_url}
          alt={`${user.login} avatar`}
          className="user-avatar"
        />
        <a
          href={user.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="github-link-btn"
        >
          View on GitHub →
        </a>
      </div>

      {/* ── Right: Info ── */}
      <div className="user-info">

        {/* Name & Username */}
        <div className="user-names">
          <h2 className="user-fullname">
            {user.name || user.login}
          </h2>
          <span className="user-login">@{user.login}</span>
        </div>

        {/* Bio */}
        {user.bio && (
          <p className="user-bio">"{user.bio}"</p>
        )}

        {/* Meta Info */}
        <div className="user-meta">
          {user.location && (
            <span className="meta-item">
              📍 {user.location}
            </span>
          )}
          {user.blog && (
            <a
              href={
                user.blog.startsWith("http")
                  ? user.blog
                  : `https://${user.blog}`
              }
              target="_blank"
              rel="noopener noreferrer"
              className="meta-item meta-link"
            >
              🌐 {user.blog}
            </a>
          )}
          {user.company && (
            <span className="meta-item">
              🏢 {user.company}
            </span>
          )}
          {user.twitter_username && (
            <a
              href={`https://twitter.com/${user.twitter_username}`}
              target="_blank"
              rel="noopener noreferrer"
              className="meta-item meta-link"
            >
              🐦 @{user.twitter_username}
            </a>
          )}
          <span className="meta-item">
            📅 Joined {joinedDate}
          </span>
        </div>

        {/* ── Stats Row ── */}
        <div className="user-stats">

          <div className="stat-box">
            <span className="stat-number">
              {user.public_repos}
            </span>
            <span className="stat-label">📦 Repos</span>
          </div>

          <div className="stat-divider" />

          <div className="stat-box">
            <span className="stat-number">
              {user.followers.toLocaleString()}
            </span>
            <span className="stat-label">👥 Followers</span>
          </div>

          <div className="stat-divider" />

          <div className="stat-box">
            <span className="stat-number">
              {user.following}
            </span>
            <span className="stat-label">👤 Following</span>
          </div>

          <div className="stat-divider" />

          <div className="stat-box">
            <span className="stat-number">
              {user.public_gists}
            </span>
            <span className="stat-label">📝 Gists</span>
          </div>

        </div>

      </div>
    </div>
  );
}

export default UserCard;