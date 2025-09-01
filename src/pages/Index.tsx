import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import Education from '@/components/Education';
import Certifications from '@/components/Certifications';
import Testimonials from '@/components/Testimonials';
import GitHubStats from '@/components/GitHubStats';
import Resume from '@/components/Resume';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import SharePortfolio from '@/components/SharePortfolio';

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative">
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Certifications />
        <GitHubStats />
        <Testimonials />
        <Resume />
        <Contact />
      </main>
      <Footer />
      <SharePortfolio />
    </div>
  );
};

export default Index;
