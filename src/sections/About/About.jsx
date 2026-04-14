import './About.css';

const About = () => {
    return (
        <section id="about" className="about">
            <div className="container">
                <h2 className="section-title">About</h2>

                <p className="about-text">
                    I’m an aspiring developer building real-world applications.
                    I enjoy creating clean, functional web apps and have developed
                    multiple car-based platforms combining my passion for tech and automobiles.
                    <br></br><br></br>
                    I’ve always loved cars, with Porsche being my favorite brand. What I really like about Porsche is their focus on minimalism, both in their car design and even on their website. I’m also a big follower of MKBHD, and I really admire his clean, sharp, and minimal style. In fact, the overall theme and design of this portfolio are directly inspired by that aesthetic. I try to bring that same mindset into my work as well — keeping things minimal, functional, and well thought out.

                </p>

                <div className="education-cards">
                    <div className="card">
                        <h3>Bachelor's Degree (Hons.)</h3>
                        <p>Computer Science (Data Analytics)</p>
                        <span>Rajagiri College of Social Sciences</span>
                    </div>

                    <div className="card">
                        <h3>12th Grade</h3>
                        <p>Higher Secondary Education</p>
                        <span>Naipunya Public School Kochi</span>
                    </div>

                    <div className="card">
                        <h3>10th Grade</h3>
                        <p>Secondary Education</p>
                        <span>Naipunya Public School Kochi</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;