import "../css/Experience.css";
import useReveal from "../hooks/useReveal";
import associate from "../assets/Databricks Certified Data Engineer Associate.pdf";
import professional from "../assets/Databricks Certified Data Engineer Professional.pdf";
import neo4j from "../assets/Neo4j Certified Professional Certificate.pdf";

const workExperiences = [
  {
    role: "Data Engineer",
    company: "Hyundai Motor Group Innovation Center Singapore",
    period: "2025 – Present",
    summary:
      "Building the Databricks data platform from scratch and feeding its Silver-layer data into a Neo4j knowledge graph.",
  },
  {
    role: "Data Engineer",
    company: "Azendian Solutions",
    period: "2024 – 2025",
    summary:
      "Delivered a repeatable real-time data solution for multiple clients: read live data over BACnet, Modbus and OPC UA, loaded it into PostgreSQL with ETL, and served it to front-end apps for real-time values and aggregated calculations.",
  },
  {
    role: "Software Engineer Full-Stack Web",
    company: "Anacle Systems",
    period: "2023 – 2024",
  },
  {
    role: "Part-time IT Assistant/Administrator",
    company: "NTU Asian School of the Environment",
    period: "2020 – 2023",
  },
];

const certifications = [
  {
    role: "Databricks Certified Data Engineer Professional",
    period: "2026 – 2028",
    pdf: professional,
  },
  {
    role: "Databricks Certified Data Engineer Associate",
    period: "2025 – 2027",
    pdf: associate,
  },
  {
    role: "Neo4j Certified Professional",
    period: "2026",
    pdf: neo4j,
  },
];

function Experience() {
  const [ref, isVisible] = useReveal();


  return (
    <section
      id="experience"
      ref={ref}
      className={`section-fade ${isVisible ? "visible" : ""}`}
    >
      <div className="section-content">
        <p className="section__text__p1" aria-hidden="true">
          Explore My
        </p>
        <h2 className="title">Work Experience</h2>
        <div className="timeline-container">
          {workExperiences.map(({ role, company, period, summary }, index) => (
            <div
              key={index}
              className="timeline-item"
            >
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <h3>{company}</h3>
                  <span className="period">{period}</span>
                </div>
                <div className="role">{role}</div>
                {summary && <p className="role-summary">{summary}</p>}
              </div>
            </div>
          ))}
        </div>

        <h2 className="title certifications-title">
          Professional Certifications
        </h2>
        <div className="certifications-container">
          {certifications.map(({ role, period, pdf }, index) => (
            <div
              key={index}
              className="certification-item"
            >
              <div className="certification-header">
                <h3>{role}</h3>
                <span className="period">{period}</span>
              </div>
              <div className="certification-badge">
                <embed
                  src={pdf}
                  type="application/pdf"
                  width="100%"
                  height="400px"
                  className="pdf-preview"
                  title={role}
                />
              </div>
              <a
                className="certification-link"
                href={pdf}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open certificate (PDF) ↗
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
