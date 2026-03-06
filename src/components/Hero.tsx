import { useState, useEffect } from 'react';
import { useMemo } from 'react';
import { Download, Mail, Github, Linkedin, ExternalLink, Phone, MessageCircle, Twitter, Send, Code2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroAvatar from '@/assets/Aditya_Narayan_Satapathy.png';

const Hero = () => {
  const [displayText, setDisplayText] = useState('');
  const [currentSkillIndex, setCurrentSkillIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

 const skills = useMemo(() => [
  'Java Full Stack Developer',
], []);
useEffect(() => {
}, [skills]);

  //  'Spring Boot Expert',
  //   'Angular Frontend Developer',
  //   'React Developer',
  //   'Microservices Architect',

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
    link.href = 'https://drive.google.com/file/d/1yolxRQr1r_JQ-KaL6tGLGtD35eVDr25X/view?usp=drive_link'; // You would put the actual resume file here
    link.download = 'Aditya_Narayan_Satapathy_Resume.pdf';
    link.click();
  };

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden mesh-bg">
      {/* Premium Background Effects */}
      <div className="absolute inset-0 aurora-bg opacity-15"></div>
      <div className="absolute top-10 left-20 w-[500px] h-[500px] bg-gradient-luxury rounded-full mix-blend-screen filter blur-3xl opacity-25 animate-float"></div>
      <div className="absolute bottom-10 right-20 w-[700px] h-[700px] bg-gradient-primary rounded-full mix-blend-screen filter blur-3xl opacity-15 animate-float" style={{ animationDelay: '3s' }}></div>
      <div className="absolute top-1/3 left-1/3 w-[400px] h-[400px] bg-gradient-electric rounded-full mix-blend-overlay filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '6s' }}></div>
      <div className="absolute bottom-1/3 right-1/3 w-[600px] h-[600px] bg-gradient-mesh rounded-full mix-blend-soft-light filter blur-3xl opacity-10 animate-float" style={{ animationDelay: '9s' }}></div>
      
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-8 fade-in-up">
            <div className="space-y-4">
              <p className="text-lg text-primary font-semibold fade-in-delay-1">
                👋 Hello, I'm
              </p>
              <h1 className="text-5xl md:text-7xl font-bold text-foreground fade-in-delay-2">
                <span className="gradient-text">Mr.Aditya</span>
              </h1>
              <div className="text-2xl md:text-3xl font-semibold text-muted-foreground min-h-[2.5rem] fade-in-delay-3">
                <span>{displayText}</span>
                <span className="typing ml-1"></span>
              </div>
            </div>

            <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed fade-in-delay-3">
              💻 Passionate Java Full Stack Developer with 2+ years of experience in building scalable,
               high-performance web applications. Skilled in Java, Spring Boot, Microservices, Angular, React, 
               and Cloud technologies (AWS, Docker, Kubernetes). 
              ⚡ Strong expertise in REST APIs, MySQL/PostgreSql databases, DevOps (CI/CD, Git, Jenkins),
               and Agile/Scrum practices. I love solving complex problems and creating secure, 
               user-friendly enterprise solutions with a focus on performance and scalability. 🌟
            </p>
            {/* 🚀 */}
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
                className="btn-hero px-8 py-3 text-lg font-semibold group relative overflow-hidden"
              >
                <Download className="mr-2 h-5 w-5 group-hover:animate-bounce" />
                Download Resume
                <div className="absolute inset-0 bg-gradient-electric opacity-0 group-hover:opacity-20 transition-opacity"></div>
              </Button>
              <Button 
                onClick={scrollToContact}
                variant="outline"
                className="btn-ghost px-8 py-3 text-lg font-semibold group"
              >
                <Mail className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                Let's Connect
              </Button>
            </div>

            {/* Enhanced Social Links */}
            <div className="grid grid-cols-4 sm:flex sm:space-x-4 gap-3 pt-4 fade-in-delay-3">
              <a 
                href="https://github.com/Adityanarayansatapathy" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 glass rounded-full text-muted-foreground hover:text-primary hover:shadow-glow transition-all hover:scale-110 transform group"
                title="GitHub"
              >
                <Github className="h-5 w-5 group-hover:rotate-12 transition-transform" />
              </a>
              <a 
                href="https://www.linkedin.com/in/aditya-s-6078a6224" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 glass rounded-full text-muted-foreground hover:text-blue-400 hover:shadow-glow transition-all hover:scale-110 transform group"
                title="LinkedIn"
              >
                <Linkedin className="h-5 w-5 group-hover:scale-110 transition-transform" />
              </a>
              <a 
                href="mailto:adityasachikanta12@gmail.com"
                className="p-3 glass rounded-full text-muted-foreground hover:text-red-400 hover:shadow-glow transition-all hover:scale-110 transform group"
                title="Email"
              >
                <Mail className="h-5 w-5 group-hover:scale-110 transition-transform" />
              </a>
              <a 
                href="tel:+919556277718"
                className="p-3 glass rounded-full text-muted-foreground hover:text-green-400 hover:shadow-glow transition-all hover:scale-110 transform group"
                title="Phone"
              >
                <Phone className="h-5 w-5 group-hover:rotate-12 transition-transform" />
              </a>
              <a 
                href="https://wa.me/919876543210"
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 glass rounded-full text-muted-foreground hover:text-green-500 hover:shadow-glow transition-all hover:scale-110 transform group"
                title="WhatsApp"
              >
                <MessageCircle className="h-5 w-5 group-hover:scale-110 transition-transform" />
              </a>
              <a 
                href="https://twitter.com/aditya_dev"
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 glass rounded-full text-muted-foreground hover:text-sky-400 hover:shadow-glow transition-all hover:scale-110 transform group"
                title="Twitter"
              >
                <Twitter className="h-5 w-5 group-hover:rotate-12 transition-transform" />
              </a>
              <a 
                href="https://t.me/aditya_dev"
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 glass rounded-full text-muted-foreground hover:text-blue-500 hover:shadow-glow transition-all hover:scale-110 transform group"
                title="Telegram"
              >
                <Send className="h-5 w-5 group-hover:scale-110 transition-transform" />
              </a>
              <a 
                href="https://stackoverflow.com/users/aditya"
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 glass rounded-full text-muted-foreground hover:text-orange-400 hover:shadow-glow transition-all hover:scale-110 transform group"
                title="Stack Overflow"
              >
                <Code2 className="h-5 w-5 group-hover:rotate-12 transition-transform" />
              </a>
            </div>
          </div>

          {/* Enhanced Avatar/Image */}
            <div className="flex justify-center lg:justify-end fade-in-delay-2">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-luxury rounded-full blur-3xl opacity-50 scale-125 animate-pulse-glow"></div>
              <div className="absolute inset-0 bg-gradient-mesh rounded-full blur-2xl opacity-30 scale-110 animate-pulse" style={{ animationDelay: '2s' }}></div>
              <div className="absolute inset-0 bg-gradient-electric rounded-full blur-xl opacity-20 scale-105 animate-pulse" style={{ animationDelay: '4s' }}></div>
              <div className="relative w-80 h-80 md:w-96 md:h-96 lg:w-[32rem] lg:h-[32rem] rounded-full overflow-hidden electric-border hover:shadow-luxury transition-all duration-700 hover:scale-105 group">
                <img 
                  src={heroAvatar} 
                  alt="Aditya - Java Full Stack Developer"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-luxury opacity-0 group-hover:opacity-15 transition-opacity duration-500"></div>
                <div className="absolute inset-0 ring-4 ring-primary/20 ring-offset-4 ring-offset-background rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              {/* Premium Floating Elements */}
              {/* <div className="absolute -top-8 -right-8 w-24 h-24 luxury-glass rounded-3xl flex items-center justify-center animate-float shadow-glow-gold">
                <span className="text-4xl">☕</span>
              </div>
              <div className="absolute -bottom-8 -left-8 w-24 h-24 luxury-glass rounded-3xl flex items-center justify-center animate-float shadow-glow" style={{ animationDelay: '2s' }}>
                <span className="text-4xl">🚀</span>
              </div>
              <div className="absolute top-1/2 -right-10 w-20 h-20 luxury-glass rounded-2xl flex items-center justify-center animate-float shadow-glow-accent" style={{ animationDelay: '4s' }}>
                <span className="text-3xl">💻</span>
              </div>
              <div className="absolute top-1/2 -left-10 w-20 h-20 luxury-glass rounded-2xl flex items-center justify-center animate-float shadow-mesh" style={{ animationDelay: '6s' }}>
                <span className="text-3xl">⚡</span>
              </div>
              <div className="absolute top-1/4 -right-6 w-16 h-16 luxury-glass rounded-xl flex items-center justify-center animate-float shadow-glow" style={{ animationDelay: '8s' }}>
                <span className="text-2xl">🎯</span>
              </div>
              <div className="absolute bottom-1/4 -left-6 w-16 h-16 luxury-glass rounded-xl flex items-center justify-center animate-float shadow-glow-accent" style={{ animationDelay: '10s' }}>
                <span className="text-2xl">✨</span>
              </div> */}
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