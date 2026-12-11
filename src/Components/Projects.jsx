import React, { useState } from 'react';
import Reveal from './Reveal';
import ProjectsData from './Projects/ProjectsData';
import ReactProjects from './Projects/ReactProjects';
import AllWork from './Projects/AllWork';
import Landing from './Projects/Landing';
import EmailTemplate from './Projects/EmailTemplate';
import Wordpress from './Projects/Wordpress';

const ventures = [
  {
    name: 'Rehanza', tag: 'E-commerce & Business · Founder', link: 'https://rehanza.in/', linkLabel: 'rehanza.in',
    grad: 'from-[#D8F5E6] to-white border-emerald-100',
    overview: 'D2C e-commerce brand for Home & Kitchen — stainless steel bottles, manual juicers and makhana, sold on Amazon, Flipkart, Meesho and rehanza.in.',
    problem: 'Running a multi-marketplace brand needs listings, pricing, catalog, orders, shipping and returns handled as one system.',
    work: ['Brand, catalog and product listings across marketplaces', 'Pricing, promotions and storefront operations', 'Seller Suite — internal order, inventory and automation tooling'],
    stack: ['Shopify', 'Amazon · Flipkart · Meesho', 'HTML · CSS · JavaScript', 'SEO'],
  },
  {
    name: 'Doctoolkit', tag: 'Websites · Founder', link: 'https://doctoolkit.in/', linkLabel: 'doctoolkit.in',
    grad: 'from-[#EDE9FE] to-white border-purple-100',
    overview: 'AI-focused content and learning platform that makes artificial intelligence easier to understand — tutorials, technology news and guides for readers in India.',
    problem: 'AI moves fast and most explanations are either too technical or too shallow for everyday readers.',
    work: ['Daily researched, SEO-optimised articles on WordPress', 'Content systems, internal linking and publishing workflow', 'Website development, performance and search optimisation'],
    stack: ['WordPress', 'Rank Math SEO', 'HTML · CSS · JavaScript', 'React'],
  },
  {
    name: 'CozyPaw', tag: 'E-commerce & Business · Founder', link: 'https://usacozypaw.com/', linkLabel: 'usacozypaw.com',
    grad: 'from-[#EFF6FF] to-white border-sky-100',
    overview: 'Shopify pet store for the US market — pet products, storefront and product verification before listing.',
    problem: 'A cross-border pet store needs reliable suppliers, verified products and a storefront customers can trust.',
    work: ['Shopify store setup and product sourcing checks', 'Product verification and listing workflow', 'Storefront, collections and policies'],
    stack: ['Shopify', 'E-commerce operations', 'Product research'],
  },
  {
    name: 'Amaira Wear', tag: 'E-commerce & Business · Founder', link: null, linkLabel: null,
    grad: 'from-[#FFF7ED] to-white border-orange-100',
    overview: 'Ethnic fashion brand for women — elegant ethnic wear, with a Pinterest presence at @Amairawears.',
    problem: 'A small fashion brand needs a store and audience without heavy upfront cost.',
    work: ['Brand and Shopify store (now paused)', 'Pinterest content and product discovery'],
    stack: ['Shopify', 'Pinterest', 'E-commerce branding'],
    note: 'Store currently paused — the Shopify store was frozen in January 2026. Not presented as active.',
  },
];

const Projects = () => {
  const [proVal, setProVal] = useState('All');
  const renderPro = proVal === 'Landing' ? <Landing /> : proVal === 'Wordpress' ? <Wordpress /> : proVal === 'Projects' ? <ReactProjects /> : proVal === 'EmailTemplate' ? <EmailTemplate /> : <AllWork />;
  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
      <section id="projects" className="pt-16 sm:pt-20 scroll-mt-24">
        <Reveal>
          <p className="text-sm font-semibold tracking-widest text-[#7C3AED] uppercase">Projects</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#10132C] mt-2">Detailed project showcase</h2>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-8">
          {ventures.map((v) => (
            <Reveal key={v.name}>
              <article className={`lift h-full rounded-[24px] border bg-gradient-to-b ${v.grad} p-6`}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-xl text-[#10132C]">{v.name}</h3>
                    <p className="text-sm text-[#7C3AED] font-semibold mt-0.5">{v.tag}</p>
                  </div>
                  {v.link && (
                    <a href={v.link} target="_blank" rel="noreferrer" className="shrink-0 text-sm font-semibold text-[#7C3AED] bg-white border border-purple-200 rounded-full px-4 py-2 hover:bg-purple-50 transition-colors">
                      {v.linkLabel} ↗
                    </a>
                  )}
                </div>
                <p className="text-sm text-[#667085] leading-relaxed mt-3"><strong className="text-[#10132C]">Overview. </strong>{v.overview}</p>
                <p className="text-sm text-[#667085] leading-relaxed mt-2"><strong className="text-[#10132C]">Problem. </strong>{v.problem}</p>
                <p className="text-sm font-semibold text-[#10132C] mt-3">Work completed</p>
                <ul className="mt-1.5 space-y-1 text-sm text-[#667085] list-disc pl-5">
                  {v.work.map((w) => (<li key={w}>{w}</li>))}
                </ul>
                <div className="flex flex-wrap gap-2 mt-4">
                  {v.stack.map((s) => (<span key={s} className="text-xs font-semibold bg-white border border-purple-100 rounded-full px-3 py-1 text-[#10132C]">{s}</span>))}
                </div>
                {v.note && <p className="text-xs text-[#667085] mt-3 italic">{v.note}</p>}
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="pt-14 sm:pt-16">
        <Reveal>
          <div className="bg-white rounded-[28px] border border-purple-100 shadow-[0_16px_40px_-24px_rgba(124,58,237,0.3)] px-5 sm:px-8 py-7">
            <h2 className="text-xl sm:text-2xl font-bold text-[#10132C]">More work</h2>
            <ul className="flex flex-wrap gap-2 mt-4" role="tablist" aria-label="Project categories">
              {ProjectsData.map((v) => (
                <li key={v.id}>
                  <button type="button" role="tab" aria-selected={proVal === v.val} onClick={() => setProVal(v.val)}
                    className={proVal === v.val
                      ? 'grad-purple text-white font-semibold text-sm px-4 py-2 rounded-full shadow-md shadow-purple-200'
                      : 'text-sm font-medium text-[#10132C] bg-purple-50 border border-purple-100 px-4 py-2 rounded-full hover:border-purple-300'}>
                    {v.name}
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-6">{renderPro}</div>
          </div>
        </Reveal>
      </section>
    </div>
  );
};

export default Projects;
