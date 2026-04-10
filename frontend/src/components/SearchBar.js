import React from "react";
import "./SearchBar.css";

export default function SearchBar({ value, onChange, searching, resultCount }) {
  return (
    <div className="sb-wrap">
      <div className="sb-box">
        <span className="sb-icon">
          {searching
            ? <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10" strokeDasharray="40" strokeDashoffset="20"><animateTransform attributeName="transform" type="rotate" from="0 12 12" to="360 12 12" dur="0.8s" repeatCount="indefinite"/></circle></svg>
            : <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
          }
        </span>
        <input
          type="text"
          className="sb-input"
          placeholder="Search posts in real-time via WebSocket…"
          value={value}
          onChange={e => onChange(e.target.value)}
        />
        {value && (
          <button className="sb-clear" onClick={() => onChange("")}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        )}
      </div>
      {value && (
        <p className="sb-hint">
          {searching ? "Searching…" : `${resultCount} result${resultCount !== 1 ? "s" : ""} found`}
        </p>
      )}
    </div>
  );
}
