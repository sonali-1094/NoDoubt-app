import React, { useEffect } from "react";
import "./PostModal.css";

export default function PostModal({ post, onClose }) {
  useEffect(() => {
    const handler = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-badges">
            <span className="post-id">Post #{post.externalId}</span>
            <span className="user-badge">User {post.userId}</span>
          </div>
          <button className="modal-close" onClick={onClose} title="Close">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M18 6 6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>
        <h2 className="modal-title">{post.title}</h2>
        <p className="modal-body">{post.body}</p>
        <div className="modal-footer">
          <span className="modal-id-label">MongoDB _id: <code>{post._id}</code></span>
        </div>
      </div>
    </div>
  );
}
