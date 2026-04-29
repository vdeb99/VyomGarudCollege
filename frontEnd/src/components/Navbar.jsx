import React from 'react';
import Icon from "./Icon";

function Navbar({ isLoggedIn, setIsLoggedIn, navTo, view, setView, setEditingPost, showToast }) {
  return (
    <nav className="sticky top-0 z-50 bg-stealth-black/80 backdrop-blur-xl border-b border-tactical-blue/30 shadow-[0_4px_20px_rgba(0,212,255,0.1)]">
      {/* Top Accent Strip */}
      <div className="h-[2px] w-full bg-linear-to-r from-transparent via-tactical-blue/50 to-transparent" />
      
      <div className="max-w-[1400px] mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* Logo Section */}
        <div 
          className="flex items-center gap-3 cursor-pointer group" 
          onClick={() => navTo("home")}
        >
          <div className="relative w-10 h-10 bg-linear-to-br from-tactical-blue to-blue-700 rounded-sm flex items-center justify-center transition-transform group-hover:scale-105">
            <Icon name="drone" size={22} className="text-stealth-black" />
            {/* Corner Brackets for Icon */}
            <div className="absolute -top-1 -left-1 w-2 h-2 border-t border-l border-tactical-blue opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="absolute -bottom-1 -right-1 w-2 h-2 border-b border-r border-tactical-blue opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <div className="flex flex-col">
            <span className="font-orbitron text-lg font-black tracking-wider text-white leading-none">
              VYOM<span className="text-tactical-blue">GARUD</span>
            </span>
            <span className="font-mono text-[9px] text-tactical-blue/70 tracking-[0.25em] uppercase">
              Aerospace Intel
            </span>
          </div>
        </div>

        {/* Navigation Nodes */}
        <div className="hidden md:flex items-center gap-8">
          <button 
            onClick={() => navTo("home")}
            className={`font-mono text-[11px] tracking-widest uppercase transition-colors cursor-pointer ${
              view === "home" ? "text-tactical-blue" : "text-slate-400 hover:text-white"
            }`}
          >
            [ 01_HOME ]
          </button>
          
          {isLoggedIn && (
            <button 
              onClick={() => navTo("admin")}
              className={`font-mono text-[11px] tracking-widest uppercase transition-colors cursor-pointer ${
                view === "admin" ? "text-tactical-blue" : "text-slate-400 hover:text-white"
              }`}
            >
              [ 02_DASHBOARD ]
            </button>
          )}
        </div>

        {/* Tactical Actions */}
        <div className="flex items-center gap-4">
          {isLoggedIn ? (
            <>
              <button 
                className="bg-tactical-blue hover:bg-tactical-blue/90 text-stealth-black font-orbitron text-[10px] font-bold py-2 px-4 rounded-sm transition-all flex items-center gap-2"
                onClick={() => { setEditingPost(null); setView("editor"); }}
              >
                <Icon name="plus" size={14} /> NEW_ENTRY
              </button>
              
              <button 
                className="border border-missile-red/50 text-missile-red hover:bg-missile-red/10 font-mono text-[10px] py-2 px-4 rounded-sm transition-all"
                onClick={() => { setIsLoggedIn(false); navTo("home"); showToast("Logged out", "info"); }}
              >
                DISCONNECT
              </button>
            </>
          ) : (
            <button 
              className="group relative overflow-hidden border border-tactical-blue/30 px-6 py-2 rounded-sm transition-all hover:border-tactical-blue"
              onClick={() => navTo("login")}
            >
              <div className="absolute inset-0 bg-tactical-blue/5 translate-y-full group-hover:translate-y-0 transition-transform" />
              <span className="relative font-orbitron text-[11px] font-bold text-tactical-blue tracking-widest">
                ADMIN_ACCESS
              </span>
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;