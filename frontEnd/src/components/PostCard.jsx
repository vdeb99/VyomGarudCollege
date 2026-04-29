import React from 'react';
import Icon from "./Icon";
import { isExpired, formatDate } from "../utils/formateDate.js";

function PostCard({ post, openPost, pinned, listMode }) {
  const expired = isExpired(post);
  const displayAuthor = post.authorName || (typeof post.author === "object" ? post.author?.name : post.author) || "Unknown";
  if (listMode) {
    return (
      <div 
        className="card-hover" 
        onClick={() => !expired && openPost(post)} 
        style={{
          background: "#0d1626", 
          border: "1px solid #1e3a5f", 
          borderRadius: 4, 
          padding: "16px 20px",
          cursor: expired ? "not-allowed" : "pointer", 
          opacity: expired ? 0.5 : 1,
          display: "flex", 
          gap: 16, 
          alignItems: "center"
        }}
      >
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
            {pinned && <Icon name="pin" size={12} />}
            {expired && (
              <span className="tag-chip" style={{ color: "#ff6644", borderColor: "#ff6644" }}>
                EXPIRED
              </span>
            )}
          </div>
          <h3 className="orbitron" style={{ fontSize: 15, fontWeight: 700, color: "#fff", marginBottom: 4 }}>
            {post.title}
          </h3>
          <p style={{ color: "#667788", fontSize: 13, marginBottom: 0 }}>
            {post.excerpt?.slice(0, 100)}...
          </p>
        </div>

        <div style={{ flexShrink: 0, textAlign: "right" }}>
          <div className="mono" style={{ color: "#445566", fontSize: 11 }}>
            {formatDate(post.publishedAt)}
          </div>
          <div style={{ color: "#556677", fontSize: 12, marginTop: 4, display: "flex", gap: 8, justifyContent: "flex-end" }}>
            <span><Icon name="eye" size={12} /> {post.views?.toLocaleString()}</span>
            <span><Icon name="clock" size={12} /> {post.readTime}m</span>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div 
      className="card-hover" 
      onClick={() => !expired && openPost(post)} 
      style={{
        background: "#0d1626", 
        border: `1px solid ${pinned ? "#00d4ff33" : "#1e3a5f"}`,
        borderRadius: 4, 
        cursor: expired ? "not-allowed" : "pointer", 
        opacity: expired ? 0.5 : 1,
        overflow: "hidden", 
        display: "flex", 
        flexDirection: "column"
      }}
    >
      <div style={{ height: 4, background: pinned ? "#00d4ff" : "transparent" }} />
      
      <div style={{ padding: "16px 20px", flex: 1, display: "flex", flexDirection: "column" }}>
        {/* Badges Row */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
            {pinned && (
              <span title="Pinned" style={{ color: "#00d4ff" }}>
                <Icon name="pin" size={12} />
              </span>
            )}
          </div>
          {expired && (
            <span className="tag-chip" style={{ color: "#ff6644", borderColor: "#ff6644" }}>
              EXPIRED
            </span>
          )}
        </div>

        {/* Content */}
        <h3 className="orbitron" style={{ fontSize: 15, fontWeight: 700, color: "#e8eaf0", marginBottom: 10, lineHeight: 1.4 }}>
          {post.title}
        </h3>
        <p style={{ color: "#7888aa", fontSize: 14, lineHeight: 1.7, flex: 1, marginBottom: 16 }}>
          {post.excerpt?.slice(0, 120)}...
        </p>

        {/* Tags */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginBottom: 16 }}>
          {post.tags?.slice(0, 3).map(t => (
            <span key={t} className="tag-chip">{t}</span>
          ))}
        </div>

        {/* Footer */}
        <div style={{ borderTop: "1px solid #1e3a5f", paddingTop: 12, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ color: "#fff", fontSize: 13, fontWeight: 500 }}>
              {displayAuthor}
            </div>
            <div className="mono" style={{ color: "#445566", fontSize: 10 }}>
              {formatDate(post.publishedAt)}
            </div>
          </div>
          
          <div style={{ display: "flex", gap: 12, color: "#445566", fontSize: 12 }}>
            <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <Icon name="eye" size={12} />
              {post.views?.toLocaleString()}
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <Icon name="clock" size={12} />
              {post.readTime}m
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PostCard;