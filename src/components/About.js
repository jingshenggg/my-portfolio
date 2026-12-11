import "../css/About.css";
import useReveal from "../hooks/useReveal";
import ExperienceIcon from "../assets/experience.png";
import EducationIcon from "../assets/education.png";

const aboutData = {
  experience: {
    title: "Experience",
    icon: ExperienceIcon,
    description: ["More than 3 years", "Software Development & Data Engineering"]
  },
  education: {
    title: "Education",
    icon: EducationIcon,
    description: [
      "Nanyang Technological University 2019 - 2023",
      "Bachelor of Engineering (Electrical & Electronic Engineering)",
      "with Honours (Distinction)",
      "Specialization: Computer Engineering"
    ]
  }
};

const techStack = [
  "Python",
  "C#",
  "SQL",
  "Cypher",
  "Dart",
  "Apache Spark",
  "Databricks",
  "Hadoop",
  "Hive",
  "ETL",
  "Kafka",
  "InfluxDB",
  "PostgreSQL",
  "BACnet",
  "Modbus",
  "OPC UA",
  "Neo4j",
  "Flutter",
  "Knowledge Graphs",
  "Data Engineering",
  "Web App Development",
  "Mobile App Development",
];

function About() {
  const [ref, isVisible] = useReveal();

  return (
    <section
      id="about"
      ref={ref}
      className={`section-fade ${isVisible ? 'visible' : ''}`}
      aria-labelledby="about-title"
    >
      <p className="section__text__p1" aria-hidden="true">Get To Know More</p>
      <h2 id="about-title" className="title">About Me</h2>
      <div className="section-container">
        <div className="about-details-container">
          <div className="about-containers">
            {Object.entries(aboutData).map(([key, data]) => (
              <div 
                key={key} 
                className="details-container"
              >
                <img
                  src={data.icon}
                  alt={`${data.title} icon`}
                  className="icon"
                  loading="lazy"
                />
                <h3>{data.title}</h3>
                <p>
                  {data.description.map((line, i) => (
                    <span key={i}>
                      {line}
                      {i < data.description.length - 1 && <br />}
                    </span>
                  ))}
                </p>
              </div>
            ))}
          </div>
          <div className="text-container">
            <p>
              I'm a data engineer with a full-stack development background. I build
              the platforms and pipelines that turn raw data into analytics-ready
              datasets and knowledge graphs.
            </p>
            <p>
              I started out building applications end to end, but kept getting drawn
              to the data behind them: how it moves between systems, how it's
              modelled, and how it's made available to others. That curiosity led me
              to data engineering.
            </p>
            <p>
              At Hyundai Motor Group Innovation Center Singapore (HMGICS), I was the{" "}
              <strong>first developer to explore Neo4j</strong> and to build the ETL
              pipeline that ingests data into it.{" "}
              <a href="#projects" className="about-link">See what I've built</a>.
            </p>
            <div className="skills-container">
              <h3>Tech Stack</h3>
              <div className="skills-grid">
                {techStack.map((tech) => (
                  <span key={tech} className="skill-tag">{tech}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
