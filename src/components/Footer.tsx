import { Github, Linkedin, Mail, Heart, ArrowUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinks = [
    {
      name: 'GitHub',
      icon: Github,
      href: 'https://github.com/Adityanarayansatapathy',
      color: 'hover:text-gray-400'
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      href: 'https://www.linkedin.com/in/aditya-s-6078a6224',
      color: 'hover:text-blue-400'
    },
   {
  name: 'Email',
  icon: Mail,
  href: 'https://mail.google.com/mail/?view=cm&fs=1&to=adityasachikanta12@gmail.com',
  color: 'hover:text-red-500'
}
  ];

  const quickLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <footer className="relative bg-surface border-t border-border/50">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-hero opacity-20"></div>
      
      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="container mx-auto px-4 py-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <div className="mb-6">
                <h3 className="text-3xl font-bold gradient-text mb-4">Aditya</h3>
                <p className="text-muted-foreground text-lg max-w-md">
                  Java Full Stack Developer passionate about building scalable web applications 
                  and solving complex problems with clean, efficient code.
                </p>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Ready to collaborate?</h4>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button 
                      onClick={() => window.open('mailto:aditya.developer@email.com?subject=Let\'s Work Together', '_blank')}
                      className="btn-hero group"
                    >
                      <Mail className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform" />
                      Get In Touch
                    </Button>
                    <Button 
                      onClick={() => {
                        const link = document.createElement('a');
                        link.href = 'https://drive.google.com/file/d/1yolxRQr1r_JQ-KaL6tGLGtD35eVDr25X/view?usp=drive_link';
                        link.download = 'Aditya_Resume.pdf';
                        link.click();
                      }}
                      variant="outline"
                      className="btn-ghost group"
                    >
                      Download Resume
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
              <nav className="space-y-2">
                {quickLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="block text-muted-foreground hover:text-primary transition-colors animate-underline"
                    onClick={(e) => {
                      e.preventDefault();
                      const element = document.querySelector(link.href);
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                  >
                    {link.name}
                  </a>
                ))}
              </nav>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Connect</h4>
              <div className="space-y-4">
                <div>
                  <p className="text-muted-foreground">
                    <span className="font-medium">Email:</span><br />
                    adityasachikanta12@gmail.com
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">
                    <span className="font-medium">Location:</span><br />
                    Odisha, India
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">
                    <span className="font-medium">Status:</span><br />
                    <span className="text-success">Available for opportunities</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="mt-12 pt-8 border-t border-border/50">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="flex space-x-6">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`p-2 text-muted-foreground ${social.color} hover:scale-110 transition-all duration-300`}
                      aria-label={social.name}
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  );
                })}
              </div>

              {/* Back to Top */}
              <Button
                onClick={scrollToTop}
                variant="outline"
                size="sm"
                className="btn-ghost group self-start md:self-center"
              >
                <ArrowUp className="mr-2 h-4 w-4 group-hover:-translate-y-1 transition-transform" />
                Back to Top
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border/50 bg-surface/50">
          <div className="container mx-auto px-4 py-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start space-x-2 text-muted-foreground">
                <span>&copy; {currentYear} Aditya. Made with</span>
                <Heart className="h-4 w-4 text-red-500 animate-pulse" />
                <span>and ☕ in India</span>
              </div>
              
              <div className="text-muted-foreground text-sm">
                <span>Built with React, TypeScript & Tailwind CSS</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;