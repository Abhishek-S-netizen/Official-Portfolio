import './Projects.css';
import autoVerseImg from '../../assets/AutoVerse.png';
import f1WebpageImg from '../../assets/F1_Webpage.png';
import housePriceImg from '../../assets/House_Price_Prediction.png';
import koenigseggImg from '../../assets/Koenigsegg_CC850.png';
import pixelForgeImg from '../../assets/PixelForge_Studios.png';

const projects = [
    {
        title: "AutoVerse",
        description: "Full-stack automotive marketplace and car review platform.",
        image: autoVerseImg,
        tags: ["Laravel", "PHP", "HTML5", "CSS3", "JS", "PostgreSQL"],
        siteUrl: "https://autoverse-main-gzfe0w.free.laravel.cloud/",
        repoUrl: "https://github.com/Abhishek-S-netizen/AutoVerse"
    },
    {
        title: "Koenigsegg CC850",
        description: "A high-performance visual showcase for the legendary automotive concept.",
        image: koenigseggImg,
        tags: ["HTML5", "CSS3", "JavaScript"],
        siteUrl: "https://abhishek-s-netizen.github.io/Koenigsegg-CC850/",
        repoUrl: "https://github.com/Abhishek-S-netizen/Koenigsegg-CC850"
    },
    {
        title: "F1 Webpage",
        description: "Data-driven web platform dedicated to Formula 1 racing statistics.",
        image: f1WebpageImg,
        tags: ["HTML5", "CSS3", "JavaScript"],
        siteUrl: "https://abhishek-s-netizen.github.io/Formula-1/",
        repoUrl: "https://github.com/Abhishek-S-netizen/Formula-1"
    },
    {
        title: "PixelForge Studios",
        description: "Modern landing page for a creative digital design studio.",
        image: pixelForgeImg,
        tags: ["HTML5", "CSS3", "JavaScript"],
        siteUrl: "https://abhishek-s-netizen.github.io/PixelForge-Studios/",
        repoUrl: "https://github.com/Abhishek-S-netizen/PixelForge-Studios"
    },
    {
        title: "House Price Prediction",
        description: "AI model designed to predict real estate values based on historical data.",
        image: housePriceImg,
        tags: ["Python"],
        siteUrl: "#",
        repoUrl: "https://github.com/Abhishek-S-netizen/California-House-Price-Prediction"
    }
];

const Projects = () => {
    return (
        <section id="projects" className="projects">
            <div className="container">
                <h2 className="section-title">Projects</h2>

                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <div className="project-card" key={index}>
                            <div className="project-image">
                                <img src={project.image} alt={project.title} />
                            </div>

                            <div className="project-content">
                                <h3>{project.title}</h3>
                                <p>{project.description}</p>
                                <div className="project-tags">
                                    {project.tags.map((tag, tIndex) => (
                                        <span key={tIndex} className="tag">[{tag}]</span>
                                    ))}
                                </div>

                                <div className="project-actions">
                                    <a href={project.siteUrl} target="_blank" rel="noopener noreferrer" className="btn-action">View Site</a>
                                    <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="btn-action">View Repo</a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;