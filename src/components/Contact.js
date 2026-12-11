import "../css/Contact.css";
import useReveal from "../hooks/useReveal";
import EmailIcon from "../assets/email.png";
import LinkedInIcon from "../assets/linkedin.png";
import YoutubeIcon from "../assets/youtube.png";

const contactMethods = [
  {
    icon: EmailIcon,
    alt: "Email",
    text: "teyjingsheng@gmail.com",
    link: "mailto:teyjingsheng@gmail.com",
    label: "Send me an email at teyjingsheng@gmail.com",
  },
  {
    icon: LinkedInIcon,
    alt: "LinkedIn",
    text: "LinkedIn",
    link: "https://www.linkedin.com/in/jingshenggg/",
    label: "Connect with me on LinkedIn",
  },
  {
    icon: YoutubeIcon,
    alt: "Youtube",
    text: "Mr. JS",
    link: "https://www.youtube.com/@hellothisisjs",
    label: "Subscribe to my YouTube channel",
  }
];

function Contact() {
  const [ref, isVisible] = useReveal();


  return (
    <section
      id="contact"
      ref={ref}
      className={`section-fade ${isVisible ? 'visible' : ''}`}
      aria-labelledby="contact-title"
    >
      <p className="section__text__p1" aria-hidden="true">Get in Touch</p>
      <h2 id="contact-title" className="title">Contact Me</h2>
      <div className="contact-info-upper-container">
        {contactMethods.map((method) => (
          <div 
            key={method.alt} 
            className="contact-info-container"
          >
            <div className="icon-wrapper">
              <img
                src={method.icon}
                alt={method.alt}
                className="icon contact-icon"
                loading="lazy"
              />
            </div>
            <p>
              <a 
                href={method.link}
                {...(method.link.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                aria-label={method.label}
              >
                {method.text}
              </a>
            </p>
          </div>
        ))}
      </div>
      <div className="contact-message">
        <p>I'm always interested in hearing about new opportunities and collaborations!</p>
      </div>
    </section>
  );
}

export default Contact;
