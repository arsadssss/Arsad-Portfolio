import React from 'react';
import project1 from '../images/Projects/BoomTherapy.png';
import project2 from '../images/Projects/LKN.png';
import project3 from '../images/Projects/Radiology.png';
import project4 from '../images/Projects/tonya.png';
import project5 from '../images/Projects/Michigan.png';
import project6 from '../images/Projects/excellence.png';
import project7 from '../images/Projects/blissDivorce.png';
import project8 from '../images/Projects/UPS.png';
import project9 from '../images/Projects/virtual.png';

export const emailTemplateItems = [
  { img: project2, alt: 'LKN Strategies', title: 'LKN Strategies', link: 'https://campurl.com/2024/Oct/LKN/index2.html' },
  { img: project3, alt: 'Radiology', title: 'Radiology', link: 'https://campurl.com/2024/Oct/Radiology/index.html' },
  { img: project7, alt: 'BlissDivorce', title: 'BlissDivorce', link: 'https://campurl.com/2024/Feb/BlissDivorse/Non-Family-Law.html' },
  { img: project4, alt: 'Tonya', title: 'Tonya', link: 'https://campurl.com/2024/Apr/Non-pareil/tonya.html' },
  { img: project5, alt: 'Michigan', title: 'Michigan', link: 'https://campurl.com/2024/Mar/Michigan/index1.html' },
  { img: project6, alt: 'Excellence', title: 'Excellence', link: 'https://campurl.com/2024/Feb/excellence/index1.html' },
  { img: project1, alt: 'Boom Therapy', title: 'Boom Therapy', link: 'https://campurl.com/2024/Oct/BoomTherapy/index.html' },
  { img: project8, alt: 'UPS', title: 'UPS', link: 'https://campurl.com/2024/Mar/UPS/EN.html' },
  { img: project9, alt: 'Virtual Field', title: 'Virtual Field', link: 'https://campurl.com/2024/Apr/virtualField/indexU1.html' },
];

const EmailTemplate = () => (
  <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
    {emailTemplateItems.map((it) => (
      <div key={it.title} className="lift bg-white rounded-2xl border border-purple-100 p-3 flex flex-col gap-2 w-full">
        <a href={it.link} target="_blank" rel="noreferrer"><img src={it.img} alt={it.alt} width="200" height="210" loading="lazy" className="w-full h-[130px] min-[360px]:h-[150px] sm:h-[210px] object-cover border border-purple-100 rounded-xl" /></a>
        <h3 className="font-bold text-sm sm:text-base text-[#10132C]">{it.title}</h3>
        <p className="text-sm text-[#667085]">Email Template</p>
      </div>
    ))}
  </div>
);

export default EmailTemplate;
