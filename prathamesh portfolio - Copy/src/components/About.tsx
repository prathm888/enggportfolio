import { GraduationCap, MapPin, Globe } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Section header */}
        <div className="mb-16">
          <span className="section-label">Introduction</span>
          <h2 className="section-title mt-3">
            Hello, I'm&nbsp;
            <em style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic' }}>
              Prathamesh.
            </em>
          </h2>
        </div>

        {/* Blog-style two-column layout */}
        <div className="grid md:grid-cols-5 gap-12 items-start">

          {/* Long-form intro (blog column) */}
          <div className="md:col-span-3 space-y-6 text-base leading-[1.9]" style={{ color: 'hsl(var(--fg))' }}>
            <p>
              I'm a third-year Electrical Engineering student (Electronics &amp; Power) at{' '}
              <strong>Shri Sant Gajanan Maharaj College of Engineering</strong>, Shegaon — set to
              graduate in May 2027. My world sits at the intersection of hardware and software: I
              love taking an idea from a schematic on paper all the way to a working, intelligent
              physical system.
            </p>
            <p>
              My experience ranges from building an{' '}
              <strong>autonomous rover</strong> guided by YDLidar SLAM, to designing the full Power
              Management Unit for a Mars Rover replica, to shipping an IoT attendance system running
              on a Raspberry Pi. Each project taught me that great engineering is equal parts
              curiosity and rigour.
            </p>
            <p>
              Outside the lab I coach handball, mentor students in AI-ML and Web Development, and
              freelance under <strong>RoboSolutions</strong>. I believe the best engineers are
              endlessly curious humans first.
            </p>
            <p className="text-sm italic" style={{ color: 'hsl(var(--fg-muted))' }}>
              "Seeking an opportunity in automation and embedded systems where I can apply my skills
              in electrical circuit design, sensor integration, and motor control."
            </p>
          </div>

          {/* Side card — quick facts */}
          <div className="md:col-span-2 space-y-4">
            <div className="card-glass rounded-2xl p-6 space-y-5">
              <h3
                className="text-lg font-medium"
                style={{ fontFamily: "'Instrument Serif', serif", color: 'hsl(var(--fg))' }}
              >
                Quick Facts
              </h3>

              <Fact icon={<GraduationCap className="w-4 h-4" />} label="Degree">
                B.E. Electrical (Electronics &amp; Power) · 2027
              </Fact>
              <Fact icon={<MapPin className="w-4 h-4" />} label="Location">
                Shegaon, MH — 444203
              </Fact>
              <Fact icon={<Globe className="w-4 h-4" />} label="Languages">
                Marathi · English · Hindi
              </Fact>

              <div className="pt-3 border-t" style={{ borderColor: 'hsl(var(--card-border))' }}>
                <p className="text-xs mb-3" style={{ color: 'hsl(var(--fg-muted))' }}>Find me online</p>
                <div className="flex flex-wrap gap-2">
                  <a
                    href="https://www.linkedin.com/in/prathamesh-ingle-6ab573318"
                    target="_blank" rel="noreferrer"
                    className="text-xs px-3 py-1.5 rounded-full border transition-colors hover:border-blue-400 hover:text-blue-400"
                    style={{ borderColor: 'hsl(var(--card-border))', color: 'hsl(var(--fg-muted))' }}
                  >
                    LinkedIn ↗
                  </a>
                  <a
                    href="https://prathm888.github.io/portfolio/"
                    target="_blank" rel="noreferrer"
                    className="text-xs px-3 py-1.5 rounded-full border transition-colors hover:border-blue-400 hover:text-blue-400"
                    style={{ borderColor: 'hsl(var(--card-border))', color: 'hsl(var(--fg-muted))' }}
                  >
                    GitHub Portfolio ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Education timeline */}
        <div className="mt-20">
          <span className="section-label">Education</span>
          <div className="mt-8 space-y-4">
            {[
              {
                degree: 'Bachelor of Engineering — Electrical (Electronics & Power)',
                school: 'Shri Sant Gajanan Maharaj College of Engineering, Shegaon',
                year: 'May 2027',
              },
              {
                degree: 'Maharashtra HSC (12th)',
                school: 'Rajashri Shahu Maharaj Jr. College, Buldhana',
                year: 'Mar 2023',
              },
            ].map(ed => (
              <div
                key={ed.school}
                className="card-glass rounded-2xl px-6 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
              >
                <div>
                  <p className="font-medium" style={{ color: 'hsl(var(--fg))' }}>{ed.degree}</p>
                  <p className="text-sm mt-0.5" style={{ color: 'hsl(var(--fg-muted))' }}>{ed.school}</p>
                </div>
                <span
                  className="shrink-0 text-xs font-semibold px-3 py-1 rounded-full"
                  style={{ background: 'hsl(var(--accent)/0.12)', color: 'hsl(var(--accent))' }}
                >
                  {ed.year}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

function Fact({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-3">
      <span className="mt-0.5 shrink-0" style={{ color: 'hsl(var(--accent))' }}>{icon}</span>
      <div>
        <p className="text-xs mb-0.5" style={{ color: 'hsl(var(--fg-muted))' }}>{label}</p>
        <p className="text-sm" style={{ color: 'hsl(var(--fg))' }}>{children}</p>
      </div>
    </div>
  );
}
