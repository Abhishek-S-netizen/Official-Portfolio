import './Footer.css';

const Footer = () => {
    const socialLinks = {
        linkedin: "https://www.linkedin.com/in/abhishek-subramanian-64811b31a/",
        github: "https://github.com/Abhishek-S-netizen",
        email: "mailto:abhisheksubramanian06@gmail.com" // Update this later
    };

    return (
        <footer className="footer">
            <div className="container footer-container">
                <div className="footer-top">
                    <div className="footer-brand">
                        <div className="logo footer-logo">A.S.</div>
                        <p>Developed by Abhishek Subramanian</p>
                        <p className="footer-credit">Design language inspired by MKBHD</p>
                    </div>

                    <div className="footer-links">
                        <div className="footer-group">
                            <h4>Social</h4>
                            <div className="footer-social">
                                <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                                <a href={socialLinks.github} target="_blank" rel="noopener noreferrer">GitHub</a>
                                <a href={socialLinks.email}>Email Me</a>
                            </div>
                        </div>

                        <div className="footer-group">
                            <h4>Built With</h4>
                            <p>React | Vite | CSS3</p>
                            <p>Genos & Jura Fonts</p>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} All Rights Reserved.</p>
                    <p className="matte-text">Matte Black Everything.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
