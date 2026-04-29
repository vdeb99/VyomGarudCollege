import React from 'react'
import Icon from "../components/Icon";
import { isExpired, formatDate } from "../utils/formateDate.js";

function PostView({ post, navBack, related, openPost }) {
    const renderContent = (content) => {
      if (!content) return <p style={{ color: "#556677" }}>No content available</p>;
    
      return content.split("\n").map((line, i) => {
        if (line.startsWith("## ")) return <h2 key={i}>{line.slice(3)}</h2>;
        if (line.startsWith("### ")) return <h3 key={i}>{line.slice(4)}</h3>;
        if (line.startsWith("**") && line.endsWith("**")) return <p key={i}><strong>{line.slice(2, -2)}</strong></p>;
        if (line.startsWith("- ")) return <li key={i} style={{ marginLeft: 20 }}>{line.slice(2)}</li>;
        if (/^\d+\./.test(line)) return <li key={i} style={{ marginLeft: 20 }}>{line.replace(/^\d+\.\s/, "")}</li>;
        if (line.trim() === "") return <br key={i} />;
    
        const parts = line.split(/\*\*(.*?)\*\*/);
        return (
          <p key={i}>
            {parts.map((part, j) =>
              j % 2 === 1 ? <strong key={j}>{part}</strong> : part
            )}
          </p>
        );
      });
    };
  
    return (
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "32px 24px" }}>
        <button onClick={navBack} className="btn-ghost" style={{ padding: "8px 16px", borderRadius: 4, fontSize: 12, marginBottom: 32, display: "flex", alignItems: "center", gap: 8 }}>
          ← BACK TO ARTICLES
        </button>
  
        <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 32, alignItems: "start" }}>
          <article>
            {/* Header */}
            <div style={{ borderBottom: "1px solid #1e3a5f", paddingBottom: 24, marginBottom: 32 }}>
              <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 16 }}>
                {post.pinned && <span style={{ color: "#00d4ff", display: "flex", alignItems: "center", gap: 4, fontSize: 12 }}><Icon name="pin" size={14} /> PINNED</span>}
              </div>
              <h1 className="orbitron" style={{ fontSize: "clamp(22px,3vw,38px)", fontWeight: 900, color: "#fff", lineHeight: 1.2, marginBottom: 16 }}>{post.title}</h1>
              <p style={{ color: "#8899bb", fontSize: 17, lineHeight: 1.7, marginBottom: 20 }}>{post.excerpt}</p>
              <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg,#00d4ff,#0055ff)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Icon name="user" size={16} />
                  </div>
                  <div>
                    <div style={{ color: "#e8eaf0", fontWeight: 700, fontSize: 14 }}>{post.author?.name || post.authorName}</div>
                    <div className="mono" style={{ color: "#445566", fontSize: 11 }}>{post.authorRole}</div>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 20, color: "#556677", fontSize: 13, alignItems: "center" }}>
                  <span className="mono">{formatDate(post.publishedAt)}</span>
                  <span style={{ display: "flex", alignItems: "center", gap: 4 }}><Icon name="clock" size={13} /> {post.readTime} min read</span>
                  <span style={{ display: "flex", alignItems: "center", gap: 4 }}><Icon name="eye" size={13} /> {(post.views || 0).toLocaleString()} views</span>
                </div>
              </div>
            </div>
  
            {/* Tags */}
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 32 }}>
              {(post.tags || []).map((t, i) => (
                <span key={`${t}-${i}`} className="tag-chip">{t}</span>
              ))}
            </div>
  
            {/* Content */}
            <div className="markdown-body">{renderContent(post.content)}</div>
  
            {/* Expiry Notice */}
            {post.expiresAt && (
              <div style={{ marginTop: 32, padding: "12px 16px", background: "#ff664411", border: "1px solid #ff664455", borderRadius: 4, display: "flex", gap: 10, alignItems: "center" }}>
                <Icon name="warning" size={16} />
                <span className="mono" style={{ fontSize: 12, color: "#ff9966" }}>This article expires on {formatDate(post.expiresAt)}</span>
              </div>
            )}
          </article>
  
          {/* Sidebar */}
          <aside style={{ position: "sticky", top: 80 }}>
            <div style={{ background: "#0d1626", border: "1px solid #1e3a5f", borderRadius: 4, padding: 20, marginBottom: 20 }}>
              <div className="orbitron" style={{ fontSize: 11, fontWeight: 700, color: "#00d4ff", letterSpacing: ".15em", marginBottom: 16 }}>RELATED ARTICLES</div>
              {related.length === 0 ? <p style={{ color: "#445566", fontSize: 13 }}>No related articles</p> :
                related.map(r => (
                  <div key={r._id || r.id} onClick={() => openPost(r)} style={{ cursor: "pointer", paddingBottom: 12, marginBottom: 12, borderBottom: "1px solid #1e3a5f" }}
                    onMouseEnter={e => e.currentTarget.style.opacity = ".8"} onMouseLeave={e => e.currentTarget.style.opacity = "1"}>
                    <div className="orbitron" style={{ fontSize: 13, fontWeight: 700, color: "#e8eaf0", marginBottom: 4, lineHeight: 1.4 }}>{r.title}</div>
                    <div className="mono" style={{ fontSize: 11, color: "#445566" }}>
                        {r.authorName || (typeof r.author === 'object' ? r.author.name : 'Unknown')} · {r.readTime}m
                    </div>
                  </div>
                ))
              }
            </div>
  
            <div style={{ background: "#0d1626", border: "1px solid #1e3a5f", borderRadius: 4, padding: 20 }}>
              <div className="orbitron" style={{ fontSize: 11, fontWeight: 700, color: "#00d4ff", letterSpacing: ".15em", marginBottom: 16 }}>ARTICLE METADATA</div>
              {[
                ["Read Time", `${post.readTime} minutes`], 
                ["Views", (post.views || 0).toLocaleString()], 
                ["Published", formatDate(post.publishedAt)], 
                ["Expires", post.expiresAt ? formatDate(post.expiresAt) : "Never"]
              ].map(([k, v]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                  <span style={{ color: "#445566", fontSize: 13 }}>{k}</span>
                  <span className="mono" style={{ color: "#aabbcc", fontSize: 12 }}>{v}</span>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    );
  }
  
export default PostView;