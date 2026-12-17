import React from 'react';

const projects = [
  {
    title: 'Dev Life',
    description: 'Career simulation game: start as a junior developer on day one at a Saigon outsourcing company and grow into a full-stack engineer through coworkers, clients, and real bugs.',
    tags: ['Browser Game', 'Gamification', 'Save System'],
    year: '2026',
    url: 'https://devlife-three.vercel.app/',
  },
  {
    title: 'FDE 3D Roadmap',
    description: 'Interactive 3D board-game roadmap for Forward Deployed Engineer skills: 17 modules across stages, progress tracking, next-step suggestions, and quick Q&A.',
    tags: ['3D Web', 'Learning Path', 'Progress Tracking'],
    year: '2026',
    url: 'https://forward-deployed-engineer-peach.vercel.app/',
  },
  {
    title: 'Engineering Mastery',
    description: 'Interview prep for software engineers: spaced-repetition flashcards, follow-up question chains, production scenarios, system design, and a mock interviewer.',
    tags: ['Next.js', 'Spaced Repetition', 'System Design'],
    year: '2026',
    url: 'https://engineer-mastery.vercel.app/',
  },
  {
    title: 'Lên Production',
    description: 'Chat-style comic where mentor Khoa teaches shipping software to production from zero, with XP, auto-play, and notes saved in the browser.',
    tags: ['Interactive Story', 'Gamification', 'LocalStorage'],
    year: '2026',
    url: 'https://production-comic.vercel.app/',
  },
  {
    title: 'Backend Engineering World',
    description: 'Backend knowledge map with a zoomable knowledge graph, prerequisite-based learning paths, missions, XP, and a progress dashboard.',
    tags: ['Knowledge Graph', 'Backend', 'Learning Path'],
    year: '2026',
    url: 'https://engineer-word.vercel.app/',
  },
];

const ProjectsSection: React.FC = () => {
  return (
    <section id="projects" className="relative z-10 px-8 py-32 max-w-7xl mx-auto">
      <div className="mb-16">
        <p className="text-sm font-body text-hero-black tracking-widest uppercase mb-4 opacity-0.5">Selected Work</p>
        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-hero-black" style={{ letterSpacing: '-1.5px' }}>
          Projects
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project) => (
          <a
            key={project.title}
            href={project.url}
            target="_blank"
            rel="noreferrer"
            className="group block border border-border rounded-2xl p-8 transition-all duration-300 hover:border-hero-black/20 hover:shadow-lg cursor-pointer"
          >
            <div className="flex items-start justify-between mb-4">
              <h3 className="font-display text-2xl text-hero-black group-hover:text-hero-black/80 transition-colors">
                {project.title}
              </h3>
              <span className="text-sm font-body text-hero-black">{project.year}</span>
            </div>
            <p className="font-body text-hero-black leading-relaxed mb-6">{project.description}</p>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-body px-3 py-1 rounded-full border border-border text-hero-black"
                >
                  {tag}
                </span>
              ))}
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;
