import { useState, useEffect } from 'react';
import { Download, Mail, Github, Linkedin, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroAvatar from '@/assets/hero-avatar.jpg';

const Hero = () => {
  const [displayText, setDisplayText] = useState('');
  const [currentSkillIndex, setCurrentSkillIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const skills = [
    'Java Full Stack Developer',
    'Spring Boot Expert',
    'Angular Developer',
    'React Developer',
    'Microservices Architect',
    'Cloud Engineer'
  ];

  useEffect(() => {
    const currentSkill = skills[currentSkillIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentSkill.length) {
          setDisplayText(currentSkill.slice(0, displayText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1));
        } else {
          setIsDeleting(false);
          setCurrentSkillIndex((prev) => (prev + 1) % skills.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [displayText, currentSkillIndex, isDeleting, skills]);

  const handleDownloadResume = () => {
    // In a real app, this would download the actual resume
    const link = document.createElement('a');
    link.href = '/resume.pdf'; // You would put the actual resume file here
    link.download = 'Aditya_Resume.pdf';
    link.click();
  };

  const handleHireMe = () => {
    window.location.href = 'mailto:aditya@email.com?subject=Hiring Inquiry';
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-hero opacity-30"></div>
      <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-primary rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-primary rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
      
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-8 fade-in-up">
            <div className="space-y-4">
              <p className="text-lg text-primary font-semibold fade-in-delay-1">
                👋 Hello, I'm
              </p>
              <h1 className="text-5xl md:text-7xl font-bold text-foreground fade-in-delay-2">
                <span className="gradient-text">Aditya</span>
              </h1>
              <div className="text-2xl md:text-3xl font-semibold text-muted-foreground min-h-[2.5rem] fade-in-delay-3">
                <span>{displayText}</span>
                <span className="typing ml-1"></span>
              </div>
            </div>

            <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed fade-in-delay-3">
              Passionate Java Full Stack Developer with 2+ years of experience building 
              scalable web applications. Specialized in Spring Boot, Angular, React, 
              Microservices, and Cloud technologies. I love solving complex problems 
              and creating efficient, user-friendly solutions.
            </p>

            {/* Tech Stack Tags */}
            <div className="flex flex-wrap gap-3 fade-in-delay-3">
              {['Java', 'Spring Boot', 'Angular', 'React', 'MySQL', 'Microservices', 'Cloud'].map((tech) => (
                <span 
                  key={tech} 
                  className="px-3 py-1 glass rounded-full text-sm font-medium text-primary border border-primary/20 hover:border-primary/40 transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4 fade-in-delay-3">
              <Button 
                onClick={handleDownloadResume}
                className="btn-hero px-8 py-3 text-lg font-semibold group"
              >
                <Download className="mr-2 h-5 w-5 group-hover:animate-bounce" />
                Download Resume
              </Button>
              <Button 
                onClick={handleHireMe}
                variant="outline"
                className="btn-ghost px-8 py-3 text-lg font-semibold group"
              >
                <Mail className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                Hire Me
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex space-x-6 pt-4 fade-in-delay-3">
              <a 
                href="https://github.com/aditya" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors hover:scale-110 transform"
              >
                <Github className="h-6 w-6" />
              </a>
              <a 
                href="https://linkedin.com/in/aditya" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors hover:scale-110 transform"
              >
                <Linkedin className="h-6 w-6" />
              </a>
              <a 
                href="mailto:aditya@email.com"
                className="text-muted-foreground hover:text-primary transition-colors hover:scale-110 transform"
              >
                <Mail className="h-6 w-6" />
              </a>
              <a 
                href="https://leetcode.com/aditya" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors hover:scale-110 transform"
              >
                <ExternalLink className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* Avatar/Image */}
          <div className="flex justify-center lg:justify-end fade-in-delay-2">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-primary rounded-full blur-2xl opacity-30 scale-110 animate-pulse-glow"></div>
              <div className="relative w-80 h-80 md:w-96 md:h-96 rounded-full overflow-hidden glass border-4 border-primary/20 hover:border-primary/40 transition-all duration-500 hover:scale-105">
                <img 
                  src={heroAvatar} 
                  alt="Aditya - Java Full Stack Developer"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-primary rounded-lg glass flex items-center justify-center animate-float">
                <span className="text-2xl">☕</span>
              </div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-primary rounded-lg glass flex items-center justify-center animate-float" style={{ animationDelay: '1s' }}>
                <span className="text-2xl">🚀</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 fade-in-delay-3">
          <div className="w-6 h-10 border-2 border-muted-foreground rounded-full flex justify-center">
            <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-bounce"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;