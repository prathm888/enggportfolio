import { Trophy, Users, Lightbulb, Briefcase } from 'lucide-react';

const ACTIVITIES = [
  {
    icon: <Trophy className="w-5 h-5" />,
    category: 'Sports',
    color: '#f59e0b',
    items: [
      'National Player in Handball',
      'Sports Coach at Jawahar Navodaya Vidyalaya (JNV), Shegaon',
    ],
  },
  {
    icon: <Users className="w-5 h-5" />,
    category: 'Mentorship',
    color: '#3b82f6',
    items: [
      'Mentored Students in FABLAB — AI-ML Module',
      'Mentored Students in IEI — Web Development Module',
    ],
  },
  {
    icon: <Lightbulb className="w-5 h-5" />,
    category: 'Achievements',
    color: '#8b5cf6',
    items: [
      'Second Rank — University Presentation Skill Competition',
      'Conducted Python & IoT Workshop at MCOE',
    ],
  },
  {
    icon: <Briefcase className="w-5 h-5" />,
    category: 'Professional',
    color: '#10b981',
    items: [
      'Freelancer under RoboSolutions',
      'Training & Placement Cell — Student Coordinator',
      'National Cadet Corps (NCC) Cadet',
    ],
  },
];

export default function Activities() {
  return (
    <section id="activities" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="mb-16">
          <span className="section-label">Beyond the Lab</span>
          <h2 className="section-title mt-3">Activities & Achievements</h2>
        </div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ACTIVITIES.map(act => (
            <div key={act.category} className="card-glass rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-3 mb-2">
                <span
                  className="flex items-center justify-center w-9 h-9 rounded-xl"
                  style={{ background: act.color + '22', color: act.color }}
                >
                  {act.icon}
                </span>
                <span className="text-xs font-semibold tracking-wider uppercase" style={{ color: act.color }}>
                  {act.category}
                </span>
              </div>
              <ul className="space-y-3">
                {act.items.map(item => (
                  <li key={item} className="flex items-start gap-2 text-sm leading-snug" style={{ color: 'hsl(var(--fg))' }}>
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ background: act.color }} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
