import React from 'react'
import Icon from "../components/Icon";
import { isExpired, formatDate } from "../utils/formateDate.js";

function AdminView({ posts, onDelete, onEdit, onTogglePin, tab, setTab, openPost }) {

  const totalViews = posts.reduce((s, p) => s + (p.views || 0), 0);
  const published = posts.filter(p => p.status === "published").length;
  const expired = posts.filter(p => isExpired(p)).length;

  // ✅ Safe author name extractor
  const getAuthorName = (post) => {
    if (!post.author) return "Unknown";
    if (typeof post.author === "object") return post.author.name;
    return post.author;
  };

  return (
    <div style={{ maxWidth: 1400, margin: "0 auto", padding: "32px 24px" }}>
      
      {/* Header */}
      <div style={{ marginBottom: 32 }}>
        <div className="mono" style={{ color: "#00d4ff", fontSize: 12, letterSpacing: ".3em", marginBottom: 4 }}>
          // ADMIN DASHBOARD
        </div>
        <h2 className="orbitron" style={{ fontSize: 28, fontWeight: 900 }}>
          CONTENT MANAGEMENT SYSTEM
        </h2>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 16, marginBottom: 32 }}>
        {[
          ["TOTAL POSTS", posts.length, "#00d4ff"],
          ["PUBLISHED", published, "#22c55e"],
          ["PINNED", posts.filter(p => p.pinned).length, "#a855f7"],
          ["EXPIRED", expired, "#ff6644"],
          ["TOTAL VIEWS", totalViews.toLocaleString(), "#eab308"]
        ].map(([label, val, color]) => (
          <div key={label} className="stat-card" style={{ padding: "20px 16px" }}>
            <div className="orbitron" style={{ fontSize: 28, fontWeight: 900, color }}>{val}</div>
            <div className="mono" style={{ fontSize: 10, color: "#445566", letterSpacing: ".2em", marginTop: 4 }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", borderBottom: "1px solid #1e3a5f", marginBottom: 24 }}>
        {["posts", "analytics"].map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            style={{
              padding: "10px 20px",
              background: "transparent",
              border: "none",
              cursor: "pointer",
              fontWeight: 700,
              fontSize: 12,
              color: tab === t ? "#00d4ff" : "#556677",
              borderBottom: `2px solid ${tab === t ? "#00d4ff" : "transparent"}`
            }}
          >
            {t.toUpperCase()}
          </button>
        ))}
      </div>

      {/* POSTS TAB */}
      {tab === "posts" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {posts.map(post => {
            const isPostExpired = isExpired(post);

            return (
              <div
                key={post._id}
                style={{
                  background: "#0d1626",
                  border: "1px solid #1e3a5f",
                  borderRadius: 4,
                  padding: "14px 20px",
                  display: "flex",
                  gap: 16,
                  alignItems: "center"
                }}
              >
                {/* Visual accent line - changed to a static color since categories are gone */}
                <div style={{ width: 4, height: 48, background: "#1e3a5f" }} />

                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", gap: 8, marginBottom: 4 }}>
                    {post.pinned && <Icon name="pin" size={12} />}
                    {isPostExpired && <span style={{ color: "#ff6644", fontSize: 10, fontWeight: 700 }}>EXPIRED</span>}
                  </div>

                  <div style={{ fontWeight: 700 }}>{post.title}</div>

                  <div style={{ fontSize: 12, color: "#8899bb" }}>
                    {getAuthorName(post)} · {formatDate(post.publishedAt)} · {(post.views || 0).toLocaleString()} views
                  </div>
                </div>

                <div style={{ display: "flex", gap: 8 }}>
                  <button className="btn-ghost" style={{ padding: "6px 12px", fontSize: 11 }} onClick={() => openPost(post)}>
                    <Icon name="eye" size={12} /> VIEW
                  </button>

                  <button className="btn-ghost" style={{ padding: "6px 12px", fontSize: 11 }} onClick={() => onTogglePin(post._id)}>
                    <Icon name="pin" size={12} /> {post.pinned ? "UNPIN" : "PIN"}
                  </button>

                  <button className="btn-ghost" style={{ padding: "6px 12px", fontSize: 11 }} onClick={() => onEdit(post)}>
                    <Icon name="edit" size={12} /> EDIT
                  </button>

                  <button className="btn-ghost" style={{ padding: "6px 12px", fontSize: 11, color: "#ff4444", borderColor: "#ff444433" }} onClick={() => onDelete(post._id)}>
                    <Icon name="trash" size={12} /> DELETE
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ANALYTICS TAB */}
      {tab === "analytics" && (
        <div className="stat-card" style={{ padding: "24px" }}>
          <h3 className="orbitron" style={{ fontSize: 14, color: "#00d4ff", marginBottom: 20 }}>TOP PERFORMING CONTENT</h3>
          {[...posts]
            .sort((a, b) => (b.views || 0) - (a.views || 0))
            .slice(0, 5)
            .map((p, i) => (
              <div key={p._id} style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderBottom: i < 4 ? "1px solid #1e3a5f" : "none" }}>
                <span style={{ fontWeight: 600 }}>{p.title}</span>
                <span className="mono" style={{ color: "#00d4ff" }}>{(p.views || 0).toLocaleString()} VIEWS</span>
              </div>
            ))}
        </div>
      )}
    </div>
  );
}

export default AdminView;