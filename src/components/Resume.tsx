import { useState } from 'react';
import { Download, Eye, ExternalLink, Calendar, MapPin, Building2, Award, Code } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

const Resume = () => {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const resumeData = {
    personalInfo: {
      name: "Aditya Narayan Satapathy",
      title: "Software Engineer",
      email: "adityaschikanta12@gmail.com",
      phone: "+91 9556277718",
      location: "Odisha, India",
      linkedin: "https://www.linkedin.com/in/aditya-s-6078a6224",
      github: "https://github.com/Adityanarayansatapathy"
    },
    summary: "Passionate Java Full Stack Developer with 2.5+ years of experience in building scalable web applications using Spring Boot, Angular, React, and cloud technologies. Proven track record of delivering high-quality solutions and optimizing application performance.",
    experience: [
      {
        company: "center For Study Of Science, Technology and Policy(CSTEP)",
        position: "Software Engineer",
        duration: "Oct 2025 - Present",
        location: "Bangalore, India",
        responsibilities: [
          "Developed and maintained microservices using Spring Boot and REST APIs",
          "Built responsive front-end applications using Angular and React",
          "Integrated applications with MySQL and Oracle databases",
          "Implemented CI/CD pipelines and deployed applications on AWS",
          "Collaborated with cross-functional teams using Agile methodology"
        ]
      },
      {
        company: "Raju Tech Pvt. ltd",
        position: "Associate Software Engineer",
        duration: "Nov 2023 - Oct 2025",
        location: "Hyderabad, India",
        responsibilities: [
          "Assisted in developing enterprise applications using Java and Spring Framework",
          "Created responsive web interfaces using HTML, CSS, and JavaScript",
          "Participated in code reviews and testing processes",
          "Worked on bug fixes and performance optimization"
        ]
      }
    ],
    education: [
      {
        degree: "Bachelor of Technology in Computer Science",
        institution: "Utkal University",
        year: "2017 - 2020",
        grade: "CGPA: 9.02/10"
      },
      {
        degree: "Master Of Computer Application(MCA)",
        institution: "North Orissa University",
        year: "2022",
        grade: "CGPA: 9.05/10"
      }
    ],
    skills: {
      backend: ["Java", "Spring Boot", "Spring Framework", "Microservices", "REST APIs", "JPA/Hibernate"],
      frontend: ["Angular", "Leaflets","React", "TypeScript", "HTML5", "CSS3", "JavaScript", "Bootstrap", "Tailwind CSS"],
      database: ["MySQL", "Oracle", "MongoDB", "PostgreSQL"],
      tools: ["Git", "Maven", "Docker", "Jenkins", "Postman", "IntelliJ IDEA", "VS Code"],
      cloud: ["AWS", "Azure", "Docker", "Kubernetes"]
    },
    projects: [
      {
        name: "RTSE(RoofTop Solar Explorer)",
        tech: ["Spring Boot", "Angular", "PostgreSQL", "Java" , "AG Grid" , "Angular Material","GIS"],
        description: "Enterprise web application for GIS-based rooftop solar potential assessment, system sizing, and energy generation feasibility analysis."
      },
      {
        name: "Construction ERP Software",
        tech: ["Spring Boot", "Angular", "MYSQL", "PrimeNG" , "AG Grid" , "Angular Material"],
        description: "Real-time analytics dashboard for e-commerce platforms with sales tracking and customer insights."
      },
      {
        name: "Hotel  Management System",
        tech: ["Spring Boot", "Angular", "MySQL", "AWS" , "Typescript" , "CSS3" , "HTML5"],
        description: "Complete loan processing system with customer management, loan approval workflow, and payment tracking."
      },
      {
        name: "Employee Management Portal",
        tech: ["Spring Boot", "React", "PostgreSQL", "Bootstrap5" , "Tailwind CSS"],
        description: "Full-featured HR management system with employee records, attendance tracking, and performance evaluation."
      },
      {
        name: "E-commerce Flipkart Clone Application",
        tech: ["Spring Boot", "Angular", "MYSQL", "Javascript" , "Typescript" , "Bootstrap"],
        description: "Real-time analytics dashboard for e-commerce platforms with sales tracking and customer insights."
      },
      {
        name: "E-commerce Analytics Dashboard",
        tech: ["Spring Boot", "ReactJS", "MYSQL", "Chart.js" , "TailwindCSS"],
        description: "Real-time analytics dashboard for e-commerce platforms with sales tracking and customer insights."
      }
    ],
    certifications: [
      "Oracle Certified Associate Java SE 8 Programmer",
      "AWS Certified Cloud Practitioner",
      "Spring Professional Certification",
      "Java Full Stack Developer"
    ]
  };

  const handleDownloadResume = () => {
    // Create a downloadable PDF version
    const link = document.createElement('a');
    link.href = 'https://drive.google.com/file/d/1yolxRQr1r_JQ-KaL6tGLGtD35eVDr25X/view?usp=drive_link';
    link.download = 'Aditya_Satapathy_Resume.pdf';
    link.click();
  };

  const handleViewResume = () => {
    // Open resume in new tab for viewing
    window.open('https://drive.google.com/file/d/1yolxRQr1r_JQ-KaL6tGLGtD35eVDr25X/view?usp=drive_link', '_blank');
  };

  return (
    <section id="resume" className="py-20 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 aurora-bg opacity-5"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            Professional Resume
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Comprehensive overview of my professional journey, skills, and achievements
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={handleViewResume}
              className="btn-hero px-8 py-3 group"
            >
              <Eye className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
              View Resume
            </Button>
            <Button 
              onClick={handleDownloadResume}
              variant="outline"
              className="btn-ghost px-8 py-3 group"
            >
              <Download className="mr-2 h-5 w-5 group-hover:animate-bounce transition-transform" />
              Download PDF
            </Button>
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Personal Information */}
          <Card className="electric-border mb-8 fade-in-delay-1">
            <CardHeader>
              <CardTitle className="gradient-text text-2xl">{resumeData.personalInfo.name}</CardTitle>
              <p className="text-xl text-muted-foreground">{resumeData.personalInfo.title}</p>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary" />
                  <span>{resumeData.personalInfo.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <ExternalLink className="h-4 w-4 text-primary" />
                  <span>{resumeData.personalInfo.email}</span>
                </div>
              </div>
              <Separator className="my-4" />
              <p className="text-muted-foreground leading-relaxed">{resumeData.summary}</p>
            </CardContent>
          </Card>

          {/* Experience */}
          <Card className="electric-border mb-8 fade-in-delay-2">
            <CardHeader>
              <CardTitle className="gradient-text flex items-center gap-2">
                <Building2 className="h-6 w-6" />
                Professional Experience
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {resumeData.experience.map((exp, index) => (
                  <div key={index} className="border-l-2 border-primary/30 pl-6 relative">
                    <div className="absolute -left-2 top-0 w-4 h-4 bg-primary rounded-full"></div>
                    <div className="mb-2">
                      <h4 className="font-bold text-foreground">{exp.position}</h4>
                      <p className="text-primary font-semibold">{exp.company}</p>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {exp.duration}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {exp.location}
                        </span>
                      </div>
                    </div>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      {exp.responsibilities.map((resp, idx) => (
                        <li key={idx}>{resp}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Skills */}
          <Card className="electric-border mb-8 fade-in-delay-3">
            <CardHeader>
              <CardTitle className="gradient-text flex items-center gap-2">
                <Code className="h-6 w-6" />
                Technical Skills
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {Object.entries(resumeData.skills).map(([category, skills]) => (
                  <div key={category}>
                    <h4 className="font-semibold text-foreground mb-3 capitalize">
                      {category.replace(/([A-Z])/g, ' $1').trim()}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {skills.map((skill, index) => (
                        <Badge key={index} variant="secondary" className="glass">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Education & Certifications */}
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="electric-border fade-in-delay-4">
              <CardHeader>
                <CardTitle className="gradient-text flex items-center gap-2">
                  <Award className="h-6 w-6" />
                  Education
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {resumeData.education.map((edu, index) => (
                    <div key={index} className="border-l-2 border-accent/30 pl-4">
                      <h4 className="font-semibold text-foreground">{edu.degree}</h4>
                      <p className="text-accent">{edu.institution}</p>
                      <div className="text-sm text-muted-foreground">
                        <span>{edu.year}</span>
                        {edu.grade && <span className="ml-2">| {edu.grade}</span>}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="electric-border fade-in-delay-4">
              <CardHeader>
                <CardTitle className="gradient-text">Certifications</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {resumeData.certifications.map((cert, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <Award className="h-4 w-4 text-accent flex-shrink-0" />
                      <span className="text-sm">{cert}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Key Projects */}
          <Card className="electric-border mt-8 fade-in-delay-5">
            <CardHeader>
              <CardTitle className="gradient-text">Key Projects</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {resumeData.projects.map((project, index) => (
                  <div key={index} className="border-l-2 border-primary/30 pl-6 relative">
                    <div className="absolute -left-2 top-0 w-4 h-4 bg-primary rounded-full"></div>
                    <h4 className="font-bold text-foreground mb-2">{project.name}</h4>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {project.tech.map((tech, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground">{project.description}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Resume;