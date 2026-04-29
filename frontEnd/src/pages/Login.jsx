import React from 'react'
import Icon from "../components/Icon";

function Login({ form, setForm, onLogin, error, navBack }) {
    return (
      <div style={{ minHeight: "80vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
        <div style={{ width: "100%", maxWidth: 420 }}>
          <div style={{ background: "#0d1626", border: "1px solid #1e3a5f", borderRadius: 4, padding: 40, position: "relative", overflow: "hidden" }}>
            <div className="scan-line" />
            <div style={{ textAlign: "center", marginBottom: 32 }}>
              <div style={{ width: 52, height: 52, background: "linear-gradient(135deg,#00d4ff,#0055ff)", borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
                <Icon name="drone" size={24} />
              </div>
              <div className="orbitron" style={{ fontSize: 18, fontWeight: 900, marginBottom: 4 }}>ADMIN ACCESS</div>
              <div className="mono" style={{ fontSize: 11, color: "#445566", letterSpacing: ".2em" }}>VYOMGARUD CMS PORTAL</div>
            </div>
  
            <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 24 }}>
              <div>
                <label style={{ display: "block", fontFamily: "'Orbitron',sans-serif", fontSize: 10, color: "#556677", letterSpacing: ".15em", marginBottom: 8 }}>EMAIL ADDRESS</label>
                <input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  className="input-field" style={{ width: "100%", padding: "12px 16px", borderRadius: 4, fontSize: 14 }}
                  placeholder="admin@vyomgarud.in"
                  onKeyDown={e => e.key === "Enter" && onLogin()} />
              </div>
              <div>
                <label style={{ display: "block", fontFamily: "'Orbitron',sans-serif", fontSize: 10, color: "#556677", letterSpacing: ".15em", marginBottom: 8 }}>PASSWORD</label>
                <input type="password" value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                  className="input-field" style={{ width: "100%", padding: "12px 16px", borderRadius: 4, fontSize: 14 }}
                  placeholder="••••••••"
                  onKeyDown={e => e.key === "Enter" && onLogin()} />
              </div>
            </div>
  
            {error && (
              <div style={{ background: "#ff444411", border: "1px solid #ff444444", borderRadius: 4, padding: "10px 14px", marginBottom: 16, display: "flex", gap: 8, alignItems: "center" }}>
                <Icon name="warning" size={14} />
                <span className="mono" style={{ fontSize: 12, color: "#ff6666" }}>{error}</span>
              </div>
            )}
  
            <button className="btn-primary" onClick={onLogin} style={{ width: "100%", padding: "14px", borderRadius: 4, fontSize: 14, marginBottom: 16 }}>
              AUTHENTICATE
            </button>
  
            <div style={{ background: "#091221", border: "1px solid #1e3a5f", borderRadius: 4, padding: "12px 16px" }}>
              <div className="mono" style={{ fontSize: 11, color: "#445566", marginBottom: 4 }}>// DEMO CREDENTIALS</div>
              <div className="mono" style={{ fontSize: 12, color: "#667788" }}>Email: admin@vyomgarud.in</div>
              <div className="mono" style={{ fontSize: 12, color: "#667788" }}>Password: admin123</div>
            </div>
  
            <button onClick={navBack} style={{ width: "100%", marginTop: 16, background: "transparent", border: "none", color: "#445566", cursor: "pointer", fontSize: 13, fontFamily: "'Orbitron',sans-serif", letterSpacing: ".05em" }}>
              ← BACK TO ARTICLES
            </button>
          </div>
        </div>
      </div>
    );
  }

export default Login