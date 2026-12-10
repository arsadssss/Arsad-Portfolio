import React, { useState } from 'react';

const links = [
  { label: 'Home', href: '#home', active: true },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Blog', href: 'https://doctoolkit.in/', external: true },
];

const Header = () => {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-purple-100">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-[72px] flex items-center justify-between gap-4">
        <a href="#home" className="flex items-center gap-3 shrink-0" aria-label="Arsad Ansari — home">
          <span className="grad-purple w-10 h-10 rounded-xl flex items-center justify-center text-white font-extrabold text-xl shadow-lg shadow-purple-300">A</span>
          <span className="font-bold text-lg sm:text-xl text-[#10132C]">Arsad Ansari</span>
        </a>
        <nav className="hidden md:flex items-center gap-1 lg:gap-2" aria-label="Main navigation">
          {links.map((l) => (
            <a key={l.label} href={l.href} {...(l.external ? { target: '_blank', rel: 'noreferrer' } : {})}
              className={l.active
                ? 'grad-purple text-white font-semibold text-sm lg:text-base px-5 py-2 rounded-full shadow-md shadow-purple-200'
                : 'text-[#10132C] font-medium text-sm lg:text-base px-4 py-2 rounded-full hover:text-[#7C3AED] hover:bg-purple-50 transition-colors'}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href="#contact" className="hidden sm:inline-flex items-center gap-2 bg-white text-[#7C3AED] border border-[#A855F7] font-semibold text-sm lg:text-base px-5 py-2 rounded-full hover:bg-purple-50 transition-colors focus:outline-none focus:ring-2 focus:ring-purple-400">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 2 11 13" /><path d="M22 2 15 22l-4-9-9-4 20-7z" /></svg>
            Contact
          </a>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu"
            className="md:hidden w-10 h-10 rounded-xl border border-purple-200 flex flex-col items-center justify-center gap-1.5 focus:outline-none focus:ring-2 focus:ring-purple-400">
            <span className="w-5 h-0.5 bg-[#10132C]" /><span className="w-5 h-0.5 bg-[#10132C]" /><span className="w-5 h-0.5 bg-[#10132C]" />
          </button>
        </div>
      </div>
      {open && (
        <nav className="md:hidden border-t border-purple-100 bg-white px-6 py-4 flex flex-col gap-1" aria-label="Mobile navigation">
          {links.map((l) => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)} {...(l.external ? { target: '_blank', rel: 'noreferrer' } : {})}
              className={l.active ? 'grad-purple text-white font-semibold px-4 py-2.5 rounded-full' : 'text-[#10132C] font-medium px-4 py-2.5 rounded-full hover:bg-purple-50'}>
              {l.label}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} className="mt-2 text-center bg-white text-[#7C3AED] border border-[#A855F7] font-semibold px-4 py-2.5 rounded-full">Contact</a>
        </nav>
      )}
    </header>
  );
};

export default Header;
