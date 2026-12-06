import React from 'react';
import './intro.css';
import bg from '../../assets/image.jpg';
import btnImg from '../../assets/contact.png';
import { Link } from 'react-scroll';

const Intro = () => {
  return (
   <section id="intro">
    <div className="introContent">
      <span className="hello">LINS WAKO,</span>
      <span className="introText"> <span className="introName">SOFTWARE DEVELOPER</span><br /><span className="introtext2">BIO</span></span>
      <p className="introPara">I am a front-end developer and a BSc Computer <br /> Science graduate, dedicated to building responsive, <br />dynamic user interfaces. My academic background <br /> provided me with a strong foundation in <br />software engineering principles, algorithm design, and modern <br /> database management. I specialize in React.js, leveraging <br /> JavaScript and modern UI libraries to turn complex wireframes <br /> into high-performance web applications. <br />I enjoy solving complex problems, writing clean code, and <br />working in collaborative teams. When I am not building apps <br />, I love keeping up with emerging web frameworks and<br /> contributing to open-source software.</p>
    
    </div>
    <img src={bg} alt="profile" className="bg" />
   </section>
  )
}

export default Intro;
