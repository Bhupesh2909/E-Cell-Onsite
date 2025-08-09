import React from "react";
import "./Main.css";
import insta from "../assets/images/insta.jpeg";
import linkedin from "../assets/images/linkedin.png";
import gmail from "../assets/images/gmail.png";
import dp from "../assets/images/dp.png";
import p1 from "../assets/images/p1.jpeg";
import p2 from "../assets/images/p2.jpg";
import p3 from "../assets/images/p3.jpeg";
import p4 from "../assets/images/p4.jpg";
import p5 from "../assets/images/p5.jpg";
import p6 from "../assets/images/p6.jpg";
import twitter from "../assets/images/twitter.jpg";
import bd from "../assets/images/backendlogo.jpg";
import fd from "../assets/images/frontendlogo.jpg";
import art from "../assets/images/artistlogo.jpg";
import phone from "../assets/images/phonelogo.jpg";
import main from "../assets/images/mainlogo.jpg";

const Home = () => {
  return (
    <div className="home-container">
      
      <nav className="navbar" aria-label="Main Navigation">
        <img src={main} alt="Logo" />
        <a href="#overview">Overview</a>
        <a href="#intro">Intro</a>
        <a href="#skills">Skills</a>
        <a href="#work">Projects</a>
        <a href="#footer">Contact</a>
      </nav>

      <main>
        <section className="overview" id="overview">
          <h1>Frontend Developer | Backend Developer | Digital Artist</h1>
          <h2>Crafting seamless web experiences & captivating digital art.</h2>
          <img className="dp" src={dp} alt="Profile of Bhupesh" />
        </section>

        {/* Intro Section */}
        <section className="intro" id="intro">
          <h3>Hi, I'm Bhupesh. Nice to meet you!</h3>
          <p className="about">
            I am an aspiring web developer passionate about creating full-stack applications. 
            I have been an artist since childhood, and now I've expanded into digital art.
             Even without formal training, my love for drawing and creativity keeps growing every day. 
             I thrive on solving complex problems through code and continuously learning new technologies. 
            Combining my technical skills with artistic expression allows me to build unique and engaging digital experiences. 
            I am excited to contribute my creativity and dedication to impactful projects.
          </p>
        </section>


        <section className="skills" id="skills">
          <div className="skill">
            <img src={bd} alt="bdlogo" />
            <h3>Backend Developer</h3>
            <p>
              I enjoy how the backend powers the frontend’s requests, ensuring
              scalability and performance.
            </p>
            <h4>Tools & Tech</h4>
            <ul>
              <li>MongoDB</li>
              <li>Node.js</li>
              <li>Express.js</li>
            </ul>
          </div>

          <div className="skill">
            <img src={fd} alt="" />
            <h3>Frontend Developer</h3>
            <p>
              The interactive and responsive nature of the frontend inspires me
              the most.
            </p>
            <h4>Languages</h4>
            <ul>
              <li>HTML, CSS, JavaScript</li>
            </ul>
            <h4>Dev Tools</h4>
            <ul>
              <li>React.js</li>
              <li>Vanilla JS</li>
              <li>Git & GitHub</li>
            </ul>
          </div>

          <div className="skill">
            <img src={art} alt="" />
            <h3>Digital Artist</h3>
            <p>
              I've been drawing since childhood — from anime & cars to modern
              digital creations.
            </p>
            <h4>Art Tools</h4>
            <ul>
              <li>Photoshop</li>
              <li>Ibis Paint X</li>
              <li>Pen & Paper</li>
            </ul>
          </div>
        </section>


        <section className="work" id="work">
          <h3>Some of my work in Full-Stack and Digital Art</h3>
          <div className="project">
            <img src={p1} alt="Project 1" />
            <img src={p2} alt="Project 2" />
            <img src={p3} alt="Project 3" />
            <img src={p4} alt="Project 4" />
            <img src={p5} alt="Project 5" />
            <img src={p6} alt="Project 6" />
          </div>
        </section>
      </main>
      

      <footer className="footer" id="footer">
        <div className="collab">
          <p>Start a Project</p>
          <div>Impressed by my portfolio? I'd love to hear from you about collaboration opportunities.</div>
          <button>Let's go</button>  
        </div>
       
        <div className="media">
          <img src={main} className="logo" alt="Logo" />
          <p>Living, Learning & Leveling up one day at a time!!</p>
          <div className="images">
           <a href=""><img src={phone} alt="Phone" /></a> 
            <a
              href="https://instagram.com/"
              target="_blank"
              rel="noreferrer"
            >
              <img src={insta} alt="Instagram" />
            </a>
            <a
              href="https://linkedin.com/in/"
              target="_blank"
              rel="noreferrer"
            >
              <img src={linkedin} alt="LinkedIn" />
            </a>
            <a href="https://gmail.com/"
              target="_blank"
              rel="noreferrer"
            >
              <img src={gmail} alt="Gmail" />
            </a>
            <a href="https://twitter.com/"
              target="_blank"
              rel="noreferrer"
              >
              <img src={twitter} alt="Twitter"/>
              </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
