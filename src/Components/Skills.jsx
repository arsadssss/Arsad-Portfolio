import React from 'react';
import Reveal from './Reveal';
import html from './images/html5.png';
import css from './images/css-3.png';
import javascript from './images/js.png';
import wp from './images/wordpress.png';
import git from './images/git.png';
import php from './images/php.png';
import bootstrap from './images/bootstrap.png';
import tailwind from './images/tailwindcss.png';
import react from './images/react.png';
import photo from './images/adobe-photoshop.png';
import xd from './images/xd.png';

/* Only technologies with supporting project evidence in this repo.
   Omitted for lack of evidence: Next.js, TypeScript, Supabase, PostgreSQL,
   Flutter, Dart, WooCommerce (no WooCommerce project in the repo). */
const stack = [
  { name: 'HTML5', icon: html }, { name: 'CSS3', icon: css }, { name: 'JavaScript', icon: javascript },
  { name: 'React.js', icon: react }, { name: 'WordPress', icon: wp }, { name: 'Shopify', icon: null },
  { name: 'Core PHP', icon: php }, { name: 'Tailwind CSS', icon: tailwind }, { name: 'Bootstrap', icon: bootstrap },
  { name: 'Git / GitHub', icon: git }, { name: 'SEO', icon: null }, { name: 'E-commerce', icon: null },
  { name: 'Photoshop', icon: photo }, { name: 'Adobe XD', icon: xd },
];

const Skills = () => (
  <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
    <section className="pt-16 sm:pt-20">
      <Reveal>
        <p className="text-sm font-semibold tracking-widest text-[#7C3AED] uppercase">Technology Stack</p>
        <h2 className="text-2xl sm:text-3xl font-bold text-[#10132C] mt-2">Tools I actually use</h2>
        <p className="text-[#667085] text-sm mt-2 max-w-2xl">Only technologies used in real projects — websites, stores, templates and apps in this portfolio.</p>
      </Reveal>
      <Reveal>
        <div className="flex flex-wrap gap-3 mt-7">
          {stack.map((s) => (
            <span key={s.name} className="lift inline-flex items-center gap-2.5 bg-white border border-purple-100 rounded-full pl-2 pr-5 py-2 shadow-sm font-semibold text-sm text-[#10132C]">
              {s.icon
                ? <img src={s.icon} alt="" width="28" height="28" loading="lazy" className="w-7 h-7 object-contain" />
                : <span className="grad-purple w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold">{s.name.charAt(0)}</span>}
              {s.name}
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  </div>
);

export default Skills;
