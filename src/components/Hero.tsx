import { useState, useEffect } from 'react';
import { Code, Download, Mail, Github, Linkedin, Twitter, Instagram, Palette, Rocket, Sparkles, Phone, MessageCircle, Send, Code2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import professionalAvatar from '@/assets/professional-avatar.png';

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
    const link = document.createElement('a');
    link.href = '/resume.pdf';
    link.download = 'Aditya_Resume.pdf';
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
      {/* Modern Background Effects */}
      <div className="absolute inset-0 aurora-bg opacity-15"></div>
      <div className="absolute top-10 left-20 w-[500px] h-[500px] bg-gradient-to-br from-primary/30 via-accent/20 to-secondary/30 rounded-full mix-blend-screen filter blur-3xl opacity-25 animate-float"></div>
      <div className="absolute bottom-10 right-20 w-[700px] h-[700px] bg-gradient-conic rounded-full mix-blend-screen filter blur-3xl opacity-15 animate-spin-slow"></div>
      <div className="absolute top-1/3 left-1/3 w-[400px] h-[400px] bg-gradient-to-br from-accent/25 to-primary/20 rounded-full mix-blend-overlay filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '6s' }}></div>
      
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-8 fade-in-up">
            <div className="space-y-4">
              <p className="text-lg text-primary font-semibold fade-in-delay-1 flex items-center gap-2">
                <Sparkles className="w-5 h-5 animate-pulse" />
                Hello, I'm
              </p>
              <h1 className="text-5xl md:text-7xl font-bold text-foreground fade-in-delay-2">
                <span className="gradient-text bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">Aditya</span>
              </h1>
              <div className="text-2xl md:text-3xl font-semibold text-muted-foreground min-h-[2.5rem] fade-in-delay-3">
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">{displayText}</span>
                <span className="typing ml-1 bg-primary"></span>
              </div>
            </div>

            <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed fade-in-delay-3">
              Passionate Java Full Stack Developer with 2+ years of experience building 
              scalable web applications. Specialized in Spring Boot, Angular, React, 
              Microservices, and Cloud technologies. I love solving complex problems 
              and creating efficient, user-friendly solutions.
            </p>

            {/* Modern Tech Stack Display */}
            <div className="flex flex-wrap gap-3 fade-in-delay-3">
              {['Java', 'Spring Boot', 'Angular', 'React', 'MySQL', 'Microservices', 'Cloud'].map((tech, index) => (
                <span 
                  key={tech} 
                  className="px-4 py-2 bg-gradient-to-r from-primary/10 to-accent/10 backdrop-blur-sm rounded-full text-sm font-medium text-primary border border-primary/20 hover:border-primary/40 hover:scale-105 transition-all duration-300 shadow-lg"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Enhanced CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4 fade-in-delay-3">
              <Button 
                onClick={handleDownloadResume}
                className="px-8 py-4 text-lg font-semibold bg-gradient-to-r from-primary to-accent hover:from-primary-glow hover:to-accent text-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 group relative overflow-hidden"
              >
                <Download className="mr-2 h-5 w-5 group-hover:animate-bounce" />
                Download Resume
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </Button>
              <Button 
                onClick={scrollToContact}
                variant="outline"
                className="px-8 py-4 text-lg font-semibold border-2 border-primary/30 hover:border-primary bg-transparent hover:bg-primary/10 text-primary rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group backdrop-blur-sm"
              >
                <Mail className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                Let's Connect
              </Button>
            </div>

            {/* Modern Social Links Grid */}
            <div className="grid grid-cols-4 gap-3 pt-4 fade-in-delay-3">
              <a 
                href="https://github.com/aditya" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-4 bg-gradient-to-br from-background/80 to-background/60 backdrop-blur-xl rounded-2xl text-muted-foreground hover:text-primary hover:scale-110 transition-all duration-300 group border border-primary/10 hover:border-primary/30 shadow-lg"
                title="GitHub"
              >
                <Github className="h-6 w-6 group-hover:rotate-12 transition-transform mx-auto" />
              </a>
              <a 
                href="https://linkedin.com/in/aditya-developer" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-4 bg-gradient-to-br from-background/80 to-background/60 backdrop-blur-xl rounded-2xl text-muted-foreground hover:text-blue-400 hover:scale-110 transition-all duration-300 group border border-primary/10 hover:border-blue-400/30 shadow-lg"
                title="LinkedIn"
              >
                <Linkedin className="h-6 w-6 group-hover:scale-110 transition-transform mx-auto" />
              </a>
              <a 
                href="mailto:aditya.developer@email.com"
                className="p-4 bg-gradient-to-br from-background/80 to-background/60 backdrop-blur-xl rounded-2xl text-muted-foreground hover:text-red-400 hover:scale-110 transition-all duration-300 group border border-primary/10 hover:border-red-400/30 shadow-lg"
                title="Email"
              >
                <Mail className="h-6 w-6 group-hover:scale-110 transition-transform mx-auto" />
              </a>
              <a 
                href="tel:+919876543210"
                className="p-4 bg-gradient-to-br from-background/80 to-background/60 backdrop-blur-xl rounded-2xl text-muted-foreground hover:text-green-400 hover:scale-110 transition-all duration-300 group border border-primary/10 hover:border-green-400/30 shadow-lg"
                title="Phone"
              >
                <Phone className="h-6 w-6 group-hover:rotate-12 transition-transform mx-auto" />
              </a>
            </div>
          </div>

          {/* Right Column - Professional Avatar with Modern Features */}
          <div className="flex justify-center lg:justify-end relative">
            <div className="relative group">
              {/* Modern Geometric Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-accent/20 to-secondary/30 rounded-3xl rotate-6 blur-2xl opacity-40 group-hover:opacity-60 transition-all duration-700 animate-pulse-glow"></div>
              <div className="absolute inset-0 bg-gradient-to-tl from-secondary/20 via-primary/10 to-accent/25 rounded-3xl -rotate-12 blur-xl opacity-30 group-hover:opacity-50 transition-all duration-500"></div>
              
              {/* Holographic Border Effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-primary via-accent to-secondary rounded-3xl opacity-75 blur-sm group-hover:blur-none transition-all duration-300"></div>
              <div className="absolute -inset-2 bg-gradient-conic rounded-3xl opacity-20 animate-spin-slow"></div>
              
              {/* Professional Avatar Container */}
              <div className="relative z-10 w-80 h-80 lg:w-96 lg:h-96 rounded-3xl overflow-hidden bg-gradient-to-br from-background/80 to-background/60 backdrop-blur-xl border border-primary/20 group-hover:border-primary/40 transition-all duration-500 shadow-2xl">
                {/* Inner Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent"></div>
                
                {/* Professional Photo */}
                <img 
                  src={professionalAvatar} 
                  alt="Professional Portfolio Avatar" 
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-all duration-700 filter group-hover:brightness-110"
                />
                
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              
              {/* Modern Floating Elements */}
              <div className="absolute -top-6 -right-6 w-16 h-16 bg-gradient-to-br from-primary to-primary-glow rounded-2xl flex items-center justify-center animate-float shadow-lg shadow-primary/25 group-hover:shadow-primary/50 transition-all duration-300">
                <Code className="w-8 h-8 text-white" />
              </div>
              
              <div className="absolute -bottom-6 -left-6 w-14 h-14 bg-gradient-to-br from-secondary to-accent rounded-xl flex items-center justify-center animate-float shadow-lg shadow-secondary/25 group-hover:shadow-secondary/50 transition-all duration-300" style={{animationDelay: '1s'}}>
                <Palette className="w-7 h-7 text-white" />
              </div>
              
              <div className="absolute top-1/2 -left-10 w-12 h-12 bg-gradient-to-br from-accent to-secondary rounded-lg flex items-center justify-center animate-float shadow-lg shadow-accent/25 group-hover:shadow-accent/50 transition-all duration-300" style={{animationDelay: '2s'}}>
                <Rocket className="w-6 h-6 text-white" />
              </div>
              
              <div className="absolute top-8 -right-12 w-10 h-10 bg-gradient-to-br from-primary-glow to-primary rounded-full flex items-center justify-center animate-float shadow-lg shadow-primary/25 group-hover:shadow-primary/50 transition-all duration-300" style={{animationDelay: '0.5s'}}>
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              
              {/* Professional Badge */}
              <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-primary to-secondary px-6 py-2 rounded-full text-white text-sm font-semibold shadow-lg animate-pulse-glow">
                Full Stack Developer
              </div>
            </div>
          </div>
        </div>

        {/* Modern Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 fade-in-delay-3">
          <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex justify-center bg-gradient-to-b from-transparent to-primary/10 backdrop-blur-sm">
            <div className="w-1 h-3 bg-gradient-to-b from-primary to-accent rounded-full mt-2 animate-bounce"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;