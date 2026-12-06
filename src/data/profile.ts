// Single source of truth for all site content.
// Update this file when the resume changes; components render from it.
// Never add a phone number here.

export type Link = { label: string; href: string };

export type SkillGroup = { title: string; icon: "data" | "cloud" | "warehouse" | "ai" | "code"; items: string[] };

export type Role = {
  title: string;
  company: string;
  location: string;
  start: string;
  end: string;
  bullets: string[];
};

export type Project = {
  title: string;
  image: string;
  description: string;
  tags: string[];
  codeUrl?: string;
};

export type Certification = { name: string; short: string; issuer: string; year: string };

export type Education = {
  degree: string;
  field: string;
  school: string;
  location?: string;
  // Leave out start/end to hide the dates for an entry.
  start?: string;
  end?: string;
};

export const profile = {
  name: "Amresh Sharma",
  firstName: "Amresh",
  headline: "Data Engineer @ IBM | Databricks Certified",
  intro: [
    "I build cloud data pipelines and lakehouses with Python, SQL, PySpark, Databricks, Snowflake, Azure and AWS.",
    "5+ years across data and software engineering, turning raw data into reliable, analytics-ready datasets.",
  ],
  photo: { src: "/img/amresh-headshot.webp", width: 800, height: 1000 },
  // JPG copy for link previews (some social crawlers skip WebP).
  ogImage: { src: "/img/amresh-headshot.jpg", width: 800, height: 1000 },
  resume: {
    href: "/pdf/Amresh-Sharma-Data-Engineer-Resume.pdf",
    fileName: "Amresh Sharma - Data Engineer Resume.pdf",
  },
  yearsExperience: "5+",
  email: "amreshkrishna050@gmail.com",
  location: "Calgary, AB",
  siteUrl: "https://www.amreshsharma.com.np",
  links: {
    linkedin: "https://www.linkedin.com/in/amresh-sharma-8708b0192/",
    github: "https://github.com/AmreshSharma01",
  },

  about: [
    "I am a Data Engineer at IBM in Calgary with 5+ years of experience across data and software engineering. I design ETL/ELT pipelines and Medallion (Bronze/Silver/Gold) lakehouses with PySpark and SQL on Azure, AWS, Databricks and Snowflake.",
    "I hold a Master's in Geomatics Engineering from the University of Calgary and a Bachelor's in Computer Science. Alongside pipeline work, I build data quality and reconciliation checks, apply generative and agentic AI to data workflows, and bring a geospatial background to location-aware analytics.",
  ],

  skills: [
    {
      title: "Data Engineering",
      icon: "data",
      items: [
        "Python", "SQL", "PySpark", "Apache Spark", "Databricks", "Delta Lake", "ETL/ELT",
        "Medallion Architecture", "Data modeling", "SCD Type 1/2", "STTM", "Data quality and validation", "Pytest",
      ],
    },
    {
      title: "Cloud Platforms",
      icon: "cloud",
      items: [
        "Azure Data Factory", "Azure Databricks", "ADLS Gen2", "AWS Glue", "S3", "Athena",
        "Glue Data Catalog", "Lambda", "Step Functions", "EventBridge", "CloudWatch",
      ],
    },
    {
      title: "Warehousing & Databases",
      icon: "warehouse",
      items: [
        "Snowflake", "SQL Server", "PostgreSQL/PostGIS", "MySQL", "MongoDB", "Git", "GitHub Actions", "CI/CD",
      ],
    },
    {
      title: "AI & Analytics",
      icon: "ai",
      items: ["LLMs", "RAG", "Agentic AI", "IBM watsonx", "Pandas", "NumPy", "scikit-learn", "Power BI"],
    },
    {
      title: "Software & GIS",
      icon: "code",
      items: [
        "Java Spring Boot", "Flask", "Node.js", "REST APIs", "React.js", "JavaScript",
        "ArcGIS Pro", "ArcPy", "GeoPandas", "QGIS",
      ],
    },
  ] satisfies SkillGroup[],

  experience: [
    {
      title: "Data Engineer",
      company: "IBM",
      location: "Canada (Hybrid)",
      start: "May 2026",
      end: "Present",
      bullets: [
        "Air Canada: profiled and analyzed PNR, flight, itinerary and meal-preorder datasets in Snowflake SQL, reviewing data models, business rules and STTM mappings.",
        "Fixed-asset ERP migration: built Python/Pandas/OpenPyXL workflows converting legacy Excel data into JD Edwards upload-ready templates, with automated validation and reconciliation.",
        "RFP Intelligence Agent: agentic AI pipeline on the ICA Developer API that cut RFP processing time by ~70% and prompt payload by ~90%.",
        "Led a team of 8 in the 2026 IBM watsonx Challenge to build BHive, an AI work-coach platform integrating Jira, Outlook, Slack and Microsoft Graph.",
      ],
    },
    {
      title: "Data Engineer",
      company: "Deloitte",
      location: "Toronto, ON (Remote)",
      start: "May 2025",
      end: "Apr 2026",
      bullets: [
        "ETL/ELT pipelines with Azure Data Factory, Azure Databricks, PySpark and SQL.",
        "Medallion Architecture on ADLS Gen2 and Delta Lake.",
        "Spark tuning through partitioning, caching and query optimization; automated incremental ingestion and data quality validation.",
      ],
    },
    {
      title: "Data Engineer",
      company: "Wipro",
      location: "Calgary, AB (Hybrid)",
      start: "Dec 2023",
      end: "Mar 2025",
      bullets: [
        "ETL/ELT pipelines with AWS Glue, PySpark, Python and SQL.",
        "Data lakes on S3, Glue Data Catalog and Athena.",
        "Workflow automation with Lambda, EventBridge and Step Functions; monitoring with CloudWatch.",
      ],
    },
    {
      title: "Software Engineer | Data Engineer",
      company: "Aerialarts",
      location: "United States (Remote)",
      start: "Jul 2021",
      end: "Aug 2023",
      bullets: [
        "ETL into PostgreSQL that improved data quality and accuracy by 25%.",
        "Spring Boot/Node.js REST APIs and microservices (20% fewer cart drop-offs).",
        "PostGIS query tuning (15% lower latency); scikit-learn segmentation (+30% accuracy).",
      ],
    },
  ] satisfies Role[],

  projects: [
    {
      title: "NovaCart ETL Pipeline",
      image: "/img/portfolio_novacart.jpg",
      description:
        "Medallion pipeline ingesting multiple sources, with incremental processing, SCD Type 1/2 dimensions, automated validation and Pytest coverage.",
      tags: ["Python", "Pandas", "SQL", "Pytest"],
    },
    {
      title: "Retail Sales Data Warehouse",
      image: "/img/portfolio_retail_dwh.jpg",
      description:
        "Bronze/Silver/Gold warehouse integrating CRM and ERP sources into a star schema, with T-SQL cleansing procedures and data quality checks.",
      tags: ["SQL Server", "T-SQL"],
    },
    {
      title: "Calgary Transit Companion",
      image: "/img/portfolio_transit.jpg",
      description:
        "Transit analytics app processing 1M+ GTFS and weather records, with ML-based delay prediction served through REST APIs.",
      tags: ["Flask", "SQLAlchemy", "scikit-learn"],
      codeUrl: "https://github.com/AmreshSharma01/calgary_transit_companion",
    },
    {
      title: "EV Charging Station Optimizer",
      image: "/img/portfolio_evcharging.jpg",
      description:
        "Spatial data mining app to optimize EV charging locations in Calgary using traffic, demographics and infrastructure data with clustering and forecasting.",
      tags: ["Spatial data mining", "Clustering", "Forecasting"],
      codeUrl: "https://github.com/AmreshSharma01/Calgary-EV-Charging-Station-Placement",
    },
    {
      title: "Calgary Permits & Traffic Web Map",
      image: "/img/portfolio_traffic.jpg",
      description:
        "Leaflet.js web map combining building permits and traffic accident data with heatmaps, clustering and time filters from the Calgary Open Data API.",
      tags: ["Leaflet.js", "JavaScript", "Open Data API"],
      codeUrl: "https://github.com/AmreshSharma01/calgary-permits-map",
    },
    {
      title: "Geospatial WMS Web Mapping",
      image: "/img/portfolio_wms.jpg",
      description:
        "MapServer deployment serving dynamic Web Map Service (WMS) layers to a Leaflet.js thin client, integrating multiple GIS datasets.",
      tags: ["MapServer", "WMS", "Leaflet.js"],
      codeUrl:
        "https://github.com/AmreshSharma01/Geospatial-Web-Mapping-Service-WMS-Application-with-Leaflet-Client",
    },
    {
      title: "Pedestrian Network Analysis",
      image: "/img/portfolio_pedestrian.jpg",
      description:
        "ArcGIS Network Analyst model for shortest-path pedestrian routing in Nose Hill Park, using a digitized trail network and accessibility analysis.",
      tags: ["ArcGIS Pro", "Network Analyst"],
      codeUrl: "https://github.com/AmreshSharma01/Nose-Hill-Park-Pedestrian-Network-Analysis-with-ArcGIS-Pro",
    },
    {
      title: "BookNest",
      image: "/img/portfolio_booknest.jpg",
      description:
        "Flask book review app integrating the Google Books API for metadata and Gemini AI for book summaries.",
      tags: ["Flask", "Google Books API", "Gemini"],
      codeUrl: "https://github.com/AmreshSharma01/BookNest",
    },
    {
      title: "Hospital Management System",
      image: "/img/portfolio_hospital.jpg",
      description:
        "Full-stack system for managing hospital patient records with role-based access control.",
      tags: ["Node.js", "Express.js", "MySQL", "React.js"],
      codeUrl: "https://github.com/AmreshSharma01/Hospital-Management-System",
    },
  ] satisfies Project[],

  certifications: [
    { name: "Databricks Certified Data Engineer Associate", short: "Databricks Data Engineer Associate", issuer: "Databricks", year: "2026" },
    { name: "AWS Certified Cloud Practitioner", short: "AWS Cloud Practitioner", issuer: "AWS", year: "2026" },
    { name: "IBM Generative & Agentic AI Data Engineer", short: "IBM Generative & Agentic AI", issuer: "IBM", year: "2026" },
    { name: "Claude Certified Developer – Foundations", short: "Claude Certified Developer", issuer: "Anthropic", year: "2026" },
    { name: "Codex Solutions Practitioner", short: "OpenAI Codex Practitioner", issuer: "OpenAI", year: "2026" },
    { name: "Designing and Implementing a Data Science Solution on Azure", short: "Azure Data Science Solution", issuer: "Microsoft", year: "2025" },
  ] satisfies Certification[],

  education: [
    {
      degree: "M.Eng.",
      field: "Geomatics Engineering",
      school: "University of Calgary",
    },
    {
      degree: "B.Tech.",
      field: "Computer Science and Engineering",
      school: "SRKR Engineering College",
      location: "India",
    },
  ] satisfies Education[],
} as const;

export const navItems: Link[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Certs", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];
