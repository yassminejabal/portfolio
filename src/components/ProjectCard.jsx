import React from 'react';

export function ProjectCard({ title, desc, tech }) {
  return (
    <div className="group bg-[#0b031a]/60 border border-white/10 p-6 rounded-2xl hover:border-[#a855f7]/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_10px_40px_-10px_rgba(168,85,247,0.4)] relative overflow-hidden">
      {/* Effet dyal reflét mli katdir hover */}
      <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-5 group-hover:animate-[shine_1.5s_ease-in-out]"></div>
      
      <h3 className="text-xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#a855f7] group-hover:to-pink-500 transition-all duration-300 mb-3">{title}</h3>
      <p className="text-gray-400 text-sm mb-5 leading-relaxed">{desc}</p>

      <div className="flex flex-wrap gap-2">
        {tech.map((t) => (
          <span key={t} className="text-xs bg-[#a855f7]/10 text-[#d8a8ff] px-3 py-1 rounded-full border border-[#a855f7]/20 group-hover:border-[#a855f7]/50 transition-colors">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}