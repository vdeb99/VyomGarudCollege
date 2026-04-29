import React from 'react'

function CategoriesView({ categories, posts, openPost, getCategory, setFilterCategory }) {
    return (
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "40px 24px" }}>
        <div className="orbitron" style={{ fontSize: 11, color: "#00d4ff", letterSpacing: ".3em", marginBottom: 8 }}>// TAXONOMY</div>
        <h2 className="orbitron" style={{ fontSize: 32, fontWeight: 900, marginBottom: 8 }}>ARTICLE CATEGORIES</h2>
        <p style={{ color: "#556677", fontSize: 15, marginBottom: 40 }}>Browse aerospace and UAV content organized by domain and system type.</p>
  
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(340px,1fr))", gap: 20 }}>
          {categories.map(cat => {
            const catPosts = posts.filter(p => p.categoryId === cat.id);
            return (
              <div key={cat.id} className="card-hover" style={{ background: "#0d1626", border: `1px solid ${cat.color}33`, borderRadius: 4, overflow: "hidden", cursor: "pointer" }}
                onClick={() => setFilterCategory(cat.id)}>
                <div style={{ height: 3, background: `linear-gradient(90deg,${cat.color},${cat.color}44)` }} />
                <div style={{ padding: 20 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                    <span className="category-badge" style={{ background: `${cat.color}22`, color: cat.color, fontSize: 11 }}>{cat.name}</span>
                    <span className="orbitron" style={{ fontSize: 20, fontWeight: 900, color: cat.color }}>{catPosts.length}</span>
                  </div>
                  <div className="mono" style={{ color: "#445566", fontSize: 11, marginBottom: 16 }}>{catPosts.length} ARTICLES</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {catPosts.slice(0, 3).map(p => (
                      <div key={p.id} onClick={e => { e.stopPropagation(); openPost(p); }}
                        style={{ color: "#8899bb", fontSize: 13, cursor: "pointer", padding: "6px 0", borderBottom: "1px solid #1e3a5f" }}
                        onMouseEnter={e => e.currentTarget.style.color = "#e8eaf0"} onMouseLeave={e => e.currentTarget.style.color = "#8899bb"}>
                        {p.title}
                      </div>
                    ))}
                  </div>
                  {catPosts.length === 0 && <div style={{ color: "#334455", fontSize: 13, fontStyle: "italic" }}>No articles yet</div>}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }
  

export default CategoriesView