import React from 'react';
import './skills.css';
import UIDesign from '../../assets/ui-design.png';
import webDesign from '../../assets/website-design.png';
import AppDesign from '../../assets/app-design.png';

const Skills = () => {
  return (
    <div>
      <section id='skills'>
        <span className="skillTitle"> What we do ? </span>
        <span className="skillDesc"> We specialize in building modern, responsive, and interactive
          websites using React.js. From business landing pages and
          portfolios to dynamic user interfaces and web applications,
          we create fast, accessible, and user-friendly digital
          experiences. We also work with HTML, CSS, JavaScript, and
          API integrations to develop websites tailored to your needs.</span>
        <div className="skillBars">
          <div className="skillBar">
            <img src={UIDesign} alt="" className="skillBarImg" />
            <div className="skillBarText">
              <h2>Social Media Content Creation</h2>
              <p>We create engaging digital content for brands, businesses,
          and online communities.</p>
            </div>
          </div>
          <div className="skillBar">
            <img src={webDesign} alt="" className="skillBarImg" />
            <div className="skillBarText">
              <h2>Publishing & Editorial Services</h2>
              <p>  We support individuals, researchers, authors, and businesses
          with content preparation, editing, proofreading, formatting,
          and publishing assistance. </p>
            </div>
          </div>
          <div className="skillBar">
            <img src={AppDesign} alt="" className="skillBarImg" />
            <div className="skillBarText">
              <h2>Canva Design & Visual Branding</h2>
              <p>  Our design services
          include social media graphics, posters, flyers, presentations,
          brochures, banners, and branded marketing materials. 
        </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Skills;

