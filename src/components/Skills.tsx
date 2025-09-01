import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Code, 
  Database, 
  Globe, 
  Settings, 
  Cloud, 
  GitBranch,
  Server,
  Smartphone,
  Boxes,
  Workflow
} from 'lucide-react';

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const skillCategories = [
    { id: 'all', name: 'All Skills', icon: Code },
    { id: 'backend', name: 'Backend', icon: Server },
    { id: 'frontend', name: 'Frontend', icon: Globe },
    { id: 'database', name: 'Database', icon: Database },
    { id: 'cloud', name: 'Cloud & DevOps', icon: Cloud },
    { id: 'tools', name: 'Tools', icon: Settings }
  ];

  const skills = [
    // Backend
    { name: 'Java', level: 95, category: 'backend', icon: '☕', color: 'bg-orange-500' },
    { name: 'Spring Boot', level: 90, category: 'backend', icon: '🍃', color: 'bg-green-500' },
    { name: 'Microservices', level: 85, category: 'backend', icon: '🔧', color: 'bg-blue-500' },
    { name: 'REST APIs', level: 90, category: 'backend', icon: '🌐', color: 'bg-purple-500' },
    { name: 'Spring Security', level: 80, category: 'backend', icon: '🔒', color: 'bg-red-500' },
    { name: 'Hibernate/JPA', level: 85, category: 'backend', icon: '🗄️', color: 'bg-yellow-500' },

    // Frontend
    { name: 'Angular', level: 88, category: 'frontend', icon: '🅰️', color: 'bg-red-600' },
    { name: 'React', level: 85, category: 'frontend', icon: '⚛️', color: 'bg-blue-400' },
    { name: 'TypeScript', level: 90, category: 'frontend', icon: '📘', color: 'bg-blue-600' },
    { name: 'HTML/CSS', level: 92, category: 'frontend', icon: '🎨', color: 'bg-orange-400' },
    { name: 'Tailwind CSS', level: 85, category: 'frontend', icon: '💨', color: 'bg-cyan-500' },
    { name: 'Bootstrap', level: 80, category: 'frontend', icon: '🅱️', color: 'bg-purple-600' },

    // Database
    { name: 'MySQL', level: 90, category: 'database', icon: '🐬', color: 'bg-blue-700' },
    { name: 'Oracle', level: 75, category: 'database', icon: '🔺', color: 'bg-red-700' },
    { name: 'MongoDB', level: 70, category: 'database', icon: '🍃', color: 'bg-green-600' },
    { name: 'Redis', level: 65, category: 'database', icon: '⚡', color: 'bg-red-600' },

    // Cloud & DevOps
    { name: 'AWS', level: 75, category: 'cloud', icon: '☁️', color: 'bg-orange-600' },
    { name: 'Docker', level: 80, category: 'cloud', icon: '🐳', color: 'bg-blue-500' },
    { name: 'Jenkins', level: 70, category: 'cloud', icon: '⚙️', color: 'bg-gray-600' },
    { name: 'Kubernetes', level: 65, category: 'cloud', icon: '☸️', color: 'bg-blue-600' },

    // Tools
    { name: 'Git', level: 90, category: 'tools', icon: '📱', color: 'bg-orange-500' },
    { name: 'IntelliJ IDEA', level: 95, category: 'tools', icon: '💡', color: 'bg-black' },
    { name: 'VS Code', level: 90, category: 'tools', icon: '💻', color: 'bg-blue-500' },
    { name: 'Postman', level: 85, category: 'tools', icon: '📮', color: 'bg-orange-500' },
    { name: 'Jira', level: 75, category: 'tools', icon: '📋', color: 'bg-blue-600' },
    { name: 'Maven', level: 85, category: 'tools', icon: '📦', color: 'bg-red-500' }
  ];

  const filteredSkills = activeCategory === 'all' 
    ? skills 
    : skills.filter(skill => skill.category === activeCategory);

  const getSkillIcon = (category: string) => {
    const categoryIcons: { [key: string]: any } = {
      backend: Server,
      frontend: Globe,
      database: Database,
      cloud: Cloud,
      tools: Settings
    };
    return categoryIcons[category] || Code;
  };

  return (
    <section id="skills" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            Technical Skills
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Here's a comprehensive overview of my technical expertise and proficiency levels
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12 fade-in-delay-1">
          {skillCategories.map((category) => {
            const Icon = category.icon;
            return (
              <Button
                key={category.id}
                variant={activeCategory === category.id ? "default" : "outline"}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 ${
                  activeCategory === category.id 
                    ? 'btn-hero' 
                    : 'btn-ghost'
                } group`}
              >
                <Icon className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                {category.name}
              </Button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 fade-in-delay-2">
          {filteredSkills.map((skill, index) => (
            <Card 
              key={skill.name} 
              className="luxury-glass premium-card-hover group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="text-2xl">{skill.icon}</div>
                    <div>
                      <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                        {skill.name}
                      </h3>
                      <Badge variant="secondary" className="text-xs">
                        {skill.category}
                      </Badge>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-primary">
                    {skill.level}%
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                    <div 
                      className="h-full bg-gradient-primary rounded-full transition-all duration-1000 ease-out"
                      style={{ 
                        width: `${skill.level}%`,
                        animationDelay: `${index * 0.1}s`
                      }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Beginner</span>
                    <span>Expert</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Skill Summary Stats */}
        <div className="mt-16 fade-in-delay-3">
          <div className="luxury-glass rounded-3xl p-10 electric-border">
            <h3 className="text-3xl font-bold text-center gradient-text mb-10">
              Technical Arsenal
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">8+</div>
                <div className="text-muted-foreground">Backend Technologies</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">6+</div>
                <div className="text-muted-foreground">Frontend Frameworks</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">4+</div>
                <div className="text-muted-foreground">Database Systems</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">10+</div>
                <div className="text-muted-foreground">Development Tools</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;