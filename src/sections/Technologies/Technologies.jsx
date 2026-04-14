import './Technologies.css';

const frontendTech = [
    { name: "HTML5", icon: "devicon-html5-plain colored" },
    { name: "CSS3", icon: "devicon-css3-plain colored" },
    { name: "JavaScript", icon: "devicon-javascript-plain colored" },
    { name: "Bootstrap", icon: "devicon-bootstrap-plain colored" }
];

const backendTech = [
    { name: "Laravel", icon: "devicon-laravel-original colored" },
    { name: "PHP", icon: "devicon-php-plain colored" },
    { name: "Python", icon: "devicon-python-plain colored" },
    { name: "Java", icon: "devicon-java-plain colored" },
    { name: "C", icon: "devicon-c-plain colored" },
    { name: "PostgreSQL", icon: "devicon-postgresql-plain colored" }
];

const Technologies = () => {
    const TechGroup = ({ title, technologies }) => (
        <div className="tech-group">
            <h3 className="tech-category-title">{title}</h3>
            <div className="tech-grid">
                {technologies.map((tech, index) => (
                    <div className="tech-card" key={index}>
                        <i className={`${tech.icon} tech-icon`}></i>
                        <h3>{tech.name}</h3>
                    </div>
                ))}
            </div>
        </div>
    );

    return (
        <section id="technologies" className="technologies">
            <div className="container">
                <h2 className="section-title">Technologies</h2>

                <TechGroup title="Frontend" technologies={frontendTech} />
                <TechGroup title="Backend & Languages" technologies={backendTech} />
            </div>
        </section>
    );
};

export default Technologies;
