import React from "react";
import Hero from "./components/Hero";
import myImage from "./ashmi.jpg";
import { SiHtml5, SiCss3, SiReact, SiYoutube, SiPython, SiSqlite } from 'react-icons/si';
import { SiDjango, SiJavascript, SiPostman, SiFlask, SiAwslambda } from 'react-icons/si';
import { SiYoutubekids, SiGithub, SiFastapi  } from 'react-icons/si';
import myVideo from "./atithi.ai.mp4";
import Video3 from "./mini_quiz.mp4";
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import Video2 from "./Truthabra.mp4";

const Home = () => {
  return (
    <>
    <div className="profile-container">
      <img src={myImage} alt="My image" className="profile-pic" />
    </div>
    <div className="hero-container">
      <h1>Hi, I am <span className="hero-title">Ashmi Singh</span></h1>
    </div>
    <Hero />
    </>
  );
}

function App() {
  return (
    <div className="App">
      <header className="header">
        <nav className="nav">
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </header>
      <div className="stars"></div> {/* background */}
      {/* Sections */}
      <section id="home">
        <Home />
      </section>

      <section id="about" class="about-section">
          <h2>About Me?</h2>
          <p>Half Human, Half Python script. I dream in APIs and Cloud Commands.</p>
          <div className="About-container">
          <div className="Technology-container">
            <h2>Technologies</h2>
            <div className="tech-list-container">
              <div className="tech-element">
                <SiHtml5 size={50} color="#E34F26" />
                <p>HTML</p>
              </div>
              <div className="tech-element">
                <SiCss3 size={50} color="#1572B6" />
                <p>CSS</p>
              </div>
              <div className="tech-element">
                <SiJavascript size={50} color="#F7DF1E" />
                <p>JavaScript</p>
              </div>
              <div className="tech-element">
                <SiPython size={50} color="#61DAFB" />
                <p>Python</p>
              </div>
              <div className="tech-element">
                <SiSqlite size={50} color="#1b1ba9ff" />
                <p>SQL</p>  
              </div>
              <div className="tech-element">
                <SiPostman size={50} color="#FF6C37" />
                <p>REST Api</p>
              </div>
            </div>
          </div>
          <div className="Technology-container">
            <h2>Frameworks</h2>
            <div className="tech-list-container">
              <div className="tech-element">
                <SiFlask size={50} color="#563d7c" />
                <p>Flask</p>
              </div>
              <div className="tech-element">
                <SiAwslambda size={50} color="#38b2ac" />
                <p>AWS</p>
              </div>
              <div className="tech-element">
                <SiFastapi size={50} color="#1b1ba9ff" />
                <p>FastAPI</p>
              </div>
              <div className="tech-element">
                <SiGithub size={50} color="#1b1ba9ff" />
                <p>GitHub</p>
              </div>
            </div>
          </div>
        </div>
        </section>

      <section id="projects" className="project-section">
        <h2>My Projects</h2>
          <div className="project-container">
              <video className="project-video" src={myVideo} autoPlay loop muted></video>
              <div className="project-content">
                <h3>Atithi.ai — AR/VR-Based Tourism Platform</h3>
                <p>At Atithi.ai, I worked on creating an immersive tourism 
                  experience using AR/VR and AI integration. I contributed 
                  to building the backend architecture with Python and implemented 
                  AI-driven personalization for user recommendations. 
                  The goal was to make exploring destinations more interactive, 
                  accessible, and tech-powered through seamless cloud deployment and smart automation.
                </p>
              </div>
          </div>
          <div className="project-container">
            <video className="project-video2" src={Video2} autoPlay loop muted></video>
            <div className="project-content">
                <h3>TruthAbra — AI-Powered Fact-Checker</h3>
                <p>TruthAbra is an AI-driven fact-checking 
                  web platform built to identify misinformation 
                  and verify digital content authenticity. 
                  I developed the backend, integrated machine
                  learning models for content validation, and 
                  designed APIs to analyze text and media accuracy. 
                  The goal was to make online information more transparent, reliable, and AI-assisted.
                </p>
              </div>
          </div>
          <div className="project-container">
            <video className="project-video2" src={Video3} autoPlay loop muted></video>
            <div className="project-content">
                <h3>Mini Quiz Web App </h3>
                <p>Developed a dynamic quiz web application 
                  using Flask where users can take timed quizzes, 
                  view instant results, and track their scores. 
                  The app features real-time question rendering, 
                  database integration for user responses, and a clean, 
                  interactive UI. Focused on enhancing logic handling, API integration, 
                  and backend performance.
                </p>
              </div>
          </div>
      </section>

      <section id="contact" className="contact-section">
        <h2>Contact Me</h2>
          <div className="contact-container">
            {/* Top Line */}
            <p className="contact-intro">
              &lt;Open for opportunities, collabs, or just to talk tech — let’s make something great together./&gt;
            </p>

            {/* Middle Row */}
            <div className="contact-middle">
              <div className="contact-left">
                <MailOutlineIcon fontSize="large" className="social-icon"/>
                <p>ashmivats@gmail.com</p>
              </div>
              <div className="contact-right">
                <p className="name">Ashmi Singh</p>
                <p className="college">Galgotias College of Engineering and Technology</p>
                <p className="college">Greater Noida, Noida</p>
              </div>
            </div>

            {/* Bottom Row */}
            <div className="contact-bottom">
              <div className="social-icons">
                <a href="https://github.com/Ashmi675" target="_blank" rel="noopener noreferrer">
                  <GitHubIcon fontSize="large" className="social-icon"/>
                </a>
                <a href="https://www.linkedin.com/in/ashmi-singh-881686298?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer">
                  <LinkedInIcon fontSize="large" className="social-icon"/>
                </a>
              </div>
              <p className="footer-note">© {new Date().getFullYear()} Ashmi Singh. All Rights Reserved.</p>
            </div>
          </div>
        </section>
    </div>
  );
}


export default App;
