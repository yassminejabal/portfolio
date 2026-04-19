import React from "react";
export function ExperienceCard({ role, company, duree, desc }) {
  return (
    <div className="relative group overflow-hidden bg-[#0b031a]/60 border border-white/10 p-6 rounded-2xl hover:border-[#a855f7]/60 transition-all duration-500 hover:shadow-[0_0_30px_rgba(168,85,247,0.15)]">
      {/* Bande animée f l-jnb */}
      <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-[#a855f7] to-transparent transform -translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
      
      <h3 className="text-xl font-bold text-white group-hover:text-[#a855f7] transition-colors duration-300">{role}</h3>
      <p className="text-[#a855f7] text-sm font-semibold mt-1">@{company}</p>
      <span className="inline-block bg-white/5 px-2 py-1 rounded text-gray-400 text-xs mt-2">{duree}</span>
      <p className="text-gray-400 mt-4 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}

