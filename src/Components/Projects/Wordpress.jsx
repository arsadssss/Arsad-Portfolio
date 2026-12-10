import React from 'react';

const sites = [
  { name: 'Doctoolkit', desc: 'AI content & learning platform on WordPress — daily researched articles, SEO and publishing systems.', link: 'https://doctoolkit.in/' },
  { name: 'Rehanza', desc: 'D2C e-commerce brand storefront — Home & Kitchen products, listings and operations.', link: 'https://rehanza.in/' },
  { name: 'CozyPaw', desc: 'Shopify pet store for the US market — verified products, collections and storefront.', link: 'https://usacozypaw.com/' },
];

const Wordpress = () => (
  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
    {sites.map((s) => (
      <a key={s.name} href={s.link} target="_blank" rel="noreferrer" className="lift block bg-white rounded-2xl border border-purple-100 p-5">
        <h3 className="font-bold text-lg text-[#10132C]">{s.name}</h3>
        <p className="text-sm text-[#667085] leading-relaxed mt-2">{s.desc}</p>
        <p className="text-sm font-semibold text-[#7C3AED] mt-3">{s.link.replace('https://', '')} ↗</p>
      </a>
    ))}
  </div>
);

export default Wordpress;
