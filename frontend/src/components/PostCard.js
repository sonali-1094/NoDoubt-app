import React from "react";
import "./PostCard.css";

function highlight(text, query) {
  if (!query.trim()) return text;
  const parts = text.split(new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")})`, "gi"));
  return parts.map((part, i) =>
    part.toLowerCase() === query.toLowerCase()
      ? <mark key={i} className="hl">{part}</mark>
      : part
  );
}

export default function PostCard({ post, query, onClick }) {
  return (
    <article className="card" onClick={onClick} tabIndex={0} onKeyDown={e => e.key==="Enter" && onClick()}>
      <div className="card-header">
        <span className="post-id">#{post.externalId}</span>
        <span className="user-badge">User {post.userId}</span>
      </div>
      <h3 className="card-title">{highlight(post.title, query)}</h3>
      <p className="card-body">{highlight(post.body.slice(0, 110), query)}…</p>
      <div className="card-footer">
        <span className="read-more">Read more →</span>
      </div>
    </article>
  );
}
