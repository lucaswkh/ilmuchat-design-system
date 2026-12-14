import React, { useState, useEffect } from "react";
export function Search() {
  const [query, set] = useState("");
  useEffect(() => {
    const reset = () => set("");
    window.addEventListener("hashchange", reset);
    return () => window.removeEventListener("hashchange", reset);
  }, []);
  const q = query.trim().toLowerCase();
  const results = q
    ? Array.from(
        document.querySelectorAll<HTMLAnchorElement>("#docs-nav a"),
      ).filter((a) =>
        [
          a.textContent,
          a.parentElement?.querySelector("h2")?.textContent,
          ...Array.from(
            document.querySelectorAll(a.hash + " h2"),
            (h) => h.textContent,
          ),
        ]
          .join(" ")
          .toLowerCase()
          .includes(q),
      )
    : [];
  return (
    <div id="finder">
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          if (results.length) location.hash = results[0].hash;
          else e.currentTarget.querySelector("input")?.focus();
        }}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="1.8"
          fill="none"
        >
          <circle cx="10" cy="10" r="7" />
          <path d="m15 15 6 6" />
        </svg>
        <input
          type="search"
          placeholder="Search the design system…"
          aria-label="Search documentation"
          autoComplete="off"
          value={query}
          onChange={(e) => set(e.target.value)}
        />
        <button aria-label="Open first result">↑</button>
      </form>
      <div id="hits" aria-live="polite">
        {results.map((a) => (
          <a href={a.hash} key={a.hash}>
            {a.textContent}
          </a>
        ))}
        {q && !results.length
          ? "No matching pages. Try “Cards” or “Colors”."
          : null}
      </div>
    </div>
  );
}
