import React from 'react';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';


const AboutMe = () => {
  return (
    <section id="about-me">
      <img src="/path/to/your/photo.jpg" alt="Моята снимка" />
      <h2>Здравейте, аз съм [Твоето име]!</h2>
      <p className="moto">"Вярвам, че с правилните технологии можем да променим света, и аз искам да бъда част от тази промяна."</p>
      <p>Аз съм млад и амбициозен програмист с опит в HTML, CSS, JavaScript, React, контрол на версиите, Git, GitHub и Node.js като package.</p>
      <a href="[линк към LinkedIn]">LinkedIn</a>
      <a href="[линк към GitHub]">GitHub</a>
    </section>
  );
};

export default AboutMe;