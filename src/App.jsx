
import React from "react";
import "./App.css";


function Navbar() {
    return (
        <nav className="main-navbar">
            <a href="#home" className="nav-logo">VK.</a>

            <div className="nav-links">
                <a href="#home">Home</a>
                <a href="#about">About</a>
                <a href="#skills">Skills</a>
                <a href="#projects">Projects</a>
                <a href="#education">Education</a>
                <a href="#contact">Contact</a>
            </div>
        </nav>
    );
}




// ==========================================
// HOME SECTION
// ==========================================

function Home() {
    return (
        <section className="hero" id="home">
            <div className="hero-top">
                <a href="#home" className="logo">VK.</a>
                <span>PORTFOLIO / 2026</span>
            </div>

            <div className="hero-content">
                <div className="hero-text">
                    <p className="eyebrow">HELLO, I'M VARUNI KULKARNI</p>

                    <h1>
                        Building ideas into
                        <span> digital experiences.</span>
                    </h1>

                    <h3>Computer Science Engineering Student</h3>

                    <p className="hero-description">
                        An aspiring software developer passionate about
                        Java Full Stack Development and Artificial
                        Intelligence. I enjoy creating practical,
                        technology-driven solutions and continuously
                        improving my problem-solving skills.
                    </p>

                    <div className="hero-buttons">
                        <a href="#projects" className="btn btn-light">
                            Explore My Work ↗
                        </a>

                        <a href="#contact" className="btn btn-outline">
                            Get In Touch
                        </a>
                    </div>

                    <p className="hero-note">
                        JAVA FULL STACK &nbsp; / &nbsp; AI &nbsp; / &nbsp; DEVELOPMENT
                    </p>
                </div>

                <div className="hero-image-area">
                    <div className="image-frame">
                        <img
                            src="/profile.jpg"
                            alt="Varuni Kulkarni"
                            className="profile-image"
                            onError={(e) => {
                                e.currentTarget.style.display = "none";
                                e.currentTarget.nextElementSibling.style.display = "flex";
                            }}
                        />

                        <div className="profile-fallback">VK</div>
                    </div>

                    <div className="image-caption">
                        <span>COMPUTER SCIENCE</span>
                        <span>2027 GRADUATE</span>
                    </div>
                </div>
            </div>

            <div className="hero-bottom">
                <span>01 — INTRODUCTION</span>
                <a href="#about">SCROLL TO EXPLORE ↓</a>
            </div>
        </section>
    );
}

// ==========================================
// SECTION TITLE COMPONENT
// ==========================================

function SectionTitle(props) {
    return (
        <div className="section-title">
            <p className="eyebrow">
                {props.number} / {props.label}
            </p>

            <h2>{props.title}</h2>

            <p>{props.description}</p>
        </div>
    );
}

// ==========================================
// ABOUT SECTION
// ==========================================

function About() {
    return (
        <section className="section about-section" id="about">
            <SectionTitle
                number="01"
                label="ABOUT ME"
                title="Turning ideas into practical solutions."
                description="A little introduction about my journey, interests and goals."
            />

            <div className="about-layout">
                <div className="about-copy">
                    <p>
                        I am a Computer Science Engineering student
                        with a strong interest in software development,
                        problem-solving and emerging technologies.
                    </p>

                    <p>
                        My learning journey includes Java programming,
                        full-stack development and AI-based projects.
                        I enjoy understanding how applications work
                        and transforming concepts into useful solutions.
                    </p>

                    <p>
                        I am currently focused on strengthening my
                        technical fundamentals and building projects
                        that combine software engineering with AI.
                    </p>

                    <a
                        href="https://www.linkedin.com/in/varunikulkarni/"
                        target="_blank"
                        rel="noreferrer"
                        className="text-link"
                    >
                        Connect with me on LinkedIn ↗
                    </a>
                </div>

                <div className="achievement-panel">
                    <p className="eyebrow">ACADEMIC HIGHLIGHTS</p>

                    <div className="achievement">
                        <h3>9.01</h3>
                        <div>
                            <strong>B.E. CGPA</strong>
                            <span>Computer Science Engineering</span>
                        </div>
                    </div>

                    <div className="achievement">
                        <h3>96%</h3>
                        <div>
                            <strong>Intermediate</strong>
                            <span>Keshav Smarak Junior College</span>
                        </div>
                    </div>

                    <div className="achievement">
                        <h3>10.0</h3>
                        <div>
                            <strong>School GPA</strong>
                            <span>St. Joseph's High School</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

// ==========================================
// SKILL CARD COMPONENT
// ==========================================

function SkillCard(props) {
    return (
        <div className="skill-card">
            <div className="skill-card-top">
                <span className="skill-icon">{props.icon}</span>
                <span className="skill-number">{props.number}</span>
            </div>

            <h3>{props.title}</h3>
            <p>{props.items}</p>
        </div>
    );
}

// ==========================================
// SKILLS SECTION
// ==========================================

function Skills() {
    return (
        <section className="section skills-section" id="skills">
            <SectionTitle
                number="02"
                label="MY TOOLKIT"
                title="Technical skills."
                description="Technologies, tools and computer science concepts I have learned and applied."
            />

            <div className="skills-grid">
                <SkillCard
                    number="01"
                    icon="⌘"
                    title="Frontend Development"
                    items="React.js, JavaScript, HTML5, CSS3"
                />

                <SkillCard
                    number="02"
                    icon="⚙"
                    title="Backend Development"
                    items="Java, Spring Boot"
                />

                <SkillCard
                    number="03"
                    icon="▤"
                    title="Databases"
                    items="MySQL, SQL, Relational Data Modelling, MongoDB"
                />

                <SkillCard
                    number="04"
                    icon="</>"
                    title="Programming Languages"
                    items="Java, C"
                />

                <SkillCard
                    number="05"
                    icon="▦"
                    title="Core Computer Science"
                    items="Data Structures & Algorithms, OOP, DBMS, OS, CN"
                />

                <SkillCard
                    number="06"
                    icon="⌘"
                    title="Developer Tools"
                    items="Git, GitHub, Visual Studio Code"
                />

                <SkillCard
                    number="07"
                    icon="✦"
                    title="AI Tooling"
                    items="GitHub Copilot, ChatGPT, Claude — AI-assisted coding, debugging and documentation"
                />
            </div>
        </section>
    );
}

// ==========================================
// PROJECT DATA
// ==========================================

const projectData = [
    {
        id: "foodsafe",
        number: "01",
        title: "FoodSafe AI",
        category: "AI / FULL STACK WEB APPLICATION",
        image: "/projects/foodsafety.png",

        description:
            "An AI-powered food safety and compliance platform designed to support food-risk assessment, inspection workflows and evidence management.",

        overview:
            "FoodSafe AI is an AI-powered food safety compliance platform designed to improve food hygiene monitoring and inspection processes. It combines machine learning, computer vision and a full-stack application to assess food safety risks and support authorities with better decision-making.",

        features: [
            "AI-based food risk assessment and explainable inspection scoring.",
            "Food image analysis using YOLO-based computer vision models.",
            "Evidence management with image preview.",
            "QR-based vendor verification.",
            "Dashboard analytics and inspection reports.",
            "Role-based access for Citizens, Inspectors, Admin and Authorities."
        ],

        technologies: [
            "Java",
            "Spring Boot",
            "React",
            "Python",
            "YOLO",
            "MySQL",
            "JWT",
            "Machine Learning"
        ]
    },

    {
        id: "safestreet",
        number: "02",
        title: "SafeStreet",
        category: "COMPUTER VISION / WEB APPLICATION",
        image: "/projects/safestreet.png",

        description:
            "An AI-based road damage detection and reporting system that helps identify road surface issues through image analysis.",

        overview:
            "SafeStreet is a road monitoring and reporting application that uses computer vision to identify road damage from uploaded images. The platform allows users to submit road damage reports and supports tracking and managing reported issues.",

        features: [
            "Road damage detection using a Vision Transformer model.",
            "Image upload and automated damage analysis.",
            "Road damage report submission.",
            "Report retrieval and status updates.",
            "FastAPI backend integration.",
            "Docker-based application setup."
        ],

        technologies: [
            "React",
            "Python",
            "FastAPI",
            "Computer Vision",
            "Vision Transformer",
            "SQLite",
            "Docker"
        ]
    },

    {
        id: "stock",
        number: "03",
        title: "Stock Price Prediction",
        category: "MACHINE LEARNING / FINANCIAL DATA",
        image: "/projects/stock-prediction.png",

        description:
            "A stock trend prediction project using LSTM and GRU models with technical indicators to analyze stock market data.",

        overview:
            "The Stock Price Prediction project analyses historical stock market data and uses deep learning models to predict stock trends. It combines technical indicators with LSTM and GRU models to generate BUY, HOLD and SELL signals.",

        features: [
            "Stock market data analysis.",
            "LSTM and GRU-based prediction models.",
            "Technical indicators such as RSI and MACD.",
            "Moving averages and Bollinger Bands.",
            "BUY, HOLD and SELL signal generation.",
            "FastAPI-based prediction endpoint."
        ],

        technologies: [
            "Python",
            "LSTM",
            "GRU",
            "FastAPI",
            "Pandas",
            "NumPy",
            "Machine Learning"
        ]
    }
];

// ==========================================
// PROJECT CARD CLASS COMPONENT
// ==========================================

class ProjectCard extends React.Component {
    render() {
        const project = this.props.project;

        return (
            <article className="project-card">
                <div className="project-visual">
                    <img
                        src={project.image}
                        alt={project.title + " project preview"}
                        className="project-image"
                    />
                </div>

                <div className="project-details">
                    <div className="project-heading">
                        <div>
                            <p className="eyebrow">
                                {project.category}
                            </p>

                            <h3>{project.title}</h3>
                        </div>

                        <span className="project-index">
                            {project.number}
                        </span>
                    </div>

                    <p className="project-description">
                        {project.description}
                    </p>

                    <a
                        href={"#project-" + project.id}
                        className="project-more-button"
                    >
                        More Details <span>↗</span>
                    </a>
                </div>
            </article>
        );
    }
}

// ==========================================
// PROJECTS SECTION
// ==========================================

function Projects() {
    return (
        <section className="section projects-section" id="projects">
            <SectionTitle
                number="03"
                label="SELECTED WORK"
                title="Projects that reflect my learning."
                description="A selection of applications and technical projects I have worked on."
            />

            <div className="projects-list">
                {projectData.map((project) => (
                    <ProjectCard
                        key={project.id}
                        project={project}
                    />
                ))}
            </div>
        </section>
    );
}

// ==========================================
// PROJECT DETAILS PAGE
// ==========================================

function ProjectDetails({ project }) {
    return (
        <div className="project-detail-page">

            {/* Original portfolio header style */}
            <header className="project-detail-header">
                <a href="#home" className="logo">VK.</a>
                <span>PORTFOLIO / 2026</span>
            </header>

            <main className="project-detail-main">

                <a href="#projects" className="back-to-projects">
                    ← Back to Projects
                </a>

                <div className="project-detail-heading">
                    <p className="eyebrow">{project.category}</p>

                    <h1>{project.title}</h1>

                    <p>{project.description}</p>
                </div>

                <div className="project-detail-image">
                    <img
                        src={project.image}
                        alt={project.title + " project"}
                    />
                </div>

                <section className="project-detail-section">
                    <p className="eyebrow">01 / OVERVIEW</p>

                    <h2>Project Overview</h2>

                    <p>{project.overview}</p>
                </section>

                <section className="project-detail-section">
                    <p className="eyebrow">02 / FEATURES</p>

                    <h2>Key Features</h2>

                    <ul className="project-feature-list">
                        {project.features.map((feature, index) => (
                            <li key={index}>
                                <span>↗</span>
                                {feature}
                            </li>
                        ))}
                    </ul>
                </section>

                <section className="project-detail-section">
                    <p className="eyebrow">03 / TECHNOLOGY</p>

                    <h2>Technologies Used</h2>

                    <div className="project-tech-list">
                        {project.technologies.map((technology, index) => (
                            <span key={index}>
                                {technology}
                            </span>
                        ))}
                    </div>
                </section>

                <div className="project-detail-footer">
                    <a href="#projects" className="project-more-button">
                        ← Back to Projects
                    </a>
                </div>

            </main>

            <footer className="project-detail-bottom">
                <span>VARUNI KULKARNI</span>
                <span>© 2026 · ALL RIGHTS RESERVED</span>
            </footer>
        </div>
    );
}

// ==========================================
// EDUCATION CARD CLASS COMPONENT
// ==========================================

class EducationCard extends React.Component {
    render() {
        return (
            <div className="timeline-item">
                <div className="timeline-marker"></div>

                <div className="timeline-content">
                    <span>{this.props.year}</span>
                    <h3>{this.props.degree}</h3>
                    <h4>{this.props.institution}</h4>
                    <p>{this.props.result}</p>
                </div>
            </div>
        );
    }
}

// ==========================================
// EDUCATION SECTION
// ==========================================

function Education() {
    return (
        <section className="section education-section" id="education">
            <SectionTitle
                number="04"
                label="ACADEMIC JOURNEY"
                title="Education."
                description="The academic foundation behind my technical journey."
            />

            <div className="education-timeline">
                <EducationCard
                    year="2023 — 2027 · EXPECTED"
                    degree="Bachelor of Engineering"
                    institution="Keshav Memorial Engineering College"
                    result="Computer Science and Engineering · CGPA 9.01"
                />

                <EducationCard
                    year="INTERMEDIATE"
                    degree="MPC"
                    institution="Keshav Smarak Junior College"
                    result="Percentage: 96%"
                />

                <EducationCard
                    year="SCHOOL EDUCATION"
                    degree="Secondary School Education"
                    institution="St. Joseph's High School"
                    result="GPA: 10.0"
                />
            </div>
        </section>
    );
}

// ==========================================
// CONTACT SECTION
// ===

function Contact() {
    function handleSubmit(event) {
        event.preventDefault();

        const form = event.currentTarget;

        const name = form.elements.name.value;
        const email = form.elements.email.value;
        const message = form.elements.message.value;

        const subject = encodeURIComponent(
            "Portfolio Message from " + name
        );

        const body = encodeURIComponent(
            "Name: " + name +
            "\nEmail: " + email +
            "\n\nMessage:\n" + message
        );

        window.location.href =
            "mailto:kulkarnivara23@gmail.com?subject=" +
            subject +
            "&body=" +
            body;
    }

    return (
        <footer className="contact-section" id="contact">
            <div className="contact-layout">

                <div className="contact-info">
                    <p className="eyebrow">05 / GET IN TOUCH</p>

                    <h2>Let's Connect</h2>

                    <p className="contact-description">
                        I'm always open to discussing new projects,
                        creative ideas, and opportunities to be part
                        of your vision.
                    </p>

                    <div className="contact-details">

                        <a href="mailto:kulkarnivara23@gmail.com">
                            <span className="contact-icon">✉</span>
                            <span>
                                <small>EMAIL</small>
                                kulkarnivara23@gmail.com
                            </span>
                        </a>

                        <a href="tel:+919059620983">
                            <span className="contact-icon">☎</span>
                            <span>
                                <small>PHONE</small>
                                +91 9059620983
                            </span>
                        </a>

                        <div className="contact-location">
                            <span className="contact-icon">⌖</span>
                            <span>
                                <small>LOCATION</small>
                                Hyderabad, India
                            </span>
                        </div>

                    </div>
                </div>

                <div className="contact-form-wrapper">
                    <h3>Send Me a Message</h3>

                    <form
                        className="contact-form"
                        onSubmit={handleSubmit}
                    >
                        <label htmlFor="contact-name">
                            Your Name
                        </label>

                        <input
                            type="text"
                            id="contact-name"
                            name="name"
                            placeholder="Enter your name"
                            required
                        />

                        <label htmlFor="contact-email">
                            Your Email
                        </label>

                        <input
                            type="email"
                            id="contact-email"
                            name="email"
                            placeholder="Enter your email"
                            required
                        />

                        <label htmlFor="contact-message">
                            Message
                        </label>

                        <textarea
                            id="contact-message"
                            name="message"
                            rows="5"
                            placeholder="Write your message..."
                            required
                        />

                        <button type="submit">
                            Send Message ↗
                        </button>
                    </form>
                </div>

            </div>

            <div className="contact-bottom">
                <span>VARUNI KULKARNI</span>

                <div className="contact-socials">
                    <a
                        href="https://github.com/Varuni691"
                        target="_blank"
                        rel="noreferrer"
                    >
                        GitHub
                    </a>

                    <a
                        href="https://www.linkedin.com/in/varunikulkarni/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        LinkedIn
                    </a>

                    <a
                        href="https://leetcode.com/u/Varunik23/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        LeetCode
                    </a>
                </div>

                <span>© 2026 · ALL RIGHTS RESERVED</span>
            </div>
        </footer>
    );
}


// ==========================================
// MAIN APP COMPONENT
// ==========================================

class App extends React.Component {
    constructor(props) {
        super(props);

        this.state = {
            currentProject: this.getProjectFromHash()
        };

        this.handleHashChange =
            this.handleHashChange.bind(this);
    }

    getProjectFromHash() {
        const hash = window.location.hash;

        if (!hash.startsWith("#project-")) {
            return null;
        }

        const projectId = hash.replace("#project-", "");

        return (
            projectData.find(
                (project) => project.id === projectId
            ) || null
        );
    }

    componentDidMount() {
        window.addEventListener(
            "hashchange",
            this.handleHashChange
        );
    }

    componentWillUnmount() {
        window.removeEventListener(
            "hashchange",
            this.handleHashChange
        );
    }

    handleHashChange() {
        const currentProject = this.getProjectFromHash();

        this.setState(
            { currentProject },
            () => {
                if (currentProject) {
                    window.scrollTo(0, 0);
                } else if (window.location.hash === "#projects") {
                    document
                        .getElementById("projects")
                        ?.scrollIntoView({ behavior: "smooth" });
                } else {
                    window.scrollTo(0, 0);
                }
            }
        );
    }

     
render() {
    if (this.state.currentProject) {
        return (
            <ProjectDetails
                project={this.state.currentProject}
            />
        );
    }

    return (
        <div className="app">
            <Navbar />

            <main>
                <Home />
                <About />
                <Skills />
                <Projects />
                <Education />
            </main>

            <Contact />
        </div>
    );
}

}

export default App;
