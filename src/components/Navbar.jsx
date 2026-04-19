import React from 'react';

export function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-[#02000f]/70 backdrop-blur-xl border-b border-white/5 shadow-[0_10px_30px_rgba(0,0,0,0.3)] transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* LOGO ANIMÉ */}
        <a href="#home" className="text-2xl font-black tracking-tighter hover:scale-105 transition-transform duration-300 cursor-pointer flex items-center gap-1">
          <span className="text-[#a855f7]">&lt;</span>
          <span className="bg-gradient-to-r from-[#a855f7] via-pink-500 to-[#a855f7] bg-[length:200%_auto] animate-text-gradient text-transparent bg-clip-text">
            Yassmine Jabal
          </span>
          <span className="text-pink-500"> /&gt;</span>
        </a>

        <div className="hidden md:flex space-x-10 text-[13px] font-bold uppercase tracking-[0.2em] text-gray-400">
          <a href="#home" className="relative group hover:text-white transition-colors duration-300 py-2">
            Home
            <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-[#a855f7] to-pink-500 transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a href="#skills" className="relative group hover:text-white transition-colors duration-300 py-2">
            Skills
            <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-[#a855f7] to-pink-500 transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a href="#projects" className="relative group hover:text-white transition-colors duration-300 py-2">
            Projects
            <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-[#a855f7] to-pink-500 transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a href="#experience" className="relative group hover:text-white transition-colors duration-300 py-2">
            Experience
            <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-[#a855f7] to-pink-500 transition-all duration-300 group-hover:w-full"></span>
          </a>
        </div>

        {/* BOUTON "LET'S TALK" */}
        <div className="hidden md:block">
          <a href="#contact" className="relative group inline-flex items-center justify-center px-6 py-2.5 text-sm font-bold text-white rounded-full bg-white/5 border border-white/10 overflow-hidden transition-all duration-300 hover:scale-105 hover:border-[#a855f7]/50 hover:shadow-[0_0_20px_rgba(168,85,247,0.3)]">
            <div className="absolute inset-0 w-full h-full group-hover:animate-[shine_1.5s_ease-in-out] bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
            <span className="relative z-10 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
              Hire Me
            </span>
          </a>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;