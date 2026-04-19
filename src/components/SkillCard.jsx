import React from "react";
export function SkillCard({ title, skills }) {
  return (
    <div className="relative group rounded-2xl">
      <div className="absolute -inset-0.5 bg-gradient-to-r from-[#a855f7] to-pink-600 rounded-2xl blur opacity-0 group-hover:opacity-60 transition duration-500"></div>
      
      <div className="relative h-full bg-[#0b031a]/90 backdrop-blur-xl border border-[#a855f7]/30 p-6 rounded-2xl transition-all duration-500 transform group-hover:-translate-y-3 group-hover:scale-[1.02]">
        <h3 className="text-transparent bg-clip-text bg-gradient-to-r from-[#a855f7] to-pink-400 font-bold mb-4 uppercase text-xs tracking-widest">
          {title}
        </h3>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span key={skill} className="bg-white/5 text-gray-200 text-xs px-3 py-1 rounded-md border border-white/10 hover:bg-[#a855f7]/20 hover:border-[#a855f7]/50 transition-colors duration-300 cursor-default">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}