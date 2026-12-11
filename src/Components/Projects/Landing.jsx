import React from 'react';
import project1 from '../images/Projects/dashboard.png';
import project2 from '../images/Projects/BoldData.png';
import project3 from '../images/Projects/BlissLanding.png';
import project4 from '../images/Projects/weblaunch.jpg';
import project5 from '../images/Projects/candy.png';
import project6 from '../images/Projects/travelAgency.jpg';

export const landingItems = [
  { img: project1, alt: 'Infor', title: 'Infor', link: 'https://campurl.com/infor/public/index.html' },
  { img: project2, alt: 'Bold data', title: 'Bold Data', link: 'https://campurl.com/2024/Oct/BoldData/DataBase/en/database/company-ownership-structure-data/index.html' },
  { img: project3, alt: 'BlissDivorce', title: 'BlissDivorce', link: 'https://campurl.com/BlissDivorce/index-nfl-AffiliateProgram.html' },
  { img: project4, alt: 'Website Launch', title: 'Website Launch', link: 'https://arsadssss.github.io/Website-Launch/' },
  { img: project5, alt: 'Candy', title: 'Candy', link: 'https://arsadssss.github.io/Candy/' },
  { img: project6, alt: 'Travel Agency', title: 'Travel Agency', link: 'https://arsadssss.github.io/Travel-Agency/' },
];

const Landing = () => (
  <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
    {landingItems.map((it) => (
      <div key={it.title} className="lift bg-white rounded-2xl border border-purple-100 p-3 flex flex-col gap-2 w-full">
        <a href={it.link} target="_blank" rel="noreferrer"><img src={it.img} alt={it.alt} width="200" height="210" loading="lazy" className="w-full h-[130px] min-[360px]:h-[150px] sm:h-[210px] object-cover border border-purple-100 rounded-xl" /></a>
        <h3 className="font-bold text-sm sm:text-base text-[#10132C]">{it.title}</h3>
        <p className="text-sm text-[#667085]">Landing Page</p>
      </div>
    ))}
  </div>
);

export default Landing;
