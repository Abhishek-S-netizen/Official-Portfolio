import './Certifications.css';

const certifications = [
    {
        name: "Introduction to HTML, CSS, & JavaScript",
        provider: "IBM",
        link: "https://www.coursera.org/account/accomplishments/verify/B8JPGWB3S26A"
    },
    {
        name: "Python for Data Science, AI & development",
        provider: "IBM",
        link: "https://www.coursera.org/account/accomplishments/verify/ZXBERQTPK4FL"
    },
    {
        name: "Python 101 for Data Science",
        provider: "Cognitive Class",
        link: "https://courses.cognitiveclass.ai/certificates/c9bb963a393e4955a0aa4b3b01d85c39"
    }
];

const Certifications = () => {
    return (
        <section id="certifications" className="certifications">
            <div className="container">
                <h2 className="section-title">Certifications</h2>

                <div className="cert-grid">
                    {certifications.map((cert, index) => (
                        <div className="cert-card" key={index}>
                            <div className="cert-content">
                                <h3>{cert.name}</h3>
                                <p>{cert.provider}</p>
                                <a href={cert.link} target="_blank" rel="noopener noreferrer" className="cert-link">Show Credential</a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Certifications;
