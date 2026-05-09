// src/components/StatsChart.jsx
import languageColors from "../utils/languageColors";

// ─── Calculate language percentages ─────────────────────────
function calculateLanguages(repos) {
  const languageCount = {};

  // Count repos per language
  repos.forEach((repo) => {
    if (repo.language) {
      languageCount[repo.language] =
        (languageCount[repo.language] || 0) + 1;
    }
  });

  const total = Object.values(languageCount).reduce(
    (sum, count) => sum + count, 0
  );

  if (total === 0) return [];

  // Convert to percentage array
  const result = Object.entries(languageCount).map(
    ([lang, count]) => ({
      language: lang,
      count,
      percentage: parseFloat(((count / total) * 100).toFixed(1)),
      color: languageColors[lang] || "#8b949e",
    })
  );

  // Sort by percentage descending
  return result.sort((a, b) => b.percentage - a.percentage);
}

// ─── Build donut chart segments ──────────────────────────────
function buildDonutSegments(languages) {
  const radius     = 60;
  const circumference = 2 * Math.PI * radius;
  let cumulativePercent = 0;

  return languages.slice(0, 8).map((lang) => {
    const strokeDasharray  = `${(lang.percentage / 100) * circumference} ${circumference}`;
    const strokeDashoffset = -((cumulativePercent / 100) * circumference);
    cumulativePercent += lang.percentage;

    return {
      ...lang,
      strokeDasharray,
      strokeDashoffset,
    };
  });
}

// ─── Main Component ─────────────────────────────────────────
function StatsChart({ repos }) {
  const languages = calculateLanguages(repos);
  const segments  = buildDonutSegments(languages);

  if (languages.length === 0) {
    return (
      <div className="stats-chart-wrapper">
        <h3 className="section-title">🗣️ Language Stats</h3>
        <p className="no-data">No language data available</p>
      </div>
    );
  }

  const radius      = 60;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="stats-chart-wrapper">

      <h3 className="section-title">🗣️ Language Stats</h3>

      <div className="chart-container">

        {/* ── Donut SVG ── */}
        <div className="donut-wrapper">
          <svg
            width="160"
            height="160"
            viewBox="0 0 160 160"
          >
            {/* Background circle */}
            <circle
              cx="80"
              cy="80"
              r={radius}
              fill="none"
              stroke="#21262d"
              strokeWidth="24"
            />

            {/* Colored segments */}
            {segments.map((seg, index) => (
              <circle
                key={index}
                cx="80"
                cy="80"
                r={radius}
                fill="none"
                stroke={seg.color}
                strokeWidth="24"
                strokeDasharray={seg.strokeDasharray}
                strokeDashoffset={seg.strokeDashoffset}
                style={{
                  transform: "rotate(-90deg)",
                  transformOrigin: "80px 80px",
                  transition: "stroke-dasharray 0.5s ease",
                }}
              />
            ))}

            {/* Center text */}
            <text
              x="80"
              y="75"
              textAnchor="middle"
              fill="#e6edf3"
              fontSize="14"
              fontWeight="bold"
            >
              {languages.length}
            </text>
            <text
              x="80"
              y="92"
              textAnchor="middle"
              fill="#8b949e"
              fontSize="10"
            >
              Languages
            </text>
          </svg>
        </div>

        {/* ── Legend ── */}
        <div className="chart-legend">
          {languages.slice(0, 8).map((lang) => (
            <div key={lang.language} className="legend-item">

              <span
                className="legend-dot"
                style={{ backgroundColor: lang.color }}
              />

              <span className="legend-name">{lang.language}</span>

              <div className="legend-bar-wrapper">
                <div
                  className="legend-bar"
                  style={{
                    width: `${lang.percentage}%`,
                    backgroundColor: lang.color,
                  }}
                />
              </div>

              <span className="legend-percent">
                {lang.percentage}%
              </span>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default StatsChart;