import React from "react";
import Hero from "./components/Hero";
import myImage from "./ashmi-image.jpeg";
import { SiHtml5, SiCss3, SiReact, SiPython, SiSqlite } from 'react-icons/si';
import { SiJavascript, SiPostman, SiFlask} from 'react-icons/si';
import {SiFastapi} from 'react-icons/si';
import { RiRobot2Fill,RiTeamFill } from "react-icons/ri";
import { LuDatabaseZap } from "react-icons/lu";     
import { TbHexagon3D } from "react-icons/tb";       
import { FaRobot } from "react-icons/fa";          
import { MdHub } from "react-icons/md";            
import myVideo from "./astra-rag-video.mp4";
import Video3 from "./viani-video.mp4";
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

      <section id="about" className="about-section">
          <h2>About Me?</h2>
          <p>Curiosity fuels the learning, technology drives the journey. 
            Focused on building intelligent software, exploring AI, 
            and creating solutions that deliver real-world value.</p>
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
                <SiReact size={50} color="#61DAFB" />
                <p>React</p>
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
                <p>REST API</p>
              </div>
              <div className="tech-element">
                <LuDatabaseZap size={50} color="#F7DF1E" />
                <p>RAG</p>
              </div>
              <div className="tech-element">
                <RiRobot2Fill size={50} color="#ff37afef" />
                <p>LLMs</p>
              </div>
            </div>
          </div>
          <div className="Technology-container">
            <h2>Frameworks</h2>
            <div className="tech-list-container">
              <div className="tech-element">
                <RiTeamFill size={50} color="#9a6cdf" />
                <p>CrewAI</p>
              </div>
              <div className="tech-element">
                <TbHexagon3D size={50} color="#e35d48" />
                <p>PydanticAI</p>
              </div>
              <div className="tech-element">
                <FaRobot size={50} color="#62b569" />
                <p>OpenAI Agent SDK</p>
              </div>
              <div className="tech-element">
                <MdHub size={50} color="#d12a38" />
                <p>MCP</p>
              </div>
              <div className="tech-element">
                <SiFlask size={50} color="#38b2ac" />
                <p>Flask</p>
              </div>
              <div className="tech-element">
                <SiFastapi size={50} color="#1b1ba9ff" />
                <p>FastAPI</p>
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
                <h3>AstraRAG – A RAG-based chatbot</h3>
                <p>A RAG-based chatbot that allows 
                  users to upload documents and ask natural 
                  language questions. It retrieves relevant information 
                  from the provided documents and generates accurate, 
                  context-aware responses using retrieval-augmented generation.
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
                <h3>Viani – An AI-powered skin anomaly detection platform</h3>
                <p>AI-powered skin anomaly detection platform that analyzes 
                  user-uploaded skin images along with textual symptoms to 
                  identify potential skin conditions and provide preliminary 
                  insights using multimodal AI models.
                </p>
              </div>
          </div>
      </section>

      <section id="contact" className="contact-section">
        <h2>Contact Me</h2>
          <div className="contact-container">
            {/* Top Line */}
            <p className="contact-intro">
              &lt;Open for opportunities, collabs, or just to talk tech - let’s make something great together./&gt;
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
