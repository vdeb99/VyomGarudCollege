import React from 'react';
import Icon from "./Icon";

function Toast({ toast }) {
  if (!toast) return null;

  const isSuccess = toast.type === "success";

  return (
    <div 
      className={`
        fixed top-24 right-6 z-[9999] px-5 py-3 
        backdrop-blur-md flex items-center gap-3
        border-l-4 transition-all duration-300 animate-in fade-in slide-in-from-right-4
        ${isSuccess 
          ? "bg-tactical-blue/10 border-tactical-blue shadow-[0_0_20px_rgba(0,212,255,0.1)]" 
          : "bg-missile-red/10 border-missile-red shadow-[0_0_20px_rgba(255,68,68,0.1)]"}
      `}
    >
      {/* HUD Corner Accents */}
      <div className={`absolute top-0 right-0 w-2 h-2 border-t border-r ${isSuccess ? "border-tactical-blue" : "border-missile-red"}`} />
      
      <div className={`flex items-center justify-center ${isSuccess ? "text-tactical-blue" : "text-missile-red"}`}>
        <Icon 
          name={isSuccess ? "check" : "warning"} 
          size={18} 
          className={isSuccess ? "" : "animate-pulse"} 
        />
      </div>

      <div className="flex flex-col">
        <span className="font-mono text-[9px] uppercase opacity-60 tracking-[0.2em] mb-0.5">
          {isSuccess ? "System_Report" : "System_Critical"}
        </span>
        <span className="font-orbitron text-[11px] font-bold text-white tracking-wider uppercase">
          {toast.msg}
        </span>
      </div>
    </div>
  );
}

export default Toast;