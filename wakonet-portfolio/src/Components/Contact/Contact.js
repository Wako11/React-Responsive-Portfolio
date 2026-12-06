import React, { useRef } from 'react'
import './contact.css';
import emailjs from '@emailjs/browser';
import Walmart from '../../assets/walmart.webp';
import Adobe from '../../assets/adobe.webp';
import Microsoft from '../../assets/microsoft.webp';
import Facebook from '../../assets/facebook.webp';
import facebookicon from '../../assets/facebook-icon.png';
import twitter from '../../assets/twitter.png';
import instagram from '../../assets/instagram.png';
import youtube from '../../assets/youtube.png';

const Contact = () => {

  const form = useRef();

  
  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm('service_u4p8vlb', 'template_2br6nqk', form.current, {
        publicKey: 'plJOqBNjgMXu3VQEt',
      })
      .then(
        () => {
          console.log('SUCCESS!');
          e.target.reset();
          alert('Email Sent !');
        },
        (error) => {
          console.log('FAILED...', error.text);
        },);
    };

  return (
   <section id="contactPage">
    <div id="clients">
      <h1 className="contactPageTitle">My Clients</h1>
      <p className="clientDesc">
      The ideal partner for a modern front-end engineer and digital growth specialist includes innovative publishers, tech platforms, and online enterprises—such as Bluemark Publishers and Caaradar.co.ke—by engineering responsive React.js web apps, developing high-performance corporate websites, and executing data-driven social media marketing campaigns to elevate digital brand authority. 
      </p>
      <div className="clientImgs">
        <img src={Walmart} alt="wa" className="clientImg" />
        <img src={Adobe} alt="ad" className="clientImg" />
        <img src={Microsoft} alt="ms" className="clientImg" />
        <img src={Facebook} alt="fb" className="clientImg" />
      </div>
    </div>
    <div id="contact">
      <h1 className="contactPageTitle">Contact Us</h1>
      <span className="contactDesc">Send us a message for opportunities</span>
      <form className="contactForm" ref={form}  onSubmit={sendEmail}>
        <input type="text" className="name" placeholder="Your Name" name='your_name' />
        <input type="email" className="email" placeholder="Your Email" name='your_email' />
        <textarea className='msg' name="message" rows="5" placeholder="Your Message"></textarea>
        <button type='submit' value='send' className='submitBtn'>Submit</button>
      </form>
      <div className="links">
        <img src={facebookicon} alt="" className="link" />
        <img src={twitter} alt="" className="link" />
        <img src={youtube} alt="" className="link" />
        <img src={instagram} alt="" className="link" />
      </div>
    </div>
   </section>
  )
}

export default Contact
