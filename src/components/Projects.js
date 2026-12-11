import "../css/Projects.css";
import useReveal from "../hooks/useReveal";

const projects = [
  {
    title: "Databricks Data Platform",
    tagline: "Built from scratch, from workspace setup to dashboards",
    highlights: [
      "Set up the platform end to end: metastore, workspaces and compute.",
      "Wrote the PySpark and SQL ETL for a medallion architecture: raw source data lands in Bronze, is cleaned, joined and standardized in Silver, then published as curated Gold datasets.",
      "Gold powers a focused set of analytics dashboards.",
    ],
    tech: ["Databricks", "PySpark", "SQL", "Medallion Architecture", "ETL"],
  },
  {
    title: "Knowledge Graph (Neo4j)",
    tagline: "Turning Silver-layer data into a queryable graph",
    highlights: [
      "First developer at HMGICS to explore Neo4j and build the ETL pipeline that ingests data into it.",
      "Uses the already cleaned and joined Silver tables from Databricks as the source.",
      "Contributed in Ontology design.",
      "Configured the Neo4j Connector for Apache Spark on cluster compute.",
      "Initial loads write DataFrames to Neo4j in batch; incremental updates from CDF flow through Spark Structured Streaming into the graph.",
    ],
    tech: ["Neo4j", "Cypher", "Spark Connector", "Structured Streaming", "Knowledge Graphs", "Ontology"],
  },
  {
    title: "Data APIs on Hadoop (HDFS)",
    tagline: "Letting other teams get data in and out",
    highlights: [
      "Developed APIs that let other teams read data from, and upload data into, HDFS.",
      "Hands-on work with the Hadoop ecosystem.",
    ],
    tech: ["APIs", "Hadoop", "HDFS"],
  },
  {
    title: "Data Modelling",
    tagline: "Designing the Silver layer ERD",
    highlights: [
      "Modelling the relational layers that feed the lakehouse.",
      "Mapping those records to graph nodes, relationships and properties for Neo4j.",
    ],
    tech: ["Data Modelling", "Relational Schemas", "Graph Modelling"],
  },
];

function Projects() {
  const [ref, isVisible] = useReveal();

  return (
    <section
      id="projects"
      ref={ref}
      className={`section-fade ${isVisible ? "visible" : ""}`}
      aria-labelledby="projects-title"
    >
      <div className="projects-content">
        <p className="section__text__p1" aria-hidden="true">
          What I've Built
        </p>
        <h2 id="projects-title" className="title">
          Projects
        </h2>
        <p className="projects-intro">
          The main areas I work on at Hyundai Motor Group Innovation Center
          Singapore (HMGICS).
        </p>
        <div className="featured-grid">
          {projects.map(({ title, tagline, highlights, tech }) => (
            <article key={title} className="featured-card">
              <h3>{title}</h3>
              <p className="featured-tagline">{tagline}</p>
              <ul>
                {highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="featured-tags">
                {tech.map((t) => (
                  <span key={t} className="featured-tag">
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
