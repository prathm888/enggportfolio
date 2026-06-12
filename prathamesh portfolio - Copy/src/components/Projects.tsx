import { useState, useEffect, useRef, useCallback } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

const PROJECTS = [
  {
    number: '01',
    title: 'Miniature Press-fit Model',
    tools: ['Fusion 360', 'Parametric CAD', 'DFM'],
    description:
      'Engineered a precision press-fit model demonstrating expertise in 3D CAD, parametric design, and Design for Manufacturing (DFM). Optimised tolerances for a perfect interference fit.',
    highlight: 'Mechanical Design',
    color: '#3b82f6',
  },
  {
    number: '02',
    title: 'Mars Rover Replica & PMU',
    tools: ['Power Electronics', 'BMS', 'Systems Integration'],
    description:
      'Designed mechanical systems and a full Power Management Unit (PMU) for a university Mars Rover replica. Applied skills in power electronics, battery management, and systems integration.',
    highlight: 'Power Systems',
    color: '#f59e0b',
  },
  {
    number: '03',
    title: 'SMART Attendance System',
    tools: ['Raspberry Pi', 'Image Processing', 'PHP', 'IoT'],
    description:
      'Developed an IoT attendance system using Raspberry Pi and image processing. Features cloud data logging via PHP, providing real-time dashboards and automated roll-call reports.',
    highlight: 'IoT & Embedded',
    color: '#10b981',
  },
  {
    number: '04',
    title: 'Low Voltage Protection Circuit',
    tools: ['MOSFET', 'Analog Design', 'PCB Layout'],
    description:
      'Designed an analog LVP circuit using MOSFETs to prevent battery deep-discharge damage. Proficient in component selection, circuit simulation, and PCB layout.',
    highlight: 'Circuit Design',
    color: '#ef4444',
  },
  {
    number: '05',
    title: 'VAJRA 2.0 — Smart Farming',
    tools: ['Drones', 'IoT', 'Agriculture Tech'],
    description:
      'A smart alternative to agricultural drones for pesticide spraying. Solves the problem of pesticide poisoning at a fraction of the cost, with additional smart farming features.',
    highlight: 'Innovation',
    color: '#8b5cf6',
  },
  {
    number: '06',
    title: 'SMART NFC Business Card',
    tools: ['NFC', 'Web Dashboard', 'Digital Identity'],
    description:
      'A smart digital business card replacing traditional paper cards. Paired with a physical NFC card and a live digital dashboard for contact monitoring and analytics.',
    highlight: 'Connected Devices',
    color: '#06b6d4',
  },
  {
    number: '07',
    title: 'Stair-Climbing Wheelchair',
    tools: ['Mechanical Design', 'Robotics', 'Accessibility'],
    description:
      'A specially designed wheelchair capable of climbing staircases with ease. Focused on accessibility engineering, structural analysis, and human-centric mechanical design.',
    highlight: 'Social Impact',
    color: '#f43f5e',
  },
];

const CARD_WIDTH  = 380;  // px
const CARD_GAP    = 20;   // px
const AUTO_MS     = 3000; // 3 s per slide

export default function Projects() {
  const [active,   setActive]   = useState(0);
  const [paused,   setPaused]   = useState(false);
  const intervalRef             = useRef<ReturnType<typeof setInterval> | null>(null);

  const goNext = useCallback(() => {
    setActive(a => (a + 1) % PROJECTS.length);
  }, []);

  const goPrev = () => setActive(a => (a - 1 + PROJECTS.length) % PROJECTS.length);

  // Auto-advance
  useEffect(() => {
    if (paused) return;
    intervalRef.current = setInterval(goNext, AUTO_MS);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [paused, goNext]);

  // Reset timer when user manually changes slide
  const jumpTo = (i: number) => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setActive(i);
    if (!paused) {
      intervalRef.current = setInterval(goNext, AUTO_MS);
    }
  };

  return (
    <section id="projects" className="py-28 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-16">
          <div>
            <span className="section-label">Work</span>
            <h2 className="section-title mt-3">Projects</h2>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-3">
            {/* Pause / Play */}
            <button
              onClick={() => setPaused(p => !p)}
              aria-label={paused ? 'Play auto-slider' : 'Pause auto-slider'}
              className="w-10 h-10 rounded-full card-glass flex items-center justify-center transition-all hover:scale-105"
              style={{ color: 'hsl(var(--fg))' }}
            >
              {paused
                ? <Play  className="w-4 h-4 fill-current" />
                : <Pause className="w-4 h-4 fill-current" />}
            </button>

            <button
              onClick={goPrev}
              aria-label="Previous"
              className="w-10 h-10 rounded-full card-glass flex items-center justify-center transition-all hover:scale-105"
              style={{ color: 'hsl(var(--fg))' }}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <span className="text-sm tabular-nums" style={{ color: 'hsl(var(--fg-muted))' }}>
              {active + 1} / {PROJECTS.length}
            </span>

            <button
              onClick={goNext}
              aria-label="Next"
              className="w-10 h-10 rounded-full card-glass flex items-center justify-center transition-all hover:scale-105"
              style={{ color: 'hsl(var(--fg))' }}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mb-8 h-0.5 w-full rounded-full overflow-hidden" style={{ background: 'hsl(var(--card-border))' }}>
          <div
            className="h-full rounded-full"
            style={{
              width: `${((active + 1) / PROJECTS.length) * 100}%`,
              background: PROJECTS[active].color,
              transition: 'width 0.5s ease, background 0.4s ease',
            }}
          />
        </div>

        {/* Sliding track */}
        <div
          className="relative overflow-hidden"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div
            className="flex gap-5 transition-transform duration-500 ease-in-out"
            style={{
              transform: `translateX(calc(-${active} * ${CARD_WIDTH + CARD_GAP}px))`,
            }}
          >
            {PROJECTS.map((p, i) => (
              <ProjectCard
                key={p.number}
                project={p}
                isActive={i === active}
                onClick={() => jumpTo(i)}
              />
            ))}
          </div>
        </div>

        {/* Dot indicators */}
        <div className="mt-8 flex gap-1.5 justify-center">
          {PROJECTS.map((_, i) => (
            <button
              key={i}
              onClick={() => jumpTo(i)}
              className="rounded-full transition-all duration-300"
              style={{
                width:      i === active ? '24px' : '7px',
                height:     '7px',
                background: i === active ? PROJECTS[active].color : 'hsl(var(--card-border))',
              }}
              aria-label={`Go to project ${i + 1}`}
            />
          ))}
        </div>

        {/* Auto-slide label */}
        <p className="mt-4 text-center text-xs" style={{ color: 'hsl(var(--fg-muted))' }}>
          {paused ? '⏸ Paused — hover to pause, click ▶ to resume' : '▶ Auto-sliding every 3s — hover to pause'}
        </p>

      </div>
    </section>
  );
}

function ProjectCard({
  project,
  isActive,
  onClick,
}: {
  project: typeof PROJECTS[0];
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className="shrink-0 card-glass rounded-2xl p-7 flex flex-col gap-5 cursor-pointer select-none"
      style={{
        width:      `${CARD_WIDTH}px`,
        border:     isActive ? `1.5px solid ${project.color}66` : undefined,
        opacity:    isActive ? 1 : 0.55,
        transform:  isActive ? 'scale(1)' : 'scale(0.96)',
        transition: 'all 0.4s ease',
        boxShadow:  isActive ? `0 8px 32px -4px ${project.color}33` : 'none',
      }}
    >
      {/* Top row */}
      <div className="flex items-start justify-between">
        <span className="text-xs font-bold tracking-widest" style={{ color: project.color }}>
          {project.number}
        </span>
        <span
          className="text-[10px] font-semibold px-2.5 py-1 rounded-full"
          style={{ background: project.color + '20', color: project.color }}
        >
          {project.highlight}
        </span>
      </div>

      {/* Title */}
      <h3
        className="text-xl leading-snug"
        style={{ fontFamily: "'Instrument Serif', serif", color: 'hsl(var(--fg))' }}
      >
        {project.title}
      </h3>

      {/* Description */}
      <p className="text-sm leading-relaxed flex-1" style={{ color: 'hsl(var(--fg-muted))' }}>
        {project.description}
      </p>

      {/* Tools */}
      <div className="flex flex-wrap gap-1.5">
        {project.tools.map(t => (
          <span
            key={t}
            className="text-xs px-2.5 py-1 rounded-md border"
            style={{ borderColor: 'hsl(var(--card-border))', color: 'hsl(var(--fg-muted))' }}
          >
            {t}
          </span>
        ))}
      </div>

      {/* CTA */}
      <div className="flex items-center gap-1 text-sm font-medium mt-1" style={{ color: project.color }}>
        Read More <ArrowRight className="w-3.5 h-3.5" />
      </div>
    </div>
  );
}
