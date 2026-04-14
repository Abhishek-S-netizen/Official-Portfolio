import Hero from '../sections/Hero/Hero';
import About from '../sections/About/About';
import Technologies from '../sections/Technologies/Technologies';
import Projects from '../sections/Projects/Projects';
import Certifications from '../sections/Certifications/Certifications';
import Footer from '../components/Footer/Footer';

const Home = () => {
    return (
        <>
            <Hero />
            <About />
            <Technologies />
            <Projects />
            <Certifications />
            <Footer />
        </>
    );
};

export default Home;