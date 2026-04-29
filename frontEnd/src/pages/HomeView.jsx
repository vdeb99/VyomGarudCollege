import PostCard from "../components/PostCard";
import Icon from "../components/Icon";
import { TAGS } from "../utils/constants";

function HomeView({ posts, searchQuery, setSearchQuery, filterTag, setFilterTag, viewMode, openPost, allPosts }) {
  const pinnedPosts = posts.filter(p => p.pinned);
  const regularPosts = posts.filter(p =>
    searchQuery || filterTag !== "all" ? true : !p.pinned
  );
  const getAuthorName = (post) => {
    if (post.authorName) return post.authorName;
    if (post.author && typeof post.author === "object") {
      return post.author.name || "Unknown";
    }
    return post.author || "Unknown";
  };

  return (
    <div>
      {/* ── Hero ── */}
      <div className="grid-overlay" style={{ padding: "60px 24px 40px", position: "relative", overflow: "hidden" }}>
        <div className="scan-line" />
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <div style={{ maxWidth: 700 }}>
            <div className="mono" style={{ color: "#00d4ff", fontSize: 12, letterSpacing: ".3em", marginBottom: 16, opacity: .8 }}>
              // AEROSPACE INTELLIGENCE PLATFORM v2.5
            </div>
            <h1 className="orbitron hero-text" style={{ fontSize: "clamp(28px,5vw,56px)", fontWeight: 900, lineHeight: 1.1, marginBottom: 20, letterSpacing: "-.02em" }}>
              UAV & AEROSPACE<br />INSIGHTS HUB
            </h1>
            <p style={{ color: "#8899bb", fontSize: 17, lineHeight: 1.7, marginBottom: 32, maxWidth: 550 }}>
              Technical intelligence on unmanned systems, defense technology, and aerospace innovation — curated by engineers and defense analysts.
            </p>

            {/* Search Bar */}
            <div style={{ display: "flex", gap: 0, maxWidth: 520 }}>
              <div style={{ position: "relative", flex: 1 }}>
                <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "#556677" }}>
                  <Icon name="search" size={16} />
                </span>
                <input
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search articles, authors, topics..."
                  className="input-field"
                  style={{ width: "100%", padding: "14px 14px 14px 42px", borderRadius: "4px 0 0 4px", fontSize: 15 }}
                />
              </div>
              <button className="btn-primary" style={{ padding: "14px 24px", borderRadius: "0 4px 4px 0", fontSize: 13, letterSpacing: ".05em" }}>
                SEARCH
              </button>
            </div>
          </div>

          {/* Stats Bar */}
          <div style={{ display: "flex", gap: 32, marginTop: 40, flexWrap: "wrap" }}>
            {[
              ["ARTICLES",    allPosts.length],
              ["AUTHORS",     new Set(allPosts.map(p => getAuthorName(p))).size],
              ["TOTAL READS", allPosts.reduce((s, p) => s + (p.views || 0), 0).toLocaleString()],
            ].map(([k, v]) => (
              <div key={k}>
                <div className="orbitron" style={{ fontSize: "clamp(20px,3vw,32px)", fontWeight: 900, color: "#fff" }}>{v}</div>
                <div className="mono" style={{ fontSize: 10, color: "#556677", letterSpacing: ".2em" }}>{k}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Pinned Posts ── */}
      {pinnedPosts.length > 0 && !searchQuery && filterTag === "all" && (
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "32px 24px 0" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
            <Icon name="pin" size={14} />
            <span className="orbitron" style={{ fontSize: 11, fontWeight: 700, color: "#00d4ff", letterSpacing: ".2em" }}>
              PINNED INTELLIGENCE
            </span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 16 }}>
            {pinnedPosts.map(p => (
              <PostCard
                key={p._id || p.id}
                post={p}
                openPost={openPost}
                pinned
              />
            ))}
          </div>
        </div>
      )}

      {/* ── Filters ── */}
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "32px 24px 16px" }}>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <span
            onClick={() => setFilterTag("all")}
            className="tag-chip"
            style={{ cursor: "pointer", background: filterTag === "all" ? "#00d4ff22" : "" }}
          >
            ALL TAGS
          </span>
          {TAGS.map(t => (
            <span
              key={t}
              onClick={() => setFilterTag(t)}
              className="tag-chip"
              style={{ cursor: "pointer", background: filterTag === t ? "#00d4ff22" : "", opacity: filterTag === t ? 1 : .6 }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* ── Posts Grid / List ── */}
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 24px 48px" }}>
        {posts.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 24px", color: "#556677" }}>
            <div className="orbitron" style={{ fontSize: 14, letterSpacing: ".2em", marginBottom: 12 }}>NO ARTICLES FOUND</div>
            <p style={{ fontSize: 14 }}>Try adjusting your search or filters</p>
          </div>
        ) : (
          <div style={{
            display: "grid",
            gridTemplateColumns: viewMode === "grid" ? "repeat(auto-fill,minmax(320px,1fr))" : "1fr",
            gap: viewMode === "grid" ? 20 : 12
          }}>
            {regularPosts.map(p => (
              <PostCard
                key={p._id || p.id}
                post={p}
                openPost={openPost}
                listMode={viewMode === "list"}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default HomeView;