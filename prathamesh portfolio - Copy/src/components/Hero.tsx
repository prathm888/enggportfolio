import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { WordsPullUp } from './WordsPullUp';

const NAV_ITEMS = ['About', 'Skills', 'Projects', 'Activities', 'Contact'];

const ease = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const scrollTo = (id: string) =>
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });

  return (
    /* ── Outer shell: full viewport, inset padding ── */
    <section
      id="hero"
      className="h-screen p-4 md:p-6 bg-black relative"
    >
      {/* ── Inner container: rounded, clipped ── */}
      <div className="relative w-full h-full rounded-2xl md:rounded-[2rem] overflow-hidden">

        {/* Background video */}
        <video
          className="absolute inset-0 w-full h-full object-cover z-0"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4"
          autoPlay
          loop
          muted
          playsInline
        />

        {/* Noise overlay */}
        <div className="noise-overlay absolute inset-0 z-10 opacity-[0.7] mix-blend-overlay pointer-events-none" />

        {/* Gradient overlay */}
        <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/30 via-transparent to-black/60 pointer-events-none" />

        {/* ── Pill Navbar ── */}
        <div className="absolute top-0 inset-x-0 z-30 flex justify-center">
          <nav className="bg-black rounded-b-2xl md:rounded-b-3xl px-4 py-2 md:px-8 flex items-center gap-3 sm:gap-6 md:gap-12 lg:gap-14">
            {NAV_ITEMS.map(item => (
              <button
                key={item}
                onClick={() => scrollTo(item)}
                className="text-[10px] sm:text-xs md:text-sm transition-colors duration-200 bg-transparent border-0 cursor-pointer"
                style={{ color: 'rgba(225,224,204,0.8)' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#E1E0CC')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(225,224,204,0.8)')}
              >
                {item}
              </button>
            ))}
          </nav>
        </div>

        {/* ── Hero Content (bottom-aligned) ── */}
        <div className="absolute bottom-0 left-0 right-0 z-20 p-6 sm:p-8 md:p-10 lg:p-12">
          <div className="grid grid-cols-1 md:grid-cols-12 items-end gap-6 md:gap-0">

            {/* Left: Giant name */}
            <div className="md:col-span-8">
              <div style={{ color: '#E1E0CC' }}>
                <WordsPullUp
                  text="Prathamesh"
                  showAsterisk
                  className="text-[14vw] sm:text-[13vw] md:text-[12vw] lg:text-[11vw] xl:text-[10vw] 2xl:text-[9.5vw] font-medium leading-[0.85] tracking-[-0.07em]"
                />
              </div>
            </div>

            {/* Right: tagline + CTA */}
            <div className="md:col-span-4 flex flex-col items-start md:items-end md:pb-[2vw] gap-6">
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.6, ease }}
                className="text-primary/70 text-xs sm:text-sm md:text-base leading-[1.3] md:text-right max-w-xs"
              >
                Hi, I'm <span style={{ color: '#E1E0CC' }} className="font-medium">Prathamesh Ingale</span> — an Electrical Engineering student building autonomous systems, embedded hardware, and intelligent machines from scratch.
              </motion.p>

              <motion.button
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.7, duration: 0.6, ease }}
                onClick={() => scrollTo('projects')}
                className="group flex items-center gap-2 hover:gap-3 bg-primary rounded-full pl-5 pr-1 py-1 sm:py-1.5 transition-all duration-300 cursor-pointer"
              >
                <span className="text-black font-medium text-sm sm:text-base whitespace-nowrap">
                  See My Work
                </span>
                <div className="flex items-center justify-center bg-black rounded-full w-9 h-9 sm:w-10 sm:h-10 shrink-0 transition-transform duration-300 group-hover:scale-110">
                  <ArrowRight className="text-primary w-4 h-4 sm:w-5 sm:h-5" />
                </div>
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
