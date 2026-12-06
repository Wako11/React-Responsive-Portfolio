import React from 'react';
import './works.css';
import Portfolio1 from '../../assets/portfolio-1.jpg';
import Portfolio2 from '../../assets/portfolio-2.jpg';
import Portfolio3 from '../../assets/portfolio-3.jpg';
import Portfolio4 from '../../assets/portfolio-4.jpg';
import Portfolio5 from '../../assets/portfolio-5.jpg';
import Portfolio6 from '../../assets/portfolio-6.jpg';


const Works = () => {
  return (
   <section id='works'>
    <h2 className="workstitle">Our Portfolio</h2>
    <span className="worksDesc">Passionate and precise front-end engineers design, build, and deploy dynamic or complex web applications—such as interactive dashboards, single-page apps, custom platforms, and user interfaces—by architecture-driven coding, constructing reusable components, managing intricate states, and optimizing rendering speed to ensure flawless user experiences.</span>
    <div className='worksImgs'>
        <img src={Portfolio1} alt="" className="worksImg" />
        <img src={Portfolio2} alt="" className="worksImg" />
        <img src={Portfolio3} alt="" className="worksImg" />
        <img src={Portfolio4} alt="" className="worksImg" />
        <img src={Portfolio5} alt="" className="worksImg" />
        <img src={Portfolio6} alt="" className="worksImg" />
    </div>
    <button className="workBtn">See More</button>
   </section>
  )
}

export default Works
