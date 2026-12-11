import React from 'react';
import wpDoctoolkit from '../images/wp-doctoolkit.jpg';
import wpRehanza from '../images/wp-rehanza.jpg';
import wpCozypaw from '../images/wp-cozypaw.jpg';
import wpHnacontracting from '../images/wp-hnacontracting.jpg';

export const wordpressSites = [
  { img: wpDoctoolkit, alt: 'Doctoolkit', name: 'Doctoolkit', desc: 'AI content & learning platform on WordPress — daily researched articles, SEO and publishing systems.', link: 'https://doctoolkit.in/' },
  { img: wpRehanza, alt: 'Rehanza', name: 'Rehanza', desc: 'D2C e-commerce brand storefront — Home & Kitchen products, listings and operations.', link: 'https://rehanza.in/' },
  { img: wpCozypaw, alt: 'CozyPaw', name: 'CozyPaw', desc: 'Shopify pet store for the US market — verified products, collections and storefront.', link: 'https://usacozypaw.com/' },
  { img: wpHnacontracting, alt: 'HNA Contracting', name: 'HNA Contracting', desc: 'General contracting company in Al-Jubail, Saudi Arabia — civil, mechanical, electrical, equipment rental & skilled manpower for industrial sectors.', link: 'https://hnacontracting.com/' },
];

const Wordpress = () => (
  <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
    {wordpressSites.map((s) => (
      <a key={s.name} href={s.link} target="_blank" rel="noreferrer" className="lift block bg-white rounded-2xl border border-purple-100 p-3 flex flex-col gap-2 w-full">
        <img src={s.img} alt={s.alt} width="200" height="210" loading="lazy" className="w-full h-[130px] min-[360px]:h-[150px] sm:h-[210px] object-cover border border-purple-100 rounded-xl" />
        <h3 className="font-bold text-sm sm:text-base text-[#10132C]">{s.name}</h3>
        <p className="text-sm text-[#667085]">WordPress Site</p>
      </a>
    ))}
  </div>
);

export default Wordpress;
