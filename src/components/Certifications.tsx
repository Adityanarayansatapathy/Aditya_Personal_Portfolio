import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Award, Calendar, ExternalLink, CheckCircle } from 'lucide-react';

const Certifications = () => {
  const certifications = [
    {
      title: 'Oracle Certified Professional Java SE 11 Developer',
      issuer: 'Oracle',
      date: '2023',
      status: 'Certified',
      credentialId: 'OCP-12345',
      badge: '🏆',
      skills: ['Java SE 11', 'OOP', 'Lambda Expressions', 'Streams API'],
      verifyUrl: 'https://education.oracle.com/certification'
    },
    {
      title: 'AWS Certified Solutions Architect Associate',
      issuer: 'Amazon Web Services',
      date: '2023',
      status: 'Certified',
      credentialId: 'AWS-SAA-67890',
      badge: '☁️',
      skills: ['AWS Services', 'Cloud Architecture', 'Security', 'Cost Optimization'],
      verifyUrl: 'https://aws.amazon.com/certification'
    },
    {
      title: 'Spring Professional Certification',
      issuer: 'VMware',
      date: '2022',
      status: 'Certified',
      credentialId: 'SPR-54321',
      badge: '🍃',
      skills: ['Spring Framework', 'Spring Boot', 'IoC', 'AOP'],
      verifyUrl: 'https://www.vmware.com/education-services/certification'
    },
    {
      title: 'Angular Developer Certification',
      issuer: 'Google',
      date: '2023',
      status: 'In Progress',
      credentialId: 'ANG-98765',
      badge: '🅰️',
      skills: ['Angular', 'TypeScript', 'RxJS', 'NgRx'],
      verifyUrl: 'https://developers.google.com/certification'
    },
    {
      title: 'MongoDB Certified Developer',
      issuer: 'MongoDB Inc.',
      date: '2022',
      status: 'Certified',
      credentialId: 'MDB-11111',
      badge: '🍃',
      skills: ['NoSQL', 'MongoDB', 'Aggregation', 'Indexing'],
      verifyUrl: 'https://university.mongodb.com/certification'
    },
    {
      title: 'Docker Certified Associate',
      issuer: 'Docker Inc.',
      date: '2023',
      status: 'Certified',
      credentialId: 'DCA-22222',
      badge: '🐳',
      skills: ['Docker', 'Containerization', 'Docker Compose', 'Docker Swarm'],
      verifyUrl: 'https://training.docker.com/certification'
    }
  ];

  const achievements = [
    {
      title: 'LeetCode 500+ Problems Solved',
      description: 'Solved over 500 coding problems with 95% success rate',
      icon: '🧠',
      metric: '500+',
      category: 'Problem Solving'
    },
    {
      title: 'GitHub 100+ Contributions',
      description: 'Active open source contributor with consistent commits',
      icon: '🚀',
      metric: '100+',
      category: 'Open Source'
    },
    {
      title: 'Stack Overflow Top 5% Contributor',
      description: 'Helping developers with quality answers and solutions',
      icon: '💡',
      metric: 'Top 5%',
      category: 'Community'
    },
    {
      title: 'Hackathon Winner',
      description: 'Won first place in 3 major tech hackathons',
      icon: '🏆',
      metric: '3x Winner',
      category: 'Competition'
    }
  ];

  return (
    <section id="certifications" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            Certifications & Achievements
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Professional certifications and notable achievements in software development
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16 fade-in-delay-1">
          {certifications.map((cert, index) => (
            <Card 
              key={index} 
              className="luxury-glass premium-card-hover electric-border"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="text-4xl">{cert.badge}</div>
                  <Badge 
                    variant={cert.status === 'Certified' ? 'default' : 'secondary'}
                    className="text-xs"
                  >
                    {cert.status === 'Certified' ? (
                      <CheckCircle className="w-3 h-3 mr-1" />
                    ) : null}
                    {cert.status}
                  </Badge>
                </div>

                <h3 className="text-lg font-bold text-foreground mb-2 leading-tight">
                  {cert.title}
                </h3>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Award className="w-4 h-4 mr-2" />
                    {cert.issuer}
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4 mr-2" />
                    {cert.date}
                  </div>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex flex-wrap gap-1">
                    {cert.skills.map((skill, skillIndex) => (
                      <Badge 
                        key={skillIndex} 
                        variant="outline" 
                        className="text-xs"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-border/50">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">
                      ID: {cert.credentialId}
                    </span>
                    <a 
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center text-xs text-primary hover:text-primary-light transition-colors"
                    >
                      <ExternalLink className="w-3 h-3 mr-1" />
                      Verify
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Achievements Section */}
        <div className="fade-in-delay-2">
          <h3 className="text-3xl font-bold gradient-text text-center mb-8">
            Notable Achievements
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((achievement, index) => (
              <Card 
                key={index} 
                className="luxury-glass premium-card-hover text-center"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6">
                  <div className="text-4xl mb-4">{achievement.icon}</div>
                  <div className="text-2xl font-bold text-primary mb-2">
                    {achievement.metric}
                  </div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">
                    {achievement.title}
                  </h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    {achievement.description}
                  </p>
                  <Badge variant="outline" className="text-xs">
                    {achievement.category}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Continuous Learning */}
        <div className="mt-16 text-center fade-in-delay-3">
          <div className="luxury-glass rounded-3xl p-10 max-w-4xl mx-auto electric-border">
            <h3 className="text-3xl font-bold gradient-text mb-6">
              Continuous Learning Journey
            </h3>
            <p className="text-xl text-muted-foreground leading-relaxed mb-6">
              Committed to staying current with technology trends and continuously expanding my skill set through 
              <span className="text-primary font-semibold"> formal certifications</span>, 
              <span className="text-accent font-semibold"> hands-on projects</span>, and 
              <span className="text-accent-gold font-semibold"> community contributions</span>.
            </p>
            <div className="flex justify-center space-x-8 text-center">
              <div>
                <div className="text-3xl font-bold text-primary mb-1">6+</div>
                <div className="text-muted-foreground text-sm">Certifications</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-accent mb-1">4+</div>
                <div className="text-muted-foreground text-sm">Achievements</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-accent-gold mb-1">24/7</div>
                <div className="text-muted-foreground text-sm">Learning Mode</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;