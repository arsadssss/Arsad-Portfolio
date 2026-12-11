import React from 'react';
import Reveal from './Reveal';

const roles = [
  { dot: 'bg-[#22D3A0]', title: 'Founder — Rehanza', sub: 'D2C / E-commerce Brand', desc: 'Building and operating an e-commerce brand focused on online retail and product development — steel bottles, hand juicers and makhana on Amazon, Flipkart, Meesho and rehanza.in.' },
  { dot: 'bg-[#A855F7]', title: 'Founder — Doctoolkit', sub: 'AI Content Platform', desc: 'Building an AI-focused content platform that makes artificial intelligence easier to understand — tutorials, technology news and WordPress publishing.' },
  { dot: 'bg-[#39A9FF]', title: 'Software Engineer', sub: 'Ex – MNC, 4 Years', desc: 'Four years of professional software experience, including front-end development at LakeB2B (Champion Group) from April 2023 to December 2024, WordPress integration at vSplash Techlabs, and web design at Ayanshtech Pvt. Ltd. from May 2021 to April 2022.' },
];

const capabilities = [
  { id: 'ecommerce', color: 'from-[#FFF7ED] to-white border-orange-100', title: 'E-Commerce', lines: ['Amazon · Flipkart · Meesho · Shopify', 'Branding · Catalog · Operations'], points: ['Marketplace selling and product research', 'Product listings, branding and catalog', 'Order operations, shipping & fulfilment', 'Return / RTO workflows'] },
  { id: 'webdev', color: 'from-[#F5F3FF] to-white border-purple-100', title: 'Web Development', lines: ['WordPress · Shopify', 'Custom Sites · Performance'], points: ['WordPress websites and WooCommerce', 'Shopify stores and custom development', 'Frontend development and optimisation', 'HTML email templates and landing pages'] },
  { id: 'saas', color: 'from-[#ECFDF5] to-white border-emerald-100', title: 'SaaS / CRM Projects', lines: ['Seller Suite · Order & Inventory', 'Automation · Workflow Tools'], points: ['Rehanza Seller Suite — internal tooling', 'CRM workflows and order management', 'Inventory management and automation', 'Business data integrations'] },
  { id: 'mobile', color: 'from-[#EFF6FF] to-white border-sky-100', title: 'Mobile & PWA', lines: ['Android Apps · PWA (Android / iOS)', 'Google Sheets Integration'], points: ['Android app development', 'PWA development for Android and iOS', 'Inventory management apps', 'App backend and Google Sheets workflows'] },
];

const About = () => (
  <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
    {/* Experience & Roles */}
    <section id="experience" className="pt-16 sm:pt-20 scroll-mt-24">
      <Reveal>
        <p className="text-sm font-semibold tracking-widest text-[#7C3AED] uppercase">Experience &amp; Roles</p>
        <h2 className="text-2xl sm:text-3xl font-bold text-[#10132C] mt-2">What I do, and where I have done it</h2>
      </Reveal>
      <div className="mt-8 relative">
        <div className="hidden md:block absolute top-[7px] left-0 right-0 h-0.5 bg-purple-100" aria-hidden="true" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {roles.map((r) => (
            <Reveal key={r.title}>
              <div className="lift relative bg-white rounded-[24px] border border-purple-100 shadow-[0_16px_40px_-24px_rgba(124,58,237,0.3)] p-6 h-full">
                <span className={`relative z-10 w-3.5 h-3.5 rounded-full ${r.dot} ring-4 ring-white inline-block`} />
                <h3 className="font-bold text-lg text-[#10132C] mt-3">{r.title}</h3>
                <p className="text-[#7C3AED] font-semibold text-sm mt-0.5">{r.sub}</p>
                <p className="text-[#667085] text-sm leading-relaxed mt-2">{r.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <Reveal>
        <div className="mt-6 bg-white rounded-[24px] border border-purple-100 shadow-[0_16px_40px_-24px_rgba(124,58,237,0.3)] p-6">
          <h3 className="font-bold text-lg text-[#10132C]">Employment timeline</h3>
          <ul className="mt-3 space-y-2 text-sm text-[#667085] leading-relaxed">
            <li><strong className="text-[#10132C]">Online Seller / E-commerce Operations — Self-run online retail business</strong> · Mar 2025 – Present · Sourcing, listing and managing products (apparel and cosmetics) across Meesho, Amazon and Flipkart — pricing, stock, order processing, packing and customer queries.</li>
            <li><strong className="text-[#10132C]">WordPress Integrator — vSplash Techlabs Pvt. Ltd.</strong> · Dec 2024 – Mar 2025, Remote (Hyderabad)</li>
            <li><strong className="text-[#10132C]">Front-End Developer — LakeB2B, Champion Group</strong> · April 2023 – December 2024</li>
            <li><strong className="text-[#10132C]">Web Designer &amp; Front-End Developer — Ayanshtech Pvt. Ltd.</strong> · May 2021 to April 2022</li>
          </ul>
        </div>
      </Reveal>
    </section>

    {/* Capability detail cards */}
    <section className="pt-14 sm:pt-16">
      <Reveal>
        <p className="text-sm font-semibold tracking-widest text-[#7C3AED] uppercase">Capabilities</p>
        <h2 className="text-2xl sm:text-3xl font-bold text-[#10132C] mt-2">Services &amp; capabilities</h2>
      </Reveal>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-8">
        {capabilities.map((c) => (
          <Reveal key={c.id}>
            <article id={c.id} className={`lift scroll-mt-28 h-full rounded-[24px] border bg-gradient-to-b ${c.color} p-6`}>
              <h3 className="font-bold text-xl text-[#10132C]">{c.title}</h3>
              {c.lines.map((l) => (<p key={l} className="text-sm text-[#667085] mt-0.5">{l}</p>))}
              <ul className="mt-4 space-y-1.5 text-sm text-[#10132C] list-disc pl-5">
                {c.points.map((p) => (<li key={p}>{p}</li>))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>

    {/* About */}
    <section id="about" className="pt-16 sm:pt-20 scroll-mt-24">
      <Reveal>
        <div className="bg-white rounded-[28px] border border-purple-100 shadow-[0_16px_40px_-24px_rgba(124,58,237,0.3)] p-6 sm:p-10">
          <p className="text-sm font-semibold tracking-widest text-[#7C3AED] uppercase">About Me</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#10132C] mt-2">Founder, developer &amp; e-commerce builder</h2>
          <p className="text-[#667085] leading-relaxed mt-4 max-w-3xl">
            I&rsquo;m Arsad Ansari, a founder and technology-focused entrepreneur with a background in Computer Science
            and software engineering. My work combines software development, e-commerce operations, digital product
            building and business automation. I enjoy turning ideas into practical digital products — from websites and
            online stores to CRM systems, PWAs and Android applications. Through Rehanza and Doctoolkit, I continue
            to build and operate products that solve real-world problems.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
            <div className="rounded-2xl bg-purple-50 p-4"><p className="font-bold text-[#10132C]">B.Tech (CS)</p><p className="text-sm text-[#667085] mt-1">2016–2020 · Sanskar College of Engineering and Technology · 69.6 CGPA</p></div>
            <div className="rounded-2xl bg-purple-50 p-4"><p className="font-bold text-[#10132C]">Sr. Secondary</p><p className="text-sm text-[#667085] mt-1">2014–2016 · DR.I.S.N.R.K.P.L.D. Kishan College, Bariyarpur, Sitamarhi</p></div>
            <div className="rounded-2xl bg-purple-50 p-4"><p className="font-bold text-[#10132C]">Matric</p><p className="text-sm text-[#667085] mt-1">2012–2014 · R. S. R. High School, Bariyarpur, Sitamarhi</p></div>
          </div>
        </div>
      </Reveal>
    </section>
  </div>
);

export default About;
