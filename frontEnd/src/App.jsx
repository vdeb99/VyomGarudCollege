// src/App.jsx
import { useState, useEffect } from "react";
import HomeView from "./pages/HomeView";
import PostView from "./pages/PostView";
import AdminView from "./pages/AdminView";
import EditorView from "./pages/EditorView";
import LoginView from "./pages/Login";
import Icon from "./components/Icon";
import { useAuth } from "./context/AuthContext.jsx";
import { getPosts } from "./services/postService";
import { isExpired } from "./utils/formateDate.js";

export default function VyomGarudBlogs() {
  const { user, login, logout, isLoggedIn } = useAuth();

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState("home");
  const [selectedPost, setSelectedPost] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterTag, setFilterTag] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [viewMode, setViewMode] = useState("grid");
  const [toast, setToast] = useState(null);
  const [editingPost, setEditingPost] = useState(null);
  const [adminTab, setAdminTab] = useState("posts");
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [loginError, setLoginError] = useState("");

  // ── Fetch posts from backend on mount ──────────────────────
  useEffect(() => {
    const fetchData = async () => {
      try {
        const postsRes = await getPosts({ limit: 50, status: "published" });
        setPosts(postsRes.data);
      } catch (err) {
        console.error("Failed to fetch data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const filteredPosts = posts
    .filter(p => p.status === "published")
    .filter(p => !isExpired(p))
    .filter(p => filterTag === "all" || p.tags.includes(filterTag))
    .filter(p =>
      !searchQuery ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.authorName || p.author || "").toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (a.pinned && !b.pinned) return -1;
      if (!a.pinned && b.pinned) return 1;
      if (sortBy === "newest") return new Date(b.publishedAt) - new Date(a.publishedAt);
      if (sortBy === "oldest") return new Date(a.publishedAt) - new Date(b.publishedAt);
      if (sortBy === "popular") return b.views - a.views;
      return 0;
    });

  const handleDeletePost = async (id) => {
    try {
      const { deletePost } = await import("./services/postService");
      await deletePost(id);
      setPosts(prev => prev.filter(p => p._id !== id && p.id !== id));
      showToast("Post deleted successfully");
    } catch (err) {
      showToast(err.response?.data?.message || "Failed to delete post", "error");
    }
  };

  const handleSavePost = async (postData) => {
    try {
      const { createPost, updatePost } = await import("./services/postService");
      const isEdit = postData._id || (postData.id && posts.find(p => p._id === postData.id || p.id === postData.id));

      if (isEdit) {
        const id = postData._id || postData.id;
        const updated = await updatePost(id, postData);
        setPosts(prev => prev.map(p => (p._id === id || p.id === id) ? updated : p));
        showToast("Post updated successfully");
      } else {
        const created = await createPost(postData);
        setPosts(prev => [...prev, created]);
        showToast("Post published successfully");
      }
    } catch (err) {
      showToast(err.response?.data?.message || "Failed to save post", "error");
    }
    setEditingPost(null);
    setView("admin");
  };

  const handleTogglePin = async (id) => {
    try {
      const { togglePin } = await import("./services/postService");
      await togglePin(id);
      setPosts(prev => prev.map(p =>
        (p._id === id || p.id === id) ? { ...p, pinned: !p.pinned } : p
      ));
      showToast("Post pin status updated");
    } catch (err) {
      showToast("Failed to update pin status", "error");
    }
  };

  const openPost = async (post) => {
    setPosts(prev => prev.map(p =>
      (p._id === post._id || p.id === post.id) ? { ...p, views: (p.views || 0) + 1 } : p
    ));
    setSelectedPost({ ...post, views: (post.views || 0) + 1 });
    setView("post");
    window.scrollTo(0, 0);
  };

  const handleLogin = async () => {
    try {
      await login(loginForm.email, loginForm.password);
      setLoginError("");
      setView("admin");
      showToast("Welcome, Administrator!");
    } catch (err) {
      setLoginError(err.message);
    }
  };

  const handleLogout = () => {
    logout();
    navTo("home");
    showToast("Logged out", "info");
  };

  const navTo = (v) => {
    setView(v);
    window.scrollTo(0, 0);
  };

  if (loading) {
    return (
      <div style={{ background: "#060a14", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ textAlign: "center" }}>
          <div className="orbitron" style={{ color: "#00d4ff", fontSize: 14, letterSpacing: ".3em", marginBottom: 16 }}>
            LOADING VYOMGARUD...
          </div>
          <div style={{ width: 200, height: 2, background: "#1e3a5f", borderRadius: 2, overflow: "hidden" }}>
            <div style={{ height: "100%", background: "#00d4ff", animation: "shimmer 1.5s infinite", backgroundSize: "200% 100%" }} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: "'Rajdhani', sans-serif", background: "#060a14", minHeight: "100vh", color: "#e8eaf0" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@300;400;500;600;700&family=Orbitron:wght@400;500;600;700;800;900&family=Share+Tech+Mono&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-track { background: #060a14; }
        ::-webkit-scrollbar-thumb { background: #00d4ff44; border-radius: 3px; }
        .orbitron { font-family: 'Orbitron', sans-serif; }
        .mono { font-family: 'Share Tech Mono', monospace; }
        @keyframes pulse-slow { 0%,100%{opacity:1} 50%{opacity:.5} }
        @keyframes slide-in { from{transform:translateY(-20px);opacity:0} to{transform:translateY(0);opacity:1} }
        @keyframes scan { 0%{transform:translateY(-100%)} 100%{transform:translateY(300px)} }
        @keyframes glow { 0%,100%{box-shadow:0 0 20px #00d4ff44} 50%{box-shadow:0 0 40px #00d4ff88} }
        .card-hover { transition: transform .2s, box-shadow .2s; }
        .card-hover:hover { transform: translateY(-4px); box-shadow: 0 20px 60px rgba(0,212,255,.15); }
        .btn-primary { background: linear-gradient(135deg,#00d4ff,#0080ff); color: #000; border: none; cursor: pointer; font-family: 'Orbitron', sans-serif; font-weight:700; letter-spacing:.05em; transition: opacity .2s, transform .1s; }
        .btn-primary:hover { opacity:.9; transform:scale(1.02); }
        .btn-ghost { background: transparent; border: 1px solid #00d4ff44; color: #00d4ff; cursor: pointer; transition: all .2s; font-family: 'Rajdhani',sans-serif; font-weight:600; }
        .btn-ghost:hover { background: #00d4ff15; border-color: #00d4ff; }
        .input-field { background: #0d1626; border: 1px solid #1e3a5f; color: #e8eaf0; font-family: 'Rajdhani',sans-serif; font-size:15px; transition: border-color .2s; outline:none; }
        .input-field:focus { border-color: #00d4ff; box-shadow: 0 0 0 3px #00d4ff15; }
        .nav-link { cursor: pointer; color: #8899bb; transition: color .2s; font-family:'Rajdhani',sans-serif; font-weight:600; font-size:15px; letter-spacing:.05em; text-transform:uppercase; }
        .nav-link:hover, .nav-link.active { color: #00d4ff; }
        .tag-chip { display:inline-flex; align-items:center; gap:4px; padding:2px 10px; border-radius:2px; font-size:11px; font-weight:700; letter-spacing:.1em; text-transform:uppercase; border: 1px solid #00d4ff33; color: #00d4ff; background: #00d4ff11; font-family:'Orbitron',sans-serif; }
        .category-badge { display:inline-block; padding:2px 10px; border-radius:2px; font-size:10px; font-weight:700; letter-spacing:.15em; text-transform:uppercase; font-family:'Orbitron',sans-serif; }
        .grid-overlay { background-image: linear-gradient(#00d4ff08 1px,transparent 1px), linear-gradient(90deg,#00d4ff08 1px,transparent 1px); background-size: 40px 40px; }
        .markdown-body h2 { font-family:'Orbitron',sans-serif; color:#00d4ff; font-size:18px; margin:24px 0 12px; letter-spacing:.05em; border-left:3px solid #00d4ff; padding-left:12px; }
        .markdown-body h3 { color:#8899bb; font-size:15px; margin:16px 0 8px; font-weight:700; text-transform:uppercase; letter-spacing:.1em; }
        .markdown-body p { line-height:1.8; color:#c0ccdd; margin-bottom:12px; font-size:16px; }
        .markdown-body strong { color:#e8eaf0; font-weight:700; }
        .markdown-body ul, .markdown-body ol { margin:12px 0 12px 24px; color:#c0ccdd; line-height:1.8; }
        .markdown-body li { margin-bottom:4px; }
        .toast-enter { animation: slide-in .3s ease; }
        textarea.input-field { resize: vertical; }
        .shimmer { background: linear-gradient(90deg,#0d1626,#1e3a5f,#0d1626); background-size:200% 100%; animation: shimmer 2s infinite; }
        @keyframes shimmer { 0%{background-position:200%} 100%{background-position:-200%} }
        .stat-card { background: linear-gradient(135deg,#0d1626,#091221); border:1px solid #1e3a5f; border-radius:4px; }
        .scan-line { position:absolute;width:100%;height:2px;background:linear-gradient(90deg,transparent,#00d4ff44,transparent);animation:scan 4s linear infinite;pointer-events:none; }
        .hero-text { background: linear-gradient(135deg,#fff,#00d4ff); -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text; }
      `}</style>

      {/* ── NAVBAR ── */}
      <nav style={{ background: "#06091288", backdropFilter: "blur(20px)", borderBottom: "1px solid #1e3a5f", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 24px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }} onClick={() => navTo("home")}>
            <div style={{ width: 36, height: 36, background: "linear-gradient(135deg,#00d4ff,#0055ff)", borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icon name="drone" size={20} />
            </div>
            <div>
              <div className="orbitron" style={{ fontSize: 16, fontWeight: 800, color: "#fff", lineHeight: 1, letterSpacing: ".05em" }}>VYOMGARUD</div>
              <div className="mono" style={{ fontSize: 9, color: "#00d4ff", letterSpacing: ".2em" }}>AEROSPACE INTELLIGENCE</div>
            </div>
          </div>

          <div style={{ display: "flex", gap: 28, alignItems: "center" }}>
            {["home"].map(v => (
              <span key={v} className={`nav-link ${view === v ? "active" : ""}`} onClick={() => navTo(v)}>{v}</span>
            ))}
            {isLoggedIn && (
              <span className={`nav-link ${view === "admin" ? "active" : ""}`} onClick={() => navTo("admin")}>Dashboard</span>
            )}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {isLoggedIn ? (
              <>
                <button className="btn-primary" style={{ padding: "8px 16px", borderRadius: 4, fontSize: 12 }}
                  onClick={() => { setEditingPost(null); setView("editor"); }}>
                  + NEW POST
                </button>
                <button className="btn-ghost" style={{ padding: "8px 16px", borderRadius: 4, fontSize: 12 }}
                  onClick={handleLogout}>
                  LOGOUT
                </button>
              </>
            ) : (
              <button className="btn-ghost" style={{ padding: "8px 20px", borderRadius: 4, fontSize: 13 }}
                onClick={() => navTo("login")}>
                ADMIN LOGIN
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* ── TOAST ── */}
      {toast && (
        <div className="toast-enter" style={{
          position: "fixed", top: 80, right: 24, zIndex: 9999, padding: "12px 20px",
          background: toast.type === "success" ? "#00d4ff22" : "#ff444422",
          border: `1px solid ${toast.type === "success" ? "#00d4ff" : "#ff4444"}`,
          borderRadius: 4, display: "flex", alignItems: "center", gap: 10,
          backdropFilter: "blur(10px)", color: "#fff"
        }}>
          <Icon name={toast.type === "success" ? "check" : "warning"} size={16} />
          <span className="orbitron" style={{ fontSize: 12, letterSpacing: ".05em" }}>{toast.msg}</span>
        </div>
      )}

      {/* ── VIEWS ── */}
      {view === "home" && (
        <HomeView
          posts={filteredPosts}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          filterTag={filterTag}
          setFilterTag={setFilterTag}
          sortBy={sortBy}
          setSortBy={setSortBy}
          viewMode={viewMode}
          setViewMode={setViewMode}
          openPost={openPost}
          allPosts={posts.filter(p => p.status === "published" && !isExpired(p))}
        />
      )}

      {view === "post" && selectedPost && (
        <PostView
          post={selectedPost}
          navBack={() => navTo("home")}
          openPost={openPost}
          related={posts
            .filter(p =>
              (p._id !== selectedPost._id && p.id !== selectedPost.id) &&
              p.status === "published"
            )
            .slice(0, 3)}
        />
      )}

      {view === "admin" && isLoggedIn && (
        <AdminView
          posts={posts}
          onDelete={handleDeletePost}
          onEdit={(p) => { setEditingPost(p); setView("editor"); }}
          onTogglePin={handleTogglePin}
          tab={adminTab}
          setTab={setAdminTab}
          openPost={openPost}
        />
      )}

      {view === "editor" && isLoggedIn && (
        <EditorView
          post={editingPost}
          onSave={handleSavePost}
          onCancel={() => navTo("admin")}
        />
      )}

      {view === "login" && (
        <LoginView
          form={loginForm}
          setForm={setLoginForm}
          onLogin={handleLogin}
          error={loginError}
          navBack={() => navTo("home")}
        />
      )}

      {/* ── FOOTER ── */}
      <footer style={{ borderTop: "1px solid #1e3a5f", background: "#06091288", padding: "40px 24px 24px", marginTop: 60 }}>
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 32, marginBottom: 32 }}>
            <div>
              <div className="orbitron" style={{ fontSize: 20, fontWeight: 800, marginBottom: 8 }}>VYOMGARUD</div>
              <div className="mono" style={{ fontSize: 11, color: "#00d4ff", letterSpacing: ".2em", marginBottom: 12 }}>AEROSPACE INTELLIGENCE PLATFORM</div>
              <p style={{ color: "#556677", fontSize: 14, lineHeight: 1.7 }}>India's premier technical blogging platform for UAV and aerospace-defense insights.</p>
            </div>
            <div>
              <div className="orbitron" style={{ fontSize: 12, fontWeight: 700, color: "#00d4ff", letterSpacing: ".1em", marginBottom: 12 }}>PLATFORM</div>
              {["About", "Editorial Guidelines", "Contribute", "API Access", "Sitemap"].map(l => (
                <div key={l} style={{ color: "#556677", fontSize: 14, marginBottom: 6 }}>{l}</div>
              ))}
            </div>
            <div>
              <div className="orbitron" style={{ fontSize: 12, fontWeight: 700, color: "#00d4ff", letterSpacing: ".1em", marginBottom: 12 }}>SYSTEM STATUS</div>
              {[["MongoDB", "CONNECTED"], ["Express API", "ONLINE"], ["React Frontend", "ACTIVE"], ["Node.js Server", "RUNNING"]].map(([k, v]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <span className="mono" style={{ color: "#556677", fontSize: 12 }}>{k}</span>
                  <span className="mono" style={{ color: "#00d4ff", fontSize: 12 }}>{v}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ borderTop: "1px solid #1e3a5f", paddingTop: 16, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
            <span className="mono" style={{ color: "#334455", fontSize: 11 }}>© 2025 VyomGarud Aerospace Intelligence · Built with MERN Stack</span>
            <span className="mono" style={{ color: "#334455", fontSize: 11 }}>MongoDB · Express.js · React · Node.js</span>
          </div>
        </div>
      </footer>
    </div>
  );
}