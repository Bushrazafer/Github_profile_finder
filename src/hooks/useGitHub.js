// src/hooks/useGitHub.js
import { useState, useCallback } from "react";

const GITHUB_BASE = "https://api.github.com";

function useGitHub() {
  // ─── State ───────────────────────────────────────────────
  const [userData,       setUserData]       = useState(null);
  const [repos,          setRepos]          = useState([]);
  const [loading,        setLoading]        = useState(false);
  const [error,          setError]          = useState(null);
  const [recentSearches, setRecentSearches] = useState(() => {
    // Initialize from localStorage on first render
    try {
      return JSON.parse(localStorage.getItem("recentSearches")) || [];
    } catch {
      return [];
    }
  });

  // ─── Save to LocalStorage ────────────────────────────────
  const saveToLocalStorage = useCallback((username) => {
    try {
      const existing = JSON.parse(
        localStorage.getItem("recentSearches")
      ) || [];

      // Remove duplicate if exists
      const filtered = existing.filter(
        (name) => name.toLowerCase() !== username.toLowerCase()
      );

      // Add to front, keep max 5
      const updated = [username, ...filtered].slice(0, 5);

      localStorage.setItem("recentSearches", JSON.stringify(updated));
      setRecentSearches(updated);

    } catch (err) {
      console.error("LocalStorage error:", err);
    }
  }, []);

  // ─── Fetch User ──────────────────────────────────────────
  const fetchUser = useCallback(async (username) => {
    // Guard: empty input
    if (!username.trim()) return;

    setLoading(true);
    setError(null);
    setUserData(null);
    setRepos([]);

    try {
      // ── Prepare headers with token if available ──
      const headers = {
        'Accept': 'application/vnd.github.v3+json',
        'Content-Type': 'application/json'
      };
      const token = import.meta.env.VITE_GITHUB_TOKEN;
      if (token && token !== 'your_github_token_here') {
        headers.Authorization = `Bearer ${token}`;
      }

      console.log('Fetching user:', username.trim());
      console.log('Using token:', token ? 'Yes' : 'No');

      // ── 1. Fetch user profile ──
      const userResponse = await fetch(
        `${GITHUB_BASE}/users/${username.trim()}`,
        { 
          headers,
          mode: 'cors'
        }
      );

      // Handle 404
      if (userResponse.status === 404) {
        throw new Error(`User "${username}" not found on GitHub`);
      }

      // Handle rate limit
      if (userResponse.status === 403) {
        throw new Error("GitHub API rate limit exceeded. Try again later.");
      }

      if (!userResponse.ok) {
        throw new Error(`GitHub API error: ${userResponse.status}`);
      }

      const userJson = await userResponse.json();
      setUserData(userJson);

      // ── 2. Fetch repos ──
      const repoResponse = await fetch(
        `${GITHUB_BASE}/users/${username.trim()}/repos?` +
        `sort=updated&per_page=30`,
        { 
          headers,
          mode: 'cors'
        }
      );

      if (repoResponse.ok) {
        const repoJson = await repoResponse.json();
        setRepos(repoJson);
      }

      // ── 3. Save to recent searches ──
      saveToLocalStorage(username.trim());

    } catch (err) {
      // Better error messages
      if (err.message.includes('Failed to fetch')) {
        setError('Network error: Unable to connect to GitHub API. Please check your internet connection.');
      } else if (err.name === 'TypeError') {
        setError('Network error: Failed to fetch data from GitHub. Please try again.');
      } else {
        setError(err.message);
      }
      console.error('GitHub API Error:', err);
    } finally {
      setLoading(false);
    }
  }, [saveToLocalStorage]);

  // ─── Clear Recent Searches ───────────────────────────────
  const clearRecentSearches = useCallback(() => {
    localStorage.removeItem("recentSearches");
    setRecentSearches([]);
  }, []);

  // ─── Return everything ───────────────────────────────────
  return {
    fetchUser,
    userData,
    repos,
    loading,
    error,
    recentSearches,
    clearRecentSearches,
  };
}

export default useGitHub;