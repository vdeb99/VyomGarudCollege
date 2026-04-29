import { useState } from "react";
import Icon from "../components/Icon";
import { TAGS } from "../utils/constants";
import { slugify } from "../utils/formateDate.js";

function EditorView({ post, onSave, onCancel }) {
    const [form, setForm] = useState(post || {
      title: "", 
      slug: "", 
      excerpt: "", 
      content: "", 
      tags: [], 
      authorName: "", 
      authorRole: "",
      readTime: 5, 
      pinned: false, 
      featured: false, 
      status: "published", 
      expiresAt: "", 
      coverGradient: "from-blue-600 to-cyan-400"
    });
    const [selectedTags, setSelectedTags] = useState(post?.tags || []);
    const [previewMode, setPreviewMode] = useState(false);
  
    const update = (key, val) => setForm(f => ({ ...f, [key]: val }));
  
    const toggleTag = (tag) => {
      setSelectedTags(prev => prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]);
    };
  
    const handleSubmit = () => {
      if (!form.title || !form.excerpt || !form.content || !form.authorName) {
        alert("Please fill all required fields: Title, Excerpt, Content, Author");
        return;
      }
      onSave({ ...form, tags: selectedTags, slug: form.slug || slugify(form.title) });
    };
  
    return (
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "32px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32, flexWrap: "wrap", gap: 16 }}>
          <div>
            <div className="mono" style={{ color: "#00d4ff", fontSize: 11, letterSpacing: ".3em", marginBottom: 4 }}>// {post ? "EDIT ARTICLE" : "NEW ARTICLE"}</div>
            <h2 className="orbitron" style={{ fontSize: 24, fontWeight: 900 }}>{post ? "EDIT ARTICLE" : "CREATE NEW ARTICLE"}</h2>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button className="btn-ghost" onClick={() => setPreviewMode(!previewMode)} style={{ padding: "10px 20px", borderRadius: 4, fontSize: 12 }}>
              {previewMode ? "← EDITOR" : "PREVIEW →"}
            </button>
            <button className="btn-ghost" onClick={onCancel} style={{ padding: "10px 20px", borderRadius: 4, fontSize: 12 }}>CANCEL</button>
            <button className="btn-primary" onClick={handleSubmit} style={{ padding: "10px 24px", borderRadius: 4, fontSize: 12 }}>
              {post ? "UPDATE POST" : "PUBLISH POST"}
            </button>
          </div>
        </div>
  
        {previewMode ? (
          <div style={{ background: "#0d1626", border: "1px solid #1e3a5f", borderRadius: 4, padding: 32 }}>
            <div className="orbitron" style={{ fontSize: 28, fontWeight: 900, marginBottom: 12, color: "#fff" }}>{form.title || "Untitled Article"}</div>
            <p style={{ color: "#8899bb", fontSize: 16, marginBottom: 24 }}>{form.excerpt}</p>
            <div className="markdown-body" style={{ whiteSpace: "pre-wrap", color: "#c0ccdd", lineHeight: 1.8 }}>{form.content}</div>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 24, alignItems: "start" }}>
            {/* Main Form */}
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <Field label="ARTICLE TITLE *">
                <input value={form.title} onChange={e => { update("title", e.target.value); update("slug", slugify(e.target.value)); }}
                  className="input-field" style={{ width: "100%", padding: "12px 16px", borderRadius: 4, fontSize: 16 }}
                  placeholder="Enter compelling article title..." />
              </Field>
              <Field label="URL SLUG">
                <input value={form.slug} onChange={e => update("slug", e.target.value)}
                  className="input-field mono" style={{ width: "100%", padding: "10px 16px", borderRadius: 4, fontSize: 13, color: "#00d4ff" }}
                  placeholder="article-url-slug" />
              </Field>
              <Field label="EXCERPT / ABSTRACT *">
                <textarea value={form.excerpt} onChange={e => update("excerpt", e.target.value)}
                  className="input-field" rows={3} style={{ width: "100%", padding: "12px 16px", borderRadius: 4, fontSize: 14 }}
                  placeholder="Brief technical summary for article preview (150-250 words recommended)..." />
              </Field>
              <Field label="ARTICLE CONTENT * (Markdown supported)">
                <textarea value={form.content} onChange={e => update("content", e.target.value)}
                  className="input-field mono" rows={18} style={{ width: "100%", padding: "12px 16px", borderRadius: 4, fontSize: 13, lineHeight: 1.8 }}
                  placeholder={`## Introduction\n\nWrite your technical content here. Supports Markdown-style headings (## H2, ### H3) and **bold text**.\n\n## Key Concepts\n\nDetailed technical content...`} />
              </Field>
              <Field label="TAGS">
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {TAGS.map(t => (
                    <span key={t} onClick={() => toggleTag(t)} className="tag-chip"
                      style={{ cursor: "pointer", background: selectedTags.includes(t) ? "#00d4ff33" : "#00d4ff0a", opacity: selectedTags.includes(t) ? 1 : .5 }}>
                      {t}
                    </span>
                  ))}
                </div>
              </Field>
            </div>
  
            {/* Sidebar Settings */}
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ background: "#0d1626", border: "1px solid #1e3a5f", borderRadius: 4, padding: 20 }}>
                <div className="orbitron" style={{ fontSize: 11, color: "#00d4ff", letterSpacing: ".15em", marginBottom: 16 }}>PUBLICATION SETTINGS</div>
                <Field label="AUTHOR NAME *">
                  <input value={form.authorName} onChange={e => update("authorName", e.target.value)} className="input-field"
                    style={{ width: "100%", padding: "10px 12px", borderRadius: 4, fontSize: 14 }} placeholder="e.g. Dr. Arjun Mehta" />
                </Field>
                <Field label="AUTHOR ROLE">
                  <input value={form.authorRole} onChange={e => update("authorRole", e.target.value)} className="input-field"
                    style={{ width: "100%", padding: "10px 12px", borderRadius: 4, fontSize: 14 }} placeholder="e.g. Aerospace Systems Engineer" />
                </Field>
                <Field label="ESTIMATED READ TIME (MINUTES)">
                  <input type="number" min={1} max={60} value={form.readTime} onChange={e => update("readTime", parseInt(e.target.value))}
                    className="input-field" style={{ width: "100%", padding: "10px 12px", borderRadius: 4, fontSize: 14 }} />
                </Field>
                <Field label="EXPIRY DATE (OPTIONAL)">
                  <input type="date" value={form.expiresAt || ""} onChange={e => update("expiresAt", e.target.value)}
                    className="input-field" style={{ width: "100%", padding: "10px 12px", borderRadius: 4, fontSize: 14 }} />
                </Field>
                <Field label="STATUS">
                  <select value={form.status} onChange={e => update("status", e.target.value)} className="input-field"
                    style={{ width: "100%", padding: "10px 12px", borderRadius: 4, fontSize: 14, cursor: "pointer" }}>
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                  </select>
                </Field>
                <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 10 }}>
                  {[["pinned", "Pin to Top"], ["featured", "Featured Article"]].map(([key, label]) => (
                    <label key={key} style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
                      <div onClick={() => update(key, !form[key])} style={{
                        width: 36, height: 20, borderRadius: 10, background: form[key] ? "#00d4ff" : "#1e3a5f",
                        transition: "background .2s", position: "relative", cursor: "pointer"
                      }}>
                        <div style={{ position: "absolute", top: 2, left: form[key] ? 18 : 2, width: 16, height: 16, borderRadius: "50%", background: "#fff", transition: "left .2s" }} />
                      </div>
                      <span style={{ color: "#8899bb", fontSize: 13, fontWeight: 600 }}>{label}</span>
                    </label>
                  ))}
                </div>
              </div>
  
              <div style={{ background: "#0d1626", border: "1px solid #1e3a5f", borderRadius: 4, padding: 20 }}>
                <div className="orbitron" style={{ fontSize: 11, color: "#00d4ff", letterSpacing: ".15em", marginBottom: 16 }}>WRITING GUIDE</div>
                <div style={{ color: "#445566", fontSize: 12, lineHeight: 1.8 }}>
                  <div className="mono" style={{ color: "#00d4ff88", marginBottom: 4 }}>## Heading 2</div>
                  <div className="mono" style={{ color: "#00d4ff88", marginBottom: 4 }}>### Heading 3</div>
                  <div className="mono" style={{ color: "#00d4ff88", marginBottom: 4 }}>**Bold Text**</div>
                  <div className="mono" style={{ color: "#00d4ff88", marginBottom: 4 }}>- Bullet Point</div>
                  <div className="mono" style={{ color: "#00d4ff88" }}>1. Numbered Item</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }
  
  function Field({ label, children }) {
    return (
      <div>
        <label style={{ display: "block", fontFamily: "'Orbitron',sans-serif", fontSize: 10, fontWeight: 700, color: "#556677", letterSpacing: ".15em", marginBottom: 8 }}>{label}</label>
        {children}
      </div>
    );
  }
  
export default EditorView;