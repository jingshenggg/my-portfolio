import { useEffect, useState } from "react";
import "../css/Profile.css";
import ProfilePic from "../assets/profile-pic.jpg";
import LinkedInIcon from "../assets/linkedin.png";
import GitHubIcon from "../assets/github.png";
import YoutubeIcon from "../assets/youtube.png";

const socialLinks = [
  {
    name: "LinkedIn",
    icon: LinkedInIcon,
    url: "https://www.linkedin.com/in/jingshenggg/",
  },
  {
    name: "GitHub",
    icon: GitHubIcon,
    url: "https://github.com/jingshenggg",
  },
  {
    name: "YouTube",
    icon: YoutubeIcon,
    url: "https://www.youtube.com/@hellothisisjs",
  },
];

const credentials = [
  "Databricks Certified Data Engineer Professional",
  "Neo4j Certified Professional",
];

function Profile() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);
  return (
    <section id="profile" className={`fade-in ${isVisible ? 'visible' : ''}`}>
      <div className="section__pic-container">
        <img 
          src={ProfilePic} 
          alt="Jing Sheng profile" 
          className="profile-image"
          width="1024"
          height="1536"
          loading="eager"
        />
      </div>
      <div className="section__text">
        <p className="section__text__p1">Hello, I am</p>
        <h1 className="profile-name">Jing Sheng</h1>
        <p className="section__text__p2">Data Engineer & Content Creator</p>
        <p className="profile-tagline">
          I build Databricks lakehouse platforms and Neo4j knowledge graphs.
        </p>
        <ul className="profile-badges" aria-label="Certifications">
          {credentials.map((credential) => (
            <li key={credential} className="profile-badge">
              <span aria-hidden="true">✓</span> {credential}
            </li>
          ))}
        </ul>
        <div className="btn-container">
          <a href="#projects" className="btn btn-color-2">
            View Projects
          </a>
          <a href="#contact" className="btn btn-color-1">
            Contact Me
          </a>
        </div>
        <div 
          className="socials-container"
          role="group" 
          aria-label="Social media links"
        >
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit my ${social.name} profile`}
              className="social-link"
            >
              <img
                src={social.icon}
                alt={`${social.name} icon`}
                className="icon"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Profile;
