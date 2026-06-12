import { useState } from 'react';
import { Mail, Phone, MapPin, Send, ExternalLink } from 'lucide-react';

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Opens default mail client as graceful fallback
    window.location.href = `mailto:prthmshingale@gmail.com?subject=Portfolio Contact from ${form.name}&body=${encodeURIComponent(form.message)}`;
    setSent(true);
  };

  return (
    <section id="contact" className="py-28 px-6" style={{ background: 'hsl(var(--bg))' }}>
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="mb-16">
          <span className="section-label">Contact</span>
          <h2 className="section-title mt-3">
            Let's build something&nbsp;
            <em style={{ fontFamily: "'Instrument Serif', serif" }}>together.</em>
          </h2>
          <p className="mt-4 max-w-xl text-base" style={{ color: 'hsl(var(--fg-muted))' }}>
            I'm actively looking for opportunities in automation, embedded systems, and robotics. Reach out — I read every message.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Contact info */}
          <div className="space-y-5">
            {[
              { icon: <Mail className="w-4 h-4" />, label: 'Email', value: 'prthmshingale@gmail.com', href: 'mailto:prthmshingale@gmail.com' },
              { icon: <Phone className="w-4 h-4" />, label: 'Phone', value: '+91 9518781351', href: 'tel:+919518781351' },
              { icon: <MapPin className="w-4 h-4" />, label: 'Location', value: 'Shegaon, MH — 444203', href: undefined },
              { icon: <ExternalLink className="w-4 h-4" />, label: 'LinkedIn', value: 'prathamesh-ingle-6ab573318', href: 'https://www.linkedin.com/in/prathamesh-ingle-6ab573318' },
            ].map(c => (
              <div key={c.label} className="card-glass rounded-2xl px-6 py-4 flex items-center gap-4">
                <span
                  className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: 'hsl(var(--accent)/0.12)', color: 'hsl(var(--accent))' }}
                >
                  {c.icon}
                </span>
                <div>
                  <p className="text-xs mb-0.5" style={{ color: 'hsl(var(--fg-muted))' }}>{c.label}</p>
                  {c.href ? (
                    <a
                      href={c.href}
                      target={c.href.startsWith('http') ? '_blank' : undefined}
                      rel="noreferrer"
                      className="text-sm font-medium hover:underline"
                      style={{ color: 'hsl(var(--fg))' }}
                    >
                      {c.value}
                    </a>
                  ) : (
                    <p className="text-sm font-medium" style={{ color: 'hsl(var(--fg))' }}>{c.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          {!sent ? (
            <form onSubmit={handleSubmit} className="card-glass rounded-2xl p-7 space-y-5">
              {[
                { id: 'name', label: 'Your name', type: 'text', placeholder: 'John Doe' },
                { id: 'email', label: 'Email address', type: 'email', placeholder: 'hello@example.com' },
              ].map(f => (
                <div key={f.id}>
                  <label className="block text-xs mb-2 font-medium" style={{ color: 'hsl(var(--fg-muted))' }} htmlFor={f.id}>
                    {f.label}
                  </label>
                  <input
                    id={f.id}
                    type={f.type}
                    required
                    placeholder={f.placeholder}
                    value={(form as Record<string, string>)[f.id]}
                    onChange={e => setForm(p => ({ ...p, [f.id]: e.target.value }))}
                    className="w-full rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 transition-all"
                    style={{
                      background: 'hsl(var(--bg))',
                      border: '1px solid hsl(var(--card-border))',
                      color: 'hsl(var(--fg))',
                      '--tw-ring-color': 'hsl(var(--accent)/0.5)',
                    } as React.CSSProperties}
                  />
                </div>
              ))}
              <div>
                <label className="block text-xs mb-2 font-medium" style={{ color: 'hsl(var(--fg-muted))' }} htmlFor="message">
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  placeholder="Tell me about your project or opportunity…"
                  value={form.message}
                  onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                  className="w-full rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 resize-none transition-all"
                  style={{
                    background: 'hsl(var(--bg))',
                    border: '1px solid hsl(var(--card-border))',
                    color: 'hsl(var(--fg))',
                    '--tw-ring-color': 'hsl(var(--accent)/0.5)',
                  } as React.CSSProperties}
                />
              </div>
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-semibold transition-all hover:opacity-90 hover:scale-[1.02]"
                style={{ background: 'hsl(var(--accent))', color: 'hsl(var(--accent-fg))' }}
              >
                <Send className="w-4 h-4" /> Send Message
              </button>
            </form>
          ) : (
            <div className="card-glass rounded-2xl p-10 flex flex-col items-center justify-center text-center gap-4">
              <div className="text-4xl">🚀</div>
              <h3 className="text-xl font-medium" style={{ fontFamily: "'Instrument Serif', serif", color: 'hsl(var(--fg))' }}>
                Message sent!
              </h3>
              <p className="text-sm" style={{ color: 'hsl(var(--fg-muted))' }}>
                Thanks for reaching out. I'll get back to you shortly.
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="mt-24 pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4 text-xs" style={{ borderColor: 'hsl(var(--card-border))', color: 'hsl(var(--fg-muted))' }}>
          <p>© {new Date().getFullYear()} Prathamesh Ingale. All rights reserved.</p>
          <p>Designed & Built by Prathamesh Ingale</p>
        </footer>
      </div>
    </section>
  );
}
