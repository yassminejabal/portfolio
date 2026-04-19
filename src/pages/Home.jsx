import React from 'react';
import ProjectCard from '../components/ProjectCard';
import SkillCard from '../components/SkillCard';
import ExperienceCard from '../components/ExperienceCard';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#02000f] text-white pt-16 relative overflow-hidden">
      
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#a855f7] rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-blob"></div>
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-pink-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-32 left-1/2 w-96 h-96 bg-purple-900 rounded-full mix-blend-multiply filter blur-[128px] opacity-30 animate-blob animation-delay-4000"></div>

      <div className="relative z-10">
        <section className="pt-24 pb-20 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h1 className="text-5xl md:text-7xl font-black leading-tight">
              Bonjour, je suis <br />
              <span className="bg-gradient-to-r from-[#a855f7] via-pink-500 to-[#a855f7] bg-[length:200%_auto] animate-text-gradient text-transparent bg-clip-text">
                Yassmine Jabal
              </span>
            </h1>

            <h2 className="text-xl text-gray-300 font-mono bg-white/5 inline-block px-4 py-2 rounded-lg border border-white/10">
              &lt; Full-Stack Developer /&gt;
            </h2>

            <p className="text-gray-400 max-w-lg text-lg leading-relaxed">
              Développeuse Full Stack spécialisée en <span className="text-[#a855f7] font-semibold">PHP/Laravel</span>. 
              Je conçois des applications web robustes, scalables et modernes.
            </p>
          </div>

          <div className="flex justify-center relative">
            <div className="relative animate-float">
              <div className="absolute -inset-1 bg-gradient-to-r from-[#a855f7] to-pink-600 rounded-2xl blur opacity-30"></div>
              <img
                src="/src/assets/profile.png"
                alt="Yassmine Jabal Profile"
                className="relative w-72 rounded-2xl border border-white/10 shadow-2xl object-cover"
              />
            </div>
          </div>
        </section>

        <section className="py-20 px-6 max-w-5xl mx-auto text-center relative">
          <h2 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gray-500 via-white to-gray-500 mb-8 tracking-widest">
            PROFILE
          </h2>
          <div className="bg-white/[0.02] border border-white/5 p-8 rounded-3xl backdrop-blur-sm hover:bg-white/[0.04] transition-colors duration-500">
            <p className="text-gray-300 leading-relaxed text-lg">
              Développeuse Full Stack en formation à YouCode (UM6P), spécialisée en PHP/Laravel,
              je développe des applications web en respectant MVC et SOLID.
              <br /><br />
              J’ai réalisé des projets comme RareCare et EasyColoc, avec des technologies modernes
              (Laravel, MySQL, Tailwind, JavaScript).
              <br /><br />
              <span className="inline-block mt-4 px-6 py-3 bg-gradient-to-r from-[#a855f7]/20 to-pink-500/20 border border-[#a855f7]/30 rounded-full text-white font-medium animate-pulse">
                🚀 Actuellement à la recherche d’un stage de 2 mois à partir de mai 2026.
              </span>
            </p>
          </div>
        </section>

        <section className="py-20 px-6 max-w-6xl mx-auto">
          <h2 className="text-4xl font-black text-center text-white mb-12 tracking-widest drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]">SKILLS</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <SkillCard title="Backend" skills={["PHP", "Laravel", "REST API", "MySQL"]} />
            <SkillCard title="Frontend" skills={["React", "Tailwind", "Bootstrap", "JavaScript"]} />
            <SkillCard title="Tools" skills={["GitHub", "Docker", "Figma", "Jira", "Trello"]} />
            <SkillCard title="Methodology" skills={["Scrum", "Agile", "UML", "SOLID"]} />
          </div>
        </section>

        <section className="py-20 px-6 max-w-6xl mx-auto">
          <h2 className="text-4xl font-black text-center mb-12 text-white tracking-widest drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]">PROJECTS</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <ProjectCard
              title="EasyColoc"
              desc="Application de gestion de colocation pour suivre les dépenses et répartir les dettes avec une interface intuitive."
              tech={["Laravel", "MySQL", "JS", "Tailwind"]}
            />
            <ProjectCard
              title="RareCare"
              desc="Application médicale sécurisée pour gérer les données complexes des patients atteints de maladies rares."
              tech={["Laravel", "JWT", "Docker", "Swagger"]}
            />
          </div>
        </section>

        <section className="py-20 px-6 max-w-4xl mx-auto">
          <h2 className="text-4xl font-black text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-[#a855f7] to-pink-500 tracking-widest">FORMATION</h2>
          <div className="space-y-6 pl-4 border-l-2 border-[#a855f7]/30">
            <div className="relative">
              <div className="absolute -left-[21px] top-6 w-3 h-3 bg-[#a855f7] rounded-full shadow-[0_0_10px_#a855f7]"></div>
              <ExperienceCard
                role="Full Stack Developer Trainee"
                company="YouCode (UM6P)"
                duree="2025 - 2026"
                desc="Formation intensive en développement web moderne, orientée projets et apprentissage par la pratique."
              />
            </div>
            <div className="relative mt-8">
              <div className="absolute -left-[21px] top-6 w-3 h-3 bg-gray-600 rounded-full"></div>
              <ExperienceCard
                role="Baccalauréat Sciences Physiques"
                company="Lycée"
                duree="2024 - 2025"
                desc="Formation scientifique avec focus sur la logique, la résolution de problèmes et les mathématiques."
              />
            </div>
          </div>
        </section>

        <section className="py-20 px-6 max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-10 bg-white/[0.01] border border-white/5 rounded-3xl p-10">
            <div>
              <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#a855f7] to-pink-500 mb-6 flex items-center gap-3">
                <span>🌍</span> Langues
              </h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors group">
                  <span className="w-2 h-2 rounded-full bg-[#a855f7] group-hover:scale-150 transition-transform"></span>
                  Français
                </li>
                <li className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors group">
                  <span className="w-2 h-2 rounded-full bg-[#a855f7] group-hover:scale-150 transition-transform"></span>
                  Arabe
                </li>
                <li className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors group">
                  <span className="w-2 h-2 rounded-full bg-[#a855f7] group-hover:scale-150 transition-transform"></span>
                  Amazighe
                </li>
                <li className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors group">
                  <span className="w-2 h-2 rounded-full bg-[#a855f7] group-hover:scale-150 transition-transform"></span>
                  Anglais
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#a855f7] to-pink-500 mb-6 flex items-center gap-3">
                <span>🧠</span> Soft Skills
              </h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors group">
                  <span className="w-2 h-2 rounded-full bg-pink-500 group-hover:scale-150 transition-transform"></span>
                  Résolution de problèmes
                </li>
                <li className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors group">
                  <span className="w-2 h-2 rounded-full bg-pink-500 group-hover:scale-150 transition-transform"></span>
                  Gestion du temps
                </li>
                <li className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors group">
                  <span className="w-2 h-2 rounded-full bg-pink-500 group-hover:scale-150 transition-transform"></span>
                  Adaptabilité
                </li>
                <li className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors group">
                  <span className="w-2 h-2 rounded-full bg-pink-500 group-hover:scale-150 transition-transform"></span>
                  Travail en équipe
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="py-24 px-6 text-center relative">
          <div className="w-full h-px bg-gradient-to-r from-transparent via-[#a855f7]/50 to-transparent absolute top-0 left-0"></div>
          
          <h2 className="text-4xl font-black text-white mb-10 tracking-widest drop-shadow-[0_0_10px_rgba(168,85,247,0.8)]">LET'S CONNECT</h2>
          
          <div className="flex flex-col items-center gap-4 text-lg">
            <a href="tel:0697858898" className="text-gray-300 hover:text-[#a855f7] flex items-center gap-3 transition-colors hover:scale-110 duration-300">
              📞 <span className="font-mono">0697858898</span>
            </a>
            <p className="text-gray-300 flex items-center gap-3">
              📍 <span>Marrakech (mobile)</span>
            </p>
            <a href="mailto:jabalyassmine2007@gmail.com" className="text-gray-300 hover:text-[#a855f7] flex items-center gap-3 transition-colors hover:scale-110 duration-300">
              ✉️ <span>jabalyassmine2007@gmail.com</span>
            </a>
          </div>

          <div className="mt-12 flex justify-center gap-8">
            <a href="https://github.com/yassminejabal" className="px-8 py-3 rounded-full bg-white/5 border border-white/10 text-white font-medium hover:bg-[#a855f7] hover:border-[#a855f7] hover:shadow-[0_0_20px_rgba(168,85,247,0.5)] transition-all duration-300 hover:-translate-y-1">
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/yassmine-jabal-3232b9399/" className="px-8 py-3 rounded-full bg-white/5 border border-white/10 text-white font-medium hover:bg-blue-600 hover:border-blue-600 hover:shadow-[0_0_20px_rgba(37,99,235,0.5)] transition-all duration-300 hover:-translate-y-1">
              LinkedIn
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}