import React from 'react';
import arsadPhoto from './images/arsad-photo.jpg';
import Reveal from './Reveal';

const Arrow = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg>
);

/* 3D-style laptop illustration: laptop with </>, plant, books */
const LaptopIllustration = () => (
  <svg className="w-[190px] sm:w-[230px] h-auto floaty" viewBox="0 0 260 150" role="img" aria-label="Illustration of a laptop with code, a plant and books">
    <ellipse cx="130" cy="138" rx="110" ry="10" fill="#E9D5FF" opacity="0.7" />
    <g>
      <rect x="96" y="18" width="118" height="78" rx="8" fill="#8B5CF6" />
      <rect x="102" y="24" width="106" height="66" rx="5" fill="#C4B5FD" />
      <text x="155" y="62" textAnchor="middle" fontSize="26" fontWeight="800" fill="#4C1D95" fontFamily="monospace">&lt;/&gt;</text>
      <path d="M84 96h142l10 12a6 6 0 0 1-4 10H96a6 6 0 0 1-4-10l-8-12z" fill="#A78BFA" />
      <rect x="140" y="108" width="30" height="6" rx="3" fill="#7C3AED" />
    </g>
    <g>
      <path d="M62 62c-14-4-20-18-16-32 8 2 16 10 16 22" fill="#22C55E" />
      <path d="M66 62c0-16 8-28 22-32 2 12-4 26-16 32" fill="#4ADE80" />
      <path d="M64 62h14l-3 26H67l-3-26z" fill="#EDE9FE" />
      <path d="M64 62h14l-3 26H67l-3-26z" fill="none" stroke="#C4B5FD" strokeWidth="1.5" />
    </g>
    <g>
      <rect x="216" y="98" width="34" height="9" rx="3" fill="#A855F7" />
      <rect x="218" y="89" width="30" height="9" rx="3" fill="#C084FC" />
      <rect x="220" y="80" width="26" height="9" rx="3" fill="#DDD6FE" />
    </g>
  </svg>
);

/* Rehanza product illustration: steel bottle + green hand juicer on a green platform */
const RehanzaProducts = () => (
  <svg className="w-[150px] sm:w-[180px] h-auto floaty-slow" viewBox="0 0 200 130" role="img" aria-label="Illustration of a stainless steel bottle and a green hand juicer">
    <ellipse cx="100" cy="118" rx="86" ry="10" fill="#34D399" />
    <ellipse cx="100" cy="114" rx="86" ry="10" fill="#6EE7B7" />
    <g>
      <rect x="42" y="38" width="26" height="66" rx="12" fill="#CBD5E1" />
      <rect x="42" y="38" width="26" height="66" rx="12" fill="url(#steel)" />
      <rect x="50" y="26" width="10" height="14" rx="4" fill="#94A3B8" />
      <rect x="46" y="58" width="18" height="4" rx="2" fill="#FFFFFF" opacity="0.7" />
      <defs><linearGradient id="steel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#94A3B8" /><stop offset="0.5" stopColor="#E2E8F0" /><stop offset="1" stopColor="#64748B" /></linearGradient></defs>
    </g>
    <g>
      <rect x="118" y="52" width="34" height="52" rx="6" fill="#22C55E" />
      <rect x="112" y="40" width="46" height="16" rx="8" fill="#16A34A" />
      <circle cx="135" cy="30" r="12" fill="#4ADE80" />
      <circle cx="135" cy="30" r="6" fill="#BBF7D0" />
      <rect x="152" y="58" width="22" height="8" rx="4" fill="#15803D" transform="rotate(28 152 58)" />
      <rect x="124" y="104" width="22" height="10" rx="3" fill="#FFFFFF" />
    </g>
    <g>
      <rect x="82" y="88" width="16" height="18" rx="3" fill="#FFFFFF" stroke="#E5E7EB" />
      <rect x="168" y="92" width="14" height="14" rx="3" fill="#FFFFFF" stroke="#E5E7EB" />
    </g>
  </svg>
);

/* Doctoolkit laptop illustration with AI on screen */
const AiLaptop = () => (
  <svg className="w-[140px] sm:w-[170px] h-auto floaty-slow" viewBox="0 0 190 120" role="img" aria-label="Illustration of a laptop showing AI">
    <ellipse cx="95" cy="110" rx="80" ry="8" fill="#DDD6FE" opacity="0.8" />
    <rect x="38" y="14" width="116" height="74" rx="7" fill="#1E1B4B" />
    <rect x="44" y="20" width="104" height="62" rx="4" fill="#8B5CF6" />
    <rect x="76" y="36" width="40" height="30" rx="6" fill="#FFFFFF" />
    <text x="96" y="58" textAnchor="middle" fontSize="18" fontWeight="800" fill="#7C3AED">AI</text>
    <path d="M28 88h134l8 10a5 5 0 0 1-4 8H24a5 5 0 0 1-4-8l8-10z" fill="#A78BFA" />
  </svg>
);

const capabilities = [
  { id: 'ecommerce', title: 'E-Commerce', icon: (
    <svg className="w-9 h-9" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" /></svg>
  ) },
  { id: 'webdev', title: 'Web Development', icon: (
    <svg className="w-9 h-9" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m16 18 6-6-6-6" /><path d="m8 6-6 6 6 6" /></svg>
  ) },
  { id: 'saas', title: 'SaaS / CRM', icon: (
    <svg className="w-9 h-9" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="1.8" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" /><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" /></svg>
  ) },
  { id: 'mobile', title: 'Mobile & PWA', icon: (
    <svg className="w-9 h-9" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="2" width="14" height="20" rx="2" /><path d="M12 18h.01" /><path d="M8 6h2M8 9h2M8 12h2M14 6h2M14 9h2M14 12h2" /></svg>
  ) },
];

/* Count-up hook: animates 0 -> target with ease-out once `start` is true.
   Respects prefers-reduced-motion (jumps straight to the final value). */
const useCountUp = (target, start, duration = 1400) => {
  const [value, setValue] = React.useState(0);
  React.useEffect(() => {
    if (!start) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setValue(target); return; }
    let raf;
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min((now - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(eased * target));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, target, duration]);
  return value;
};

/* Stats — three separate square cards, same style as the capability cards.
   Numbers count up from 0 when the section scrolls into view. */
const Stats = () => {
  const ref = React.useRef(null);
  const [inView, setInView] = React.useState(false);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setInView(true); obs.disconnect(); }
    }, { threshold: 0.3 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  const years = useCountUp(4, inView);
  const projects = useCountUp(50, inView);
  const tools = useCountUp(10, inView);
  const stats = [
    { value: `${years}+ Years`, label: 'Experience', icon: (
      <svg className="w-8 h-8 sm:w-10 sm:h-10" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>
    ) },
    { value: `${projects}+`, label: 'Projects', icon: (
      <svg className="w-8 h-8 sm:w-10 sm:h-10" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m12 2 10 5-10 5L2 7l10-5z" /><path d="m2 17 10 5 10-5" /><path d="m2 12 10 5 10-5" /></svg>
    ) },
    { value: `${tools}+`, label: 'Tools & Automations', icon: (
      <svg className="w-8 h-8 sm:w-10 sm:h-10" viewBox="0 0 24 24" fill="#7C3AED" aria-hidden="true"><path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z" /></svg>
    ) },
  ];
  return (
    <div ref={ref} className="grid grid-cols-3 gap-3 sm:gap-5">
      {stats.map((s) => (
        <div key={s.label} className="lift flex flex-col items-center text-center gap-1.5 sm:gap-2 rounded-[20px] border border-purple-100 bg-gradient-to-b from-[#F5F3FF] to-white px-2 py-5 sm:py-6">
          {s.icon}
          <p className="font-extrabold text-lg sm:text-2xl leading-none text-[#10132C]">{s.value}</p>
          <p className="text-[#667085] text-[11px] sm:text-sm leading-tight">{s.label}</p>
        </div>
      ))}
    </div>
  );
};

const Hero = () => (
  <section id="home" className="relative">
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-6 sm:pt-10">
      <div className="grid grid-cols-1 lg:grid-cols-[38%_62%] gap-6 lg:gap-8 items-stretch">
        {/* Profile card — matches final image left card */}
        <Reveal className="h-full">
          <article className="lift h-full bg-white rounded-[28px] shadow-[0_20px_50px_-20px_rgba(124,58,237,0.25)] border border-purple-100 overflow-hidden flex flex-col">
            <div className="relative">
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 340" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0 40 C 90 -20, 260 -10, 400 70 L 400 340 L 0 340 Z" fill="#EDE9FE" />
                <path d="M20 120 C 130 40, 300 60, 400 170 L 400 340 L 0 340 Z" fill="#DDD6FE" opacity="0.7" />
              </svg>
              <span className="absolute top-4 left-4 z-10 inline-flex items-center gap-2 bg-white/95 rounded-full px-3.5 py-1.5 text-sm font-medium text-[#10132C] shadow-md">
                <span className="pulse-dot w-2.5 h-2.5 rounded-full bg-green-500" /> Available
              </span>
              <img src={arsadPhoto} alt="Portrait of Arsad Ansari" width="640" height="640"
                className="relative z-[1] w-full h-[300px] sm:h-[360px] object-cover object-top" loading="eager" />
              <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent z-[2]" aria-hidden="true" />
            </div>
            <div className="relative px-6 sm:px-7 pb-7 pt-1 flex flex-col items-start gap-1.5">
              <p className="text-xl sm:text-2xl font-bold text-[#10132C]">Hi, I&rsquo;m</p>
              <h1 className="text-[40px] sm:text-5xl leading-none font-extrabold text-[#10132C]">Arsad <span className="text-grad-purple">Ansari</span></h1>
              <p className="text-[#667085] font-medium mt-1">Founder &middot; Developer &middot; Entrepreneur</p>
              <div className="flex flex-wrap gap-3 mt-4">
                <a href="#projects" className="grad-purple inline-flex items-center gap-2 text-white font-semibold px-6 py-3 rounded-full shadow-lg shadow-purple-300 hover:opacity-95 transition focus:outline-none focus:ring-2 focus:ring-purple-400">
                  View Projects <Arrow />
                </a>
                <a href="#contact" className="inline-flex items-center gap-2 bg-white text-[#10132C] font-semibold px-6 py-3 rounded-full border border-slate-200 shadow-sm hover:border-purple-300 hover:text-[#7C3AED] transition focus:outline-none focus:ring-2 focus:ring-purple-400">
                  Get in Touch
                </a>
              </div>
            </div>
          </article>
        </Reveal>

        {/* Right column */}
        <div className="flex flex-col gap-5 lg:gap-6">
          <Reveal>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-[42px] sm:text-6xl lg:text-7xl font-extrabold leading-none text-[#10132C]">
                  My <span className="italic text-grad-purple">Portfolio</span>
                </h2>
                <svg className="mt-2 w-[220px] sm:w-[320px]" viewBox="0 0 320 14" aria-hidden="true">
                  <path d="M4 10 C 80 2, 220 2, 316 8" fill="none" stroke="#7C3AED" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </div>
              <div className="hidden md:block shrink-0 -mt-2"><LaptopIllustration /></div>
            </div>
          </Reveal>

          {/* Featured cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Reveal>
              <a href="https://rehanza.in/" target="_blank" rel="noreferrer" aria-label="Rehanza — visit rehanza.in"
                className="lift lift-green group relative block rounded-[24px] border border-emerald-100 bg-gradient-to-br from-[#D8F5E6] via-[#ECFDF5] to-white p-5 sm:p-6 overflow-hidden min-h-[190px]">
                <div className="flex items-center gap-2.5">
                  <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" /><path d="M3 6h18" /><path d="M16 10a4 4 0 0 1-8 0" /></svg>
                  <span className="text-xl sm:text-2xl font-bold text-[#10132C]">Rehanza&trade;</span>
                </div>
                <p className="text-sm text-[#667085] mt-1.5">Founder &middot; Home &amp; Kitchen Brand</p>
                <div className="flex items-end justify-between mt-2">
                  <span className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-[#10132C] group-hover:bg-[#7C3AED] group-hover:text-white transition-colors"><Arrow /></span>
                  <RehanzaProducts />
                </div>
              </a>
            </Reveal>
            <Reveal>
              <a href="https://doctoolkit.in/" target="_blank" rel="noreferrer" aria-label="Doctoolkit — visit doctoolkit.in"
                className="lift group relative block rounded-[24px] border border-purple-100 bg-gradient-to-br from-[#EDE9FE] via-[#F5F3FF] to-white p-5 sm:p-6 overflow-hidden min-h-[190px]">
                <div className="flex items-center gap-2.5">
                  <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m12 2 10 5-10 5L2 7l10-5z" /><path d="m2 17 10 5 10-5" /><path d="m2 12 10 5 10-5" /></svg>
                  <span className="text-xl sm:text-2xl font-bold text-[#10132C]">Doctoolkit</span>
                </div>
                <p className="text-sm text-[#667085] mt-1.5">Founder &middot; AI Content &amp; Learning</p>
                <div className="flex items-end justify-between mt-2">
                  <span className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-[#10132C] group-hover:bg-[#7C3AED] group-hover:text-white transition-colors"><Arrow /></span>
                  <AiLaptop />
                </div>
              </a>
            </Reveal>
          </div>

          {/* Capability cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {capabilities.map((c) => (
              <Reveal key={c.id}>
                <a href={`#${c.id}`} aria-label={`${c.title} — see details`}
                  className="lift group relative flex flex-col items-center text-center gap-2 rounded-[20px] border border-purple-100 bg-gradient-to-b from-[#F5F3FF] to-white px-3 py-6 sm:py-7 min-h-[150px]">
                  {c.icon}
                  <span className="font-bold text-[#10132C] text-sm sm:text-base leading-tight">{c.title}</span>
                  <span className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-white shadow flex items-center justify-center text-[#7C3AED] group-hover:bg-[#7C3AED] group-hover:text-white transition-colors"><Arrow /></span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* Stats — figures exactly as in Sir's final image, as square cards like the capability cards */}
      <Reveal className="mt-6 lg:mt-8">
        <Stats />
      </Reveal>
    </div>
  </section>
);

export default Hero;
