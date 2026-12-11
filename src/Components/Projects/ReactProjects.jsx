import React from 'react';
import project1 from '../images/Projects/Campaign.png';
import project2 from '../images/Projects/arshify.png';
import project3 from '../images/Projects/food.png';
import project4 from '../images/Projects/flamingo.png';
import project5 from '../images/Projects/resumeBuilder.png';
import project6 from '../images/Projects/WeatherApp.png';
import project7 from '../images/Projects/AgeCalculator.png';
import project8 from '../images/Projects/ReactPro.png';
import project9 from '../images/Projects/valentine.png';

export const reactProjectItems = [
  { img: project1, alt: 'Template Showcase', title: 'Template Showcase', sub: 'React Js Project', link: 'https://beta.campaigntemplate.com/' },
  { img: project2, alt: 'Arshify', title: 'Arshify - Music Player', sub: 'Javascript Project', link: 'https://arsadssss.github.io/arshify/' },
  { img: project3, alt: 'Food', title: 'Food', sub: 'Javascript Project', link: 'https://arsadssss.github.io/food/' },
  { img: project4, alt: 'Pink Flamingo', title: 'Pink Flamingo', sub: 'React Js Project', link: 'https://arsadssss.github.io/Pink-Flamingo/' },
  { img: project5, alt: 'Resume Builder', title: 'Resume Builder', sub: 'Javascript Project', link: 'https://arsadssss.github.io/Resume-Builder/' },
  { img: project6, alt: 'Weather App', title: 'Weather App', sub: 'React Js Project', link: 'https://arsadssss.github.io/Weather-App/' },
  { img: project7, alt: 'Age Calculator', title: 'Age Calculator', sub: 'Javascript Project', link: 'https://arsadssss.github.io/Age-Calculator/' },
  { img: project8, alt: 'React Small Projects', title: 'Small Projects', sub: 'React Js Project', link: 'https://arsadssss.github.io/ReactProjects/' },
  { img: project9, alt: 'Valentine', title: 'Valentine', sub: 'Javascript Project', link: 'https://arsadssss.github.io/valentine/valentineDayProposal.html' },
];

const card = 'lift bg-white rounded-2xl border border-purple-100 p-3 flex flex-col gap-2 w-full';
const ReactProjects = () => (
  <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
    {reactProjectItems.map((it) => (
      <div key={it.title} className={card}>
        <a href={it.link} target="_blank" rel="noreferrer"><img src={it.img} alt={it.alt} width="200" height="210" loading="lazy" className="w-full h-[130px] min-[360px]:h-[150px] sm:h-[210px] object-cover border border-purple-100 rounded-xl" /></a>
        <h3 className="font-bold text-sm sm:text-base text-[#10132C]">{it.title}</h3>
        <p className="text-sm text-[#667085]">{it.sub}</p>
      </div>
    ))}
  </div>
);

export default ReactProjects;
