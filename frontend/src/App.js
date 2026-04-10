import React, { useState, useEffect, useRef, useCallback } from "react";
import PostCard from "./components/PostCard";
import PostModal from "./components/PostModal";
import SearchBar from "./components/SearchBar";
import "./App.css";

const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:5000";
const WS_URL   = process.env.REACT_APP_WS_URL  || "ws://localhost:5000";

export default function App() {
  const [allPosts, setAllPosts]         = useState([]);
  const [displayedPosts, setDisplayed]  = useState([]);
  const [loading, setLoading]           = useState(true);
  const [error, setError]               = useState(null);
  const [searchQuery, setSearchQuery]   = useState("");
  const [searching, setSearching]       = useState(false);
  const [selectedPost, setSelectedPost] = useState(null);
  const [wsStatus, setWsStatus]         = useState("connecting");

  const wsRef      = useRef(null);
  const timerRef   = useRef(null);

  // --- REST: load all posts ---
  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const res  = await fetch(`${API_BASE}/api/posts`);
        if (!res.ok) throw new Error("Server error " + res.status);
        const json = await res.json();
        setAllPosts(json.data);
        setDisplayed(json.data);
      } catch (e) { setError(e.message); }
      finally     { setLoading(false); }
    })();
  }, []);

  // --- WebSocket ---
  useEffect(() => {
    const connect = () => {
      try {
        const ws = new WebSocket(WS_URL);
        wsRef.current = ws;
        ws.onopen    = () => setWsStatus("connected");
        ws.onclose   = () => { setWsStatus("disconnected"); setTimeout(connect, 3000); };
        ws.onerror   = () => setWsStatus("error");
        ws.onmessage = (e) => {
          const data = JSON.parse(e.data);
          if (data.data) setDisplayed(data.data);
          setSearching(false);
        };
      } catch(e) { setTimeout(connect, 3000); }
    };
    connect();
    return () => wsRef.current?.close();
  }, []);

  // --- Debounced search ---
  const handleSearch = useCallback((q) => {
    setSearchQuery(q);
    clearTimeout(timerRef.current);
    if (!q.trim()) { setDisplayed(allPosts); setSearching(false); return; }
    setSearching(true);
    timerRef.current = setTimeout(() => {
      if (wsRef.current?.readyState === WebSocket.OPEN) {
        wsRef.current.send(JSON.stringify({ query: q }));
      } else {
        const re = new RegExp(q, "i");
        setDisplayed(allPosts.filter(p => re.test(p.title) || re.test(p.body)));
        setSearching(false);
      }
    }, 300);
  }, [allPosts]);

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-icon">📰</span>
            <span>NoDoubt<span className="accent">Posts</span></span>
          </div>
          <span className={`ws-pill ws-${wsStatus}`}>
            <span className="ws-dot" />
            {wsStatus === "connected" ? "Live Search On" : wsStatus === "connecting" ? "Connecting…" : "Offline"}
          </span>
        </div>
      </header>

      <main className="main">
        <section className="hero">
          <h1 className="hero-title">Browse All Posts</h1>
          <p className="hero-sub">
            {allPosts.length} posts from JSONPlaceholder · stored in MongoDB · searched via WebSocket
          </p>
          <SearchBar value={searchQuery} onChange={handleSearch} searching={searching} resultCount={displayedPosts.length} />
        </section>

        {loading && <div className="center-state"><div className="spinner" /><p>Loading posts…</p></div>}
        {error   && <div className="center-state err"><span>⚠️</span><p>{error}</p></div>}

        {!loading && !error && displayedPosts.length === 0 && (
          <div className="center-state"><span className="big-emoji">🔍</span><p>No posts match your search.</p></div>
        )}

        {!loading && !error && (
          <div className="grid">
            {displayedPosts.map(p => (
              <PostCard key={p._id} post={p} query={searchQuery} onClick={() => setSelectedPost(p)} />
            ))}
          </div>
        )}
      </main>

      {selectedPost && <PostModal post={selectedPost} onClose={() => setSelectedPost(null)} />}
    </div>
  );
}
