import { GraduationCap, Award, BookOpen, Calendar, MapPin } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const Education = () => {
  const education = [
    {
      institution: 'University of Technology',
      degree: 'Bachelor of Technology in Computer Science',
      duration: '2018 - 2022',
      location: 'Mumbai, India',
      grade: 'CGPA: 8.7/10',
      type: 'Degree',
      description: 'Comprehensive computer science program covering software engineering, data structures, algorithms, database management, and web technologies.',
      subjects: [
        'Data Structures & Algorithms',
        'Object-Oriented Programming',
        'Database Management Systems',
        'Software Engineering',
        'Web Technologies',
        'Computer Networks'
      ],
      achievements: [
        'Dean\'s List for Academic Excellence',
        'Best Final Year Project Award',
        'Programming Competition Winner',
        'Technical Society Vice President'
      ]
    },
    {
      institution: 'TechStack Institute',
      degree: 'Java Full Stack Developer Certification',
      duration: 'Jan 2022 - Jun 2022',
      location: 'Online',
      grade: 'Score: 95%',
      type: 'Certification',
      description: 'Intensive 6-month full-stack development program focusing on Java ecosystem, Spring framework, frontend technologies, and industry best practices.',
      subjects: [
        'Core Java & Advanced Java',
        'Spring Boot & Spring Security',
        'Angular & React',
        'MySQL & MongoDB',
        'RESTful Web Services',
        'Microservices Architecture'
      ],
      achievements: [
        'Top 5% in the batch',
        '100% assignment completion',
        'Capstone project excellence award',
        'Industry mentor appreciation'
      ]
    }
  ];

  const certifications = [
    {
      name: 'AWS Certified Solutions Architect',
      issuer: 'Amazon Web Services',
      date: 'Dec 2023',
      credential: 'AWS-SAA-C03',
      status: 'Active',
      icon: '☁️'
    },
    {
      name: 'Oracle Certified Professional Java Developer',
      issuer: 'Oracle',
      date: 'Aug 2023',
      credential: 'OCP-Java-17',
      status: 'Active',
      icon: '☕'
    },
    {
      name: 'Spring Professional Certification',
      issuer: 'Pivotal/VMware',
      date: 'May 2023',
      credential: 'SPRING-PRO-2023',
      status: 'Active',
      icon: '🍃'
    },
    {
      name: 'Angular Certified Developer',
      issuer: 'Angular Team',
      date: 'Feb 2023',
      credential: 'ANG-DEV-2023',
      status: 'Active',
      icon: '🅰️'
    }
  ];

  const courses = [
    {
      name: 'Microservices with Spring Boot',
      platform: 'Udemy',
      instructor: 'In28Minutes',
      duration: '40 hours',
      completed: '2023',
      rating: 4.8
    },
    {
      name: 'React - The Complete Guide',
      platform: 'Udemy',
      instructor: 'Maximilian Schwarzmüller',
      duration: '48 hours',
      completed: '2023',
      rating: 4.9
    },
    {
      name: 'AWS Solutions Architect',
      platform: 'A Cloud Guru',
      instructor: 'Ryan Kroonenburg',
      duration: '35 hours',
      completed: '2023',
      rating: 4.7
    },
    {
      name: 'System Design Interview',
      platform: 'Educative',
      instructor: 'Design Gurus',
      duration: '25 hours',
      completed: '2023',
      rating: 4.6
    }
  ];

  return (
    <section id="education" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            Education & Learning
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            My academic background, certifications, and continuous learning journey
          </p>
        </div>

        {/* Formal Education */}
        <div className="mb-16 fade-in-delay-1">
          <h3 className="text-2xl font-bold text-foreground mb-8 flex items-center">
            <GraduationCap className="mr-3 h-6 w-6 text-primary" />
            Formal Education
          </h3>
          
          <div className="space-y-8">
            {education.map((edu, index) => (
              <Card key={index} className="glass-strong card-hover">
                <CardContent className="p-6 md:p-8">
                  <div className="grid md:grid-cols-3 gap-6">
                    {/* Main Info */}
                    <div className="md:col-span-2">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                        <div>
                          <h4 className="text-xl font-bold text-foreground mb-2">
                            {edu.degree}
                          </h4>
                          <p className="text-primary font-semibold mb-2">{edu.institution}</p>
                        </div>
                        <Badge variant="secondary">{edu.type}</Badge>
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-4 text-muted-foreground">
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4" />
                          <span>{edu.duration}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <MapPin className="h-4 w-4" />
                          <span>{edu.location}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Award className="h-4 w-4" />
                          <span className="font-semibold text-success">{edu.grade}</span>
                        </div>
                      </div>

                      <p className="text-muted-foreground mb-4">{edu.description}</p>

                      {/* Key Subjects */}
                      <div className="mb-4">
                        <h5 className="font-semibold text-foreground mb-2">Key Subjects:</h5>
                        <div className="flex flex-wrap gap-2">
                          {edu.subjects.map((subject, i) => (
                            <Badge 
                              key={i} 
                              variant="outline" 
                              className="glass border-primary/20 hover:border-primary/40 transition-colors"
                            >
                              {subject}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Achievements */}
                    <div>
                      <h5 className="font-semibold text-foreground mb-3">Achievements:</h5>
                      <div className="space-y-2">
                        {edu.achievements.map((achievement, i) => (
                          <div key={i} className="flex items-start space-x-2">
                            <span className="text-success text-lg">🏆</span>
                            <span className="text-sm text-muted-foreground">{achievement}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="mb-16 fade-in-delay-2">
          <h3 className="text-2xl font-bold text-foreground mb-8 flex items-center">
            <Award className="mr-3 h-6 w-6 text-primary" />
            Professional Certifications
          </h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            {certifications.map((cert, index) => (
              <Card key={index} className="glass-strong card-hover group">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="text-2xl">{cert.icon}</div>
                      <div>
                        <h4 className="font-bold text-foreground group-hover:text-primary transition-colors">
                          {cert.name}
                        </h4>
                        <p className="text-muted-foreground text-sm">{cert.issuer}</p>
                      </div>
                    </div>
                    <Badge 
                      variant={cert.status === 'Active' ? 'default' : 'secondary'}
                      className="text-xs"
                    >
                      {cert.status}
                    </Badge>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Issued:</span>
                      <span className="font-medium">{cert.date}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Credential ID:</span>
                      <span className="font-mono text-xs">{cert.credential}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Online Courses */}
        <div className="fade-in-delay-3">
          <h3 className="text-2xl font-bold text-foreground mb-8 flex items-center">
            <BookOpen className="mr-3 h-6 w-6 text-primary" />
            Continuous Learning
          </h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            {courses.map((course, index) => (
              <Card key={index} className="glass-strong card-hover group">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="font-bold text-foreground group-hover:text-primary transition-colors mb-1">
                        {course.name}
                      </h4>
                      <p className="text-primary text-sm font-semibold">{course.platform}</p>
                      <p className="text-muted-foreground text-sm">by {course.instructor}</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-1 mb-1">
                        <span className="text-warning">⭐</span>
                        <span className="text-sm font-medium">{course.rating}</span>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {course.completed}
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Duration: {course.duration}</span>
                    <span className="text-success font-medium">✓ Completed</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Learning Stats */}
        <div className="mt-16 fade-in-delay-3">
          <div className="glass-strong rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-center gradient-text mb-8">
              Learning Journey
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">4+</div>
                <div className="text-muted-foreground">Certifications</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">150+</div>
                <div className="text-muted-foreground">Learning Hours</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">20+</div>
                <div className="text-muted-foreground">Courses Completed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">8.7</div>
                <div className="text-muted-foreground">Academic CGPA</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;