import React from 'react';

function Footer() {
  const platformLinks = ["About", "Editorial Guidelines", "Contribute", "API Access", "Sitemap"];
  const systemStatus = [
    ["MongoDB", "CONNECTED"], 
    ["Express API", "ONLINE"], 
    ["React Frontend", "ACTIVE"], 
    ["Node.js Server", "RUNNING"]
  ];

  return (
    <footer className="relative mt-16 border-t border-tactical-blue/20 bg-stealth-black/90 pt-10 pb-6 px-6 overflow-hidden">
      {/* HUD Scanline Effect */}
      <div className="absolute inset-0 pointer-events-none opacity-5 bg-grid-pattern animate-scan" />
      
      <div className="max-w-[1400px] mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-10">
          
          {/* Brand Intel */}
          <div className="space-y-4">
            <div>
              <div className="font-orbitron text-2xl font-black tracking-tighter text-white">
                VYOM<span className="text-tactical-blue">GARUD</span>
              </div>
              <div className="font-mono text-[10px] text-tactical-blue/80 tracking-[0.3em] uppercase mt-1">
                Aerospace Intelligence Platform
              </div>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed max-w-xs italic border-l-2 border-tactical-blue/30 pl-4">
              India's premier technical intelligence hub for UAV deployment and aerospace-defense innovation.
            </p>
          </div>

          {/* Empty spacer for alignment consistency */}
          <div className="hidden lg:block"></div>

          {/* Platform Links */}
          <div>
            <div className="font-orbitron text-[11px] font-bold text-tactical-blue tracking-widest uppercase mb-6 flex items-center gap-2">
              <span className="w-2 h-2 bg-tactical-blue rotate-45" /> 
              Platform Nodes
            </div>
            <ul className="space-y-2">
              {platformLinks.map(link => (
                <li key={link}>
                  <a href={`#${link}`} className="text-slate-500 text-sm hover:text-tactical-blue hover:translate-x-1 transition-all duration-300 flex items-center gap-2 group">
                    <span className="h-[1px] w-0 bg-tactical-blue group-hover:w-3 transition-all" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* System Status Readout */}
          <div className="bg-hud-gray/20 border border-tactical-blue/10 p-5 rounded-sm relative">
            {/* Corner Brackets */}
            <div className="absolute -top-[1px] -left-[1px] w-2 h-2 border-t border-l border-tactical-blue" />
            <div className="absolute -bottom-[1px] -right-[1px] w-2 h-2 border-b border-r border-tactical-blue" />
            
            <div className="font-orbitron text-[11px] font-bold text-tactical-blue tracking-widest uppercase mb-4">
              Telemetry Status
            </div>
            <div className="space-y-3">
              {systemStatus.map(([k, v]) => (
                <div key={k} className="flex justify-between items-center border-b border-white/5 pb-1">
                  <span className="font-mono text-[10px] text-slate-500 uppercase">{k}</span>
                  <span className="font-mono text-[10px] text-tactical-blue animate-pulse">
                    [{v}]
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-tactical-blue/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="font-mono text-[10px] text-slate-600 tracking-wider">
            © 2026 VYOMGARUD AEROSPACE · <span className="text-slate-700">COORD: 28.6139° N, 77.2090° E</span>
          </div>
          <div className="flex gap-4">
            {["MERN", "TAILWIND V4", "VEO"].map(tech => (
              <span key={tech} className="font-mono text-[9px] px-2 py-0.5 border border-slate-800 text-slate-600 rounded">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;