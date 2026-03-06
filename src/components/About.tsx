import { Code, Coffee, Users, Trophy } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const About = () => {
  const highlights = [
    {
      icon: Code,
      title: '2.5+ Years Experience',
      description: 'Professional Java Full Stack Development'
    },
    {
      icon: Coffee,
      title: '50+ Projects',
      description: 'Delivered across various domains'
    },
    {
      icon: Users,
      title: 'Team Player',
      description: 'Collaborative & Agile mindset'
    },
    {
      icon: Trophy,
      title: 'Problem Solver',
      description: 'Efficient & scalable solutions'
    }
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            About Me
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get to know more about my journey, skills, and passion for technology
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 fade-in-up">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-foreground">
                Hi, I'm Aditya - Java Software Developer
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                I'm a passionate software engineer with over 3+ years of experience in building 
                robust, scalable web applications. My expertise spans across the full technology 
                stack, from designing efficient backend systems with Java and Spring Boot to 
                creating intuitive user interfaces with Angular and React.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                What drives me is the challenge of solving complex problems and turning ideas 
                into reality through clean, efficient code. I have a strong foundation in 
                microservices architecture, cloud technologies, and modern development practices 
                that enable me to build applications that scale.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                When I'm not coding, you'll find me exploring new technologies, contributing to 
                open-source projects, or sharing knowledge with the developer community. I believe 
                in continuous learning and staying updated with the latest industry trends.
              </p>
            </div>

            {/* Key Skills Summary */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="space-y-2">
                <h4 className="font-semibold text-primary">Backend</h4>
                <p className="text-sm text-muted-foreground">Java,Spring, Spring Boot, Microservices, REST APIs , Hibernate, JPA,Python</p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-primary">Frontend</h4>
                <p className="text-sm text-muted-foreground">Angular, React, TypeScript, Tailwind CSS, Javascript,NextJS, Leaflets, MicroFrontend</p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-primary">Database</h4>
                <p className="text-sm text-muted-foreground">MySQL, Oracle(SQL), MongoDB , PostgreSQL</p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-primary">Cloud & Tools</h4>
                <p className="text-sm text-muted-foreground">AWS, Docker, Git, Jenkins, CI/CD,Vercel</p>
              </div>
            </div>
          </div>

          {/* Right Content - Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 fade-in-delay-2">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <Card 
                  key={index} 
                  className="luxury-glass premium-card-hover group cursor-default"
                >
                  <CardContent className="p-6 text-center">
                    <div className="mb-4 flex justify-center">
                      <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Icon className="h-8 w-8 text-primary-foreground" />
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Fun Fact */}
        <div className="mt-16 text-center fade-in-delay-3">
          <div className="luxury-glass rounded-3xl p-10 max-w-5xl mx-auto electric-border">
            <h3 className="text-3xl font-bold gradient-text mb-6">Developer Journey</h3>
            <p className="text-xl text-muted-foreground leading-relaxed">
              I've architected over <span className="text-primary font-bold text-2xl">150,000 lines of code</span>, 
              powered by approximately <span className="text-accent font-bold text-2xl">3,000 cups of coffee</span> ☕ 
              and fueled by <span className="text-accent-gold font-bold text-2xl">endless curiosity</span> ✨ 
              <br />
              <br />
              Currently crafting digital experiences that transform ideas into reality and impact millions of users worldwide! 🚀
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;