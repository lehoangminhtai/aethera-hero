import React from 'react';
import { ArrowUpRight } from 'lucide-react';

type Project = {
  title: string;
  year: string;
  kind: string;
  /** Product: what it does */
  summary: string;
  /** Role: what I built */
  role: string;
  /** Engineering: capabilities visible in the shipped code */
  engineering: string[];
  /** Technology */
  stack: string[];
  url: string;
  /** Real screenshot of the live site, 1280×800 */
  image: string;
  featured?: boolean;
};

// Facts below are taken from each live site's UI and shipped source; edit freely, nothing here is estimated.
const projects: Project[] = [
  {
    title: 'Dev Life',
    year: '2026',
    kind: 'Personal project · Browser game',
    summary:
      'A career simulation game: you start on day one at a Saigon outsourcing company and grow from junior developer to full-stack engineer through coworkers, clients and real bugs.',
    role: 'Solo — game concept, content, UI and engineering.',
    engineering: [
      'Isometric office world rendered on Canvas 2D with keyboard and mouse controls',
      'Save system with local backups plus cloud sync that never overwrites a save with more progress',
      'Encounter, phase and code-lab systems split into focused modules',
    ],
    stack: ['JavaScript', 'Canvas 2D', 'LocalStorage', 'Vercel'],
    url: 'https://devlife-three.vercel.app/',
    image: '/projects/devlife.webp',
    featured: true,
  },
  {
    title: 'Engineering Mastery',
    year: '2026',
    kind: 'Personal project · Learning platform',
    summary:
      'Interview preparation for software engineers: 67 lessons, 365 quick questions, labs, production incidents, system design and a timed mock interviewer.',
    role: 'Solo — product design and full-stack build.',
    engineering: [
      'Spaced-repetition review scheduled with FSRS-6',
      'Progress, reviews, bookmarks and settings persisted through a queued API client',
      'Interactive knowledge map of topic areas',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'D3', 'Vercel'],
    url: 'https://engineer-mastery.vercel.app/',
    image: '/projects/engineering-mastery.webp',
    featured: true,
  },
  {
    title: 'Backend Engineering World',
    year: '2026',
    kind: 'Personal project · Knowledge map',
    summary:
      'An explorable world of 122 backend topics, from Foundation Village to AI Frontier, with step-by-step paths, missions, XP and a progress dashboard.',
    role: 'Solo — curriculum, world design and front-end build.',
    engineering: [
      'Zoomable isometric world and knowledge graph drawn with Canvas 2D',
      'Prerequisite links, priority levels and status filters across every topic',
      'Large content set organised into per-domain data modules',
    ],
    stack: ['JavaScript', 'Canvas 2D', 'LocalStorage', 'Vercel'],
    url: 'https://engineer-word.vercel.app/',
    image: '/projects/backend-world.webp',
    featured: true,
  },
  {
    title: 'FDE 3D Roadmap',
    year: '2026',
    kind: 'Personal project · Learning path',
    summary:
      'A 3D board-game roadmap for Forward Deployed Engineers: 17 modules across 8 stages, with lessons, comics, quick quizzes and progress tracking.',
    role: 'Solo — content and front-end build.',
    engineering: ['3D board scene with zoomable stages', 'Next-step suggestions driven by saved progress'],
    stack: ['JavaScript', 'Three.js', 'LocalStorage'],
    url: 'https://forward-deployed-engineer-peach.vercel.app/',
    image: '/projects/fde-roadmap.webp',
  },
  {
    title: 'Lên Production',
    year: '2026',
    kind: 'Personal project · Interactive story',
    summary:
      'A chat-style comic where mentor Khoa teaches deployment from zero: VPS, SSH, nginx, systemd, HTTPS, CI/CD and incident handling.',
    role: 'Solo — story, content and front-end build.',
    engineering: ['Auto-play chat engine with XP progression', 'Personal notes saved in the browser'],
    stack: ['JavaScript', 'LocalStorage', 'Web Audio'],
    url: 'https://production-comic.vercel.app/',
    image: '/projects/len-production.webp',
  },
];

// Card pattern: the whole card is clickable through the title link's ::after overlay (stretched link),
// so screen readers get a short link name while the rest of the card stays readable text.
const hoverIn =
  'transition-all duration-300 [@media(hover:hover)]:opacity-0 group-hover:!opacity-100 group-focus-within:!opacity-100 group-hover:!translate-x-0 group-hover:!translate-y-0 group-focus-within:!translate-x-0 group-focus-within:!translate-y-0';

const Preview: React.FC<{ project: Project; eager?: boolean }> = ({ project, eager }) => (
  <figure className="relative aspect-[16/10] overflow-hidden rounded-lg border border-black/10 bg-neutral-100">
    <img
      src={project.image}
      alt={`Screenshot of ${project.title}`}
      width={1280}
      height={800}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.035] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
    />
    {/* Always visible on touch screens; slides in on hover/focus where hover exists */}
    <span
      aria-hidden
      className={`absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-hero-black/85 px-3.5 py-1.5 text-xs font-medium text-hero-white [@media(hover:hover)]:translate-y-2 ${hoverIn}`}
    >
      Visit live site <ArrowUpRight className="h-3.5 w-3.5" />
    </span>
  </figure>
);

const Meta: React.FC<{ project: Project; index: number }> = ({ project, index }) => (
  <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium uppercase tracking-[0.14em] text-hero-black/70">
    <span className="font-display text-base normal-case tracking-normal text-hero-black">
      {String(index + 1).padStart(2, '0')}
    </span>
    <span>
      {project.year} · {project.kind}
    </span>
  </p>
);

const Title: React.FC<{ project: Project; size: string }> = ({ project, size }) => (
  <h3 className={`font-display ${size} leading-[1.05] text-hero-black`} style={{ letterSpacing: '-0.8px' }}>
    <a
      href={project.url}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-start gap-2 outline-none after:absolute after:inset-0 after:rounded-xl after:content-['']"
    >
      {project.title}
      <span className="sr-only"> (opens in a new tab)</span>
      <ArrowUpRight
        aria-hidden
        className={`mt-1 h-6 w-6 shrink-0 [@media(hover:hover)]:-translate-x-1 [@media(hover:hover)]:translate-y-1 ${hoverIn}`}
      />
    </a>
  </h3>
);

const Stack: React.FC<{ stack: string[] }> = ({ stack }) => (
  <ul className="flex flex-wrap gap-2" aria-label="Technologies">
    {stack.map((tech) => (
      <li key={tech} className="rounded-md border border-black/15 bg-white/70 px-2.5 py-1 text-xs font-medium text-hero-black">
        {tech}
      </li>
    ))}
  </ul>
);

const cardClass =
  'surface group relative rounded-xl transition-all duration-500 hover:shadow-[0_24px_60px_-30px_rgba(0,0,0,0.45)] has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-hero-black has-[a:focus-visible]:ring-offset-4';

const FeaturedProject: React.FC<{ project: Project; index: number }> = ({ project, index }) => {
  const flip = index % 2 === 1;
  return (
    <article data-reveal className={`${cardClass} grid items-center gap-8 p-4 sm:p-6 lg:grid-cols-12 lg:gap-12 lg:p-8`}>
      <div className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
        <Preview project={project} eager={index === 0} />
      </div>
      <div className={`space-y-5 px-1 lg:col-span-5 ${flip ? 'lg:order-1' : ''}`}>
        <Meta project={project} index={index} />
        <Title project={project} size="text-4xl sm:text-5xl" />
        <p className="text-base leading-relaxed text-hero-black/85 sm:text-[17px]">{project.summary}</p>
        <dl className="space-y-4 border-t border-black/10 pt-5 text-sm leading-relaxed">
          <div>
            <dt className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-hero-black/70">Role</dt>
            <dd className="text-hero-black">{project.role}</dd>
          </div>
          <div>
            <dt className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-hero-black/70">Engineering</dt>
            <dd>
              <ul className="space-y-1.5 text-hero-black">
                {project.engineering.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span aria-hidden className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-hero-black/50" />
                    {item}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
        <Stack stack={project.stack} />
      </div>
    </article>
  );
};

const CompactProject: React.FC<{ project: Project; index: number; delay: number }> = ({ project, index, delay }) => (
  <article
    data-reveal
    style={{ '--delay': `${delay}s` } as React.CSSProperties}
    className={`${cardClass} flex h-full flex-col gap-5 p-4 sm:p-6`}
  >
    <Preview project={project} />
    <div className="flex flex-1 flex-col gap-4 px-1">
      <Meta project={project} index={index} />
      <Title project={project} size="text-3xl sm:text-4xl" />
      <p className="text-[15px] leading-relaxed text-hero-black/85">{project.summary}</p>
      <dl className="space-y-2 border-t border-black/10 pt-4 text-sm leading-relaxed text-hero-black">
        <div>
          <dt className="inline font-semibold">Role · </dt>
          <dd className="inline">{project.role}</dd>
        </div>
        <div>
          <dt className="inline font-semibold">Engineering · </dt>
          <dd className="inline">{project.engineering.join('; ')}.</dd>
        </div>
      </dl>
      <div className="mt-auto pt-1">
        <Stack stack={project.stack} />
      </div>
    </div>
  </article>
);

const ProjectsSection: React.FC = () => {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="relative z-10 mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <header className="mb-14 grid gap-6 md:mb-20 md:grid-cols-12 md:items-end" data-reveal>
        <div className="md:col-span-7">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-hero-black/70">Selected Work</p>
          <h2 className="font-display text-5xl text-hero-black sm:text-6xl md:text-7xl" style={{ letterSpacing: '-1.5px' }}>
            Projects
          </h2>
        </div>
        <p className="text-base leading-relaxed text-hero-black/85 md:col-span-5 md:text-[17px]">
          Five personal products I designed and shipped in 2026: games, learning tools and interactive stories for engineers. All
          of them are live, so open any project to try it.
        </p>
      </header>

      <div className="space-y-10 sm:space-y-14">
        {featured.map((project, i) => (
          <FeaturedProject key={project.title} project={project} index={i} />
        ))}
      </div>

      <div className="mt-10 grid gap-8 sm:mt-14 md:grid-cols-2">
        {rest.map((project, i) => (
          <CompactProject key={project.title} project={project} index={featured.length + i} delay={(i % 2) * 0.12} />
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;
