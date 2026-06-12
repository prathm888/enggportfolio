import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { Cpu, Code2, Wrench, Layers, Star } from 'lucide-react';

const SKILL_GROUPS = [
  {
    icon: <Cpu className="w-5 h-5" />,
    title: 'Hardware & Electronics',
    color: '#3b82f6',
    skills: [
      { name: 'Circuit Design', level: 90 },
      { name: 'Power Management (BMS)', level: 85 },
      { name: 'Sensor Integration', level: 88 },
      { name: 'Motor Control', level: 80 },
      { name: 'PCB Layout (KiCAD)', level: 75 },
    ],
  },
  {
    icon: <Code2 className="w-5 h-5" />,
    title: 'Programming & Embedded',
    color: '#8b5cf6',
    skills: [
      { name: 'C / C++', level: 82 },
      { name: 'Python', level: 65 },
      { name: 'JavaScript / React', level: 70 },
      { name: 'HTML5 & CSS3', level: 78 },
      { name: 'Java', level: 55 },
    ],
  },
  {
    icon: <Wrench className="w-5 h-5" />,
    title: 'CAD & Manufacturing',
    color: '#f59e0b',
    skills: [
      { name: 'Fusion 360', level: 90 },
      { name: 'AutoCAD / LaserCAD', level: 85 },
      { name: 'SolidWorks', level: 72 },
      { name: 'Ultimaker Cura (3D Print)', level: 88 },
      { name: 'CO₂ Laser Cutting', level: 80 },
    ],
  },
  {
    icon: <Layers className="w-5 h-5" />,
    title: 'Tools & Platforms',
    color: '#10b981',
    skills: [
      { name: 'MATLAB & Simulink', level: 70 },
      { name: 'Android Studio', level: 60 },
      { name: 'Figma & WordPress', level: 65 },
      { name: 'Adobe Photoshop CS6', level: 58 },
      { name: 'VS Code', level: 92 },
    ],
  },
];

const PROFESSIONAL_SKILLS = [
  { label: 'Good Communication', icon: '🗣️' },
  { label: 'Good Presentation Skills', icon: '🎤' },
  { label: '3D Modelling', icon: '🧊' },
  { label: 'SRM-20 Operating', icon: '⚙️' },
  { label: 'CO₂ Laser Cutting', icon: '🔆' },
  { label: 'Fusion 360 Designing', icon: '✏️' },
  { label: 'Freelancing', icon: '💼' },
  { label: 'Team Leadership', icon: '🤝' },
];

const SOFTWARE_LIST = [
  { name: 'Fusion 360',         category: 'CAD' },
  { name: 'AutoCAD',            category: 'CAD' },
  { name: 'LaserCAD',           category: 'CAD' },
  { name: 'SolidWorks',         category: 'CAD' },
  { name: 'Ultimaker Cura',     category: 'CAD' },
  { name: 'KiCAD',              category: 'Electronics' },
  { name: 'AutoCAD Electrical', category: 'Electronics' },
  { name: 'MATLAB',             category: 'Engineering' },
  { name: 'Simulink',           category: 'Engineering' },
  { name: 'Android Studio',     category: 'Dev' },
  { name: 'VS Code',            category: 'Dev' },
  { name: 'Figma',              category: 'Design' },
  { name: 'WordPress',          category: 'Design' },
  { name: 'Adobe Photoshop CS6',category: 'Design' },
];

const CATEGORY_COLORS: Record<string, string> = {
  CAD:         '#f59e0b',
  Electronics: '#3b82f6',
  Engineering: '#10b981',
  Dev:         '#8b5cf6',
  Design:      '#f43f5e',
};

function SkillCard({ group }: { group: typeof SKILL_GROUPS[0] }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <div ref={ref} className="card-glass rounded-2xl p-6">
      <div className="flex items-center gap-3 mb-6">
        <span
          className="flex items-center justify-center w-9 h-9 rounded-xl"
          style={{ background: group.color + '22', color: group.color }}
        >
          {group.icon}
        </span>
        <h3 className="font-medium text-base" style={{ color: 'hsl(var(--fg))' }}>
          {group.title}
        </h3>
      </div>

      <div className="space-y-4">
        {group.skills.map((skill, i) => (
          <div key={skill.name}>
            <div className="flex justify-between mb-1.5">
              <span className="text-sm" style={{ color: 'hsl(var(--fg))' }}>{skill.name}</span>
              <span className="text-xs font-semibold" style={{ color: group.color }}>
                {skill.level}%
              </span>
            </div>
            <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'hsl(var(--card-border))' }}>
              <div
                className="h-full rounded-full"
                style={{
                  width: inView ? `${skill.level}%` : '0%',
                  background: group.color,
                  transition: `width 0.9s ease ${i * 0.1}s`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-28 px-6" style={{ background: 'hsl(var(--bg))' }}>
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="mb-16">
          <span className="section-label">Expertise</span>
          <h2 className="section-title mt-3">Technical Skills</h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed" style={{ color: 'hsl(var(--fg-muted))' }}>
            A multi-disciplinary toolkit built across hardware, software, and manufacturing.
          </p>
        </div>

        {/* Skill bar cards */}
        <div className="grid sm:grid-cols-2 gap-6">
          {SKILL_GROUPS.map(group => (
            <SkillCard key={group.title} group={group} />
          ))}
        </div>

        {/* ── Professional Skills — HIGHLIGHTED ── */}
        <div className="mt-16">
          <div className="flex items-center gap-3 mb-6">
            <span className="section-label">Professional Skills</span>
            <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
          </div>

          {/* Glowing highlighted card grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {PROFESSIONAL_SKILLS.map(ps => (
              <div
                key={ps.label}
                className="relative rounded-2xl px-4 py-5 flex flex-col items-center text-center gap-2 cursor-default group transition-all duration-300 hover:-translate-y-1"
                style={{
                  background: 'linear-gradient(135deg, hsl(var(--card-bg)/0.9), hsl(var(--card-bg)/0.6))',
                  border: '1px solid hsl(var(--card-border))',
                  boxShadow: '0 0 0 0 transparent',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.boxShadow = '0 0 24px 2px rgba(251,191,36,0.18)';
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(251,191,36,0.4)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.boxShadow = '0 0 0 0 transparent';
                  (e.currentTarget as HTMLElement).style.borderColor = 'hsl(var(--card-border))';
                }}
              >
                <span className="text-2xl">{ps.icon}</span>
                <span className="text-xs font-medium leading-snug" style={{ color: 'hsl(var(--fg))' }}>
                  {ps.label}
                </span>
                {/* Subtle top highlight */}
                <div className="absolute top-0 inset-x-6 h-px bg-gradient-to-r from-transparent via-yellow-400/40 to-transparent rounded-full" />
              </div>
            ))}
          </div>
        </div>

        {/* ── Software Arsenal — HIGHLIGHTED ── */}
        <div className="mt-14">
          <span className="section-label mb-6 block">Software Arsenal</span>

          {/* Category-coloured badge grid */}
          <div className="flex flex-wrap gap-2.5">
            {SOFTWARE_LIST.map(sw => {
              const c = CATEGORY_COLORS[sw.category];
              return (
                <span
                  key={sw.name}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium transition-all duration-200 hover:-translate-y-0.5 cursor-default"
                  style={{
                    background: c + '18',
                    border: `1px solid ${c}44`,
                    color: c,
                  }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ background: c }}
                  />
                  {sw.name}
                </span>
              );
            })}
          </div>

          {/* Legend */}
          <div className="mt-5 flex flex-wrap gap-4">
            {Object.entries(CATEGORY_COLORS).map(([cat, c]) => (
              <span key={cat} className="flex items-center gap-1.5 text-xs" style={{ color: 'hsl(var(--fg-muted))' }}>
                <span className="w-2 h-2 rounded-full" style={{ background: c }} />
                {cat}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
