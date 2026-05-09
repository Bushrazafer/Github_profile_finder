// src/components/SearchBar.jsx
import { useState } from "react";

function SearchBar({ onSearch, recentSearches, onClearRecent }) {
  // ─── Local State ─────────────────────────────────────────
  const [inputValue, setInputValue] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);

  // ─── Handlers ────────────────────────────────────────────
  function handleSubmit(e) {
    e.preventDefault();
    if (inputValue.trim()) {
      // Extract username from GitHub URL or use as-is
      const username = extractUsername(inputValue.trim());
      onSearch(username);
      setShowDropdown(false);
    }
  }

  // Extract username from GitHub URL or return the input as-is
  function extractUsername(input) {
    // Match patterns like:
    // - https://github.com/username
    // - http://github.com/username
    // - github.com/username
    // - @username
    // - username
    const urlPattern = /(?:https?:\/\/)?(?:www\.)?github\.com\/([a-zA-Z0-9_-]+)/;
    const match = input.match(urlPattern);
    
    if (match && match[1]) {
      return match[1];
    }
    
    // Remove @ if present
    return input.replace(/^@/, '');
  }

  function handleRecentClick(username) {
    setInputValue(username);
    onSearch(username);
    setShowDropdown(false);
  }

  function handleInputChange(e) {
    setInputValue(e.target.value);
    // Show dropdown if there are recent searches
    if (recentSearches.length > 0) {
      setShowDropdown(true);
    }
  }

  function handleInputFocus() {
    if (recentSearches.length > 0) {
      setShowDropdown(true);
    }
  }

  function handleInputBlur() {
    // Delay to allow click on dropdown
    setTimeout(() => setShowDropdown(false), 200);
  }

  // ─── Render ───────────────────────────────────────────────
  return (
    <div className="searchbar-wrapper">

      {/* ── Title ── */}
      <div className="hero-title">
        <span className="hero-icon">🐙</span>
        <h1>GitHub Profile Finder</h1>
        <p className="hero-subtitle">
          Search any GitHub user and explore their stats
        </p>
      </div>

      {/* ── Search Form ── */}
      <form className="search-form" onSubmit={handleSubmit}>
        <div className="search-input-wrapper">

          <span className="search-icon">🔍</span>

          <input
            type="text"
            className="search-input"
            placeholder="Enter GitHub username..."
            value={inputValue}
            onChange={handleInputChange}
            onFocus={handleInputFocus}
            onBlur={handleInputBlur}
            autoComplete="off"
            spellCheck="false"
          />

          {/* Clear button */}
          {inputValue && (
            <button
              type="button"
              className="clear-btn"
              onClick={() => setInputValue("")}
            >
              ✕
            </button>
          )}

          {/* ── Recent Searches Dropdown ── */}
          {showDropdown && recentSearches.length > 0 && (
            <div className="dropdown">
              <div className="dropdown-header">
                <span>Recent Searches</span>
                <button
                  type="button"
                  className="clear-recent-btn"
                  onClick={() => {
                    onClearRecent();
                    setShowDropdown(false);
                  }}
                >
                  Clear all
                </button>
              </div>

              {recentSearches.map((name) => (
                <div
                  key={name}
                  className="dropdown-item"
                  onClick={() => handleRecentClick(name)}
                >
                  <span className="dropdown-icon">🕐</span>
                  {name}
                </div>
              ))}
            </div>
          )}

        </div>

        {/* Search Button */}
        <button type="submit" className="search-btn">
          Search
        </button>
      </form>

    </div>
  );
}

export default SearchBar;