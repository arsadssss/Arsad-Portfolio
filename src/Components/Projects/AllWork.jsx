import React, { useMemo } from 'react';
import { emailTemplateItems } from './EmailTemplate';
import { landingItems } from './Landing';
import { reactProjectItems } from './ReactProjects';
import { wordpressSites } from './Wordpress';

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const AllWork = () => {
  const all = useMemo(() => shuffle([
    ...emailTemplateItems.map((it) => ({ img: it.img, alt: it.alt, title: it.title, label: 'Email Template', link: it.link })),
    ...landingItems.map((it) => ({ img: it.img, alt: it.alt, title: it.title, label: 'Landing Page', link: it.link })),
    ...wordpressSites.map((s) => ({ img: s.img, alt: s.alt, title: s.name, label: 'WordPress Site', link: s.link })),
    ...reactProjectItems.map((it) => ({ img: it.img, alt: it.alt, title: it.title, label: it.sub, link: it.link })),
  ]), []);

  return (
    <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
      {all.map((it) => (
        <div key={`${it.label}-${it.title}`} className="lift bg-white rounded-2xl border border-purple-100 p-3 flex flex-col gap-2 w-full">
          <a href={it.link} target="_blank" rel="noreferrer"><img src={it.img} alt={it.alt} width="200" height="210" loading="lazy" className="w-full h-[130px] min-[360px]:h-[150px] sm:h-[210px] object-cover border border-purple-100 rounded-xl" /></a>
          <h3 className="font-bold text-sm sm:text-base text-[#10132C]">{it.title}</h3>
          <p className="text-sm text-[#667085]">{it.label}</p>
        </div>
      ))}
    </div>
  );
};

export default AllWork;
