import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, Quote, Linkedin, Building } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Senior Technical Manager',
      company: 'TechCorp Solutions',
      avatar: '👩‍💼',
      rating: 5,
      text: 'Aditya is an exceptional Java developer with deep expertise in Spring Boot and microservices. His ability to architect scalable solutions and mentor junior developers makes him invaluable to any team.',
      project: 'Enterprise Loan Management System',
      linkedIn: 'https://linkedin.com/in/sarah-johnson'
    },
    {
      name: 'Michael Chen',
      role: 'Lead Software Architect',
      company: 'Innovation Labs',
      avatar: '👨‍💻',
      rating: 5,
      text: 'Working with Aditya on our construction ERP system was a game-changer. His full-stack expertise and attention to detail resulted in a robust application that exceeded our expectations.',
      project: 'Construction ERP System',
      linkedIn: 'https://linkedin.com/in/michael-chen'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Product Owner',
      company: 'Digital Finance Inc.',
      avatar: '👩‍💻',
      rating: 5,
      text: 'Aditya\'s technical skills are matched by his excellent communication and problem-solving abilities. He consistently delivered high-quality code and innovative solutions under tight deadlines.',
      project: 'Employee Management Dashboard',
      linkedIn: 'https://linkedin.com/in/emily-rodriguez'
    },
    {
      name: 'David Kumar',
      role: 'DevOps Engineer',
      company: 'CloudTech Systems',
      avatar: '👨‍🔧',
      rating: 5,
      text: 'Aditya\'s understanding of cloud technologies and microservices architecture is impressive. He helped us migrate our monolithic application to a modern, scalable microservices architecture.',
      project: 'Microservices Migration',
      linkedIn: 'https://linkedin.com/in/david-kumar'
    },
    {
      name: 'Lisa Wang',
      role: 'Frontend Team Lead',
      company: 'UX Innovations',
      avatar: '👩‍🎨',
      rating: 5,
      text: 'Aditya bridges the gap between backend and frontend beautifully. His Angular and React skills, combined with his API design expertise, made our collaboration seamless and productive.',
      project: 'Analytics Dashboard',
      linkedIn: 'https://linkedin.com/in/lisa-wang'
    },
    {
      name: 'James Thompson',
      role: 'CTO',
      company: 'StartupHub',
      avatar: '👨‍💼',
      rating: 5,
      text: 'Aditya delivered a complex e-commerce platform that handles thousands of transactions daily. His code quality and system design skills are top-notch. Highly recommend for any enterprise project.',
      project: 'E-commerce Platform',
      linkedIn: 'https://linkedin.com/in/james-thompson'
    }
  ];

  const stats = [
    {
      value: '98%',
      label: 'Client Satisfaction',
      icon: '😊'
    },
    {
      value: '15+',
      label: 'Happy Clients',
      icon: '🤝'
    },
    {
      value: '50+',
      label: 'Projects Delivered',
      icon: '🚀'
    },
    {
      value: '24/7',
      label: 'Support Commitment',
      icon: '💪'
    }
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`w-4 h-4 ${
          index < rating ? 'text-yellow-500 fill-current' : 'text-muted-foreground'
        }`}
      />
    ));
  };

  return (
    <section id="testimonials" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            Client Testimonials
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            What colleagues and clients say about working with me
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16 fade-in-delay-1">
          {stats.map((stat, index) => (
            <Card key={index} className="luxury-glass premium-card-hover text-center">
              <CardContent className="p-6">
                <div className="text-3xl mb-2">{stat.icon}</div>
                <div className="text-2xl font-bold text-primary mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 fade-in-delay-2">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index} 
              className="luxury-glass premium-card-hover electric-border"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="text-3xl">{testimonial.avatar}</div>
                    <div>
                      <h3 className="font-semibold text-foreground">{testimonial.name}</h3>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                  <Quote className="w-6 h-6 text-primary/30" />
                </div>

                {/* Company & Rating */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <Building className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">{testimonial.company}</span>
                  </div>
                  <div className="flex space-x-1">
                    {renderStars(testimonial.rating)}
                  </div>
                </div>

                {/* Testimonial Text */}
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  "{testimonial.text}"
                </p>

                {/* Project Badge */}
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="text-xs">
                    {testimonial.project}
                  </Badge>
                  <a
                    href={testimonial.linkedIn}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-xs text-primary hover:text-primary-light transition-colors"
                  >
                    <Linkedin className="w-3 h-3 mr-1" />
                    LinkedIn
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center fade-in-delay-3">
          <div className="luxury-glass rounded-3xl p-10 max-w-4xl mx-auto electric-border">
            <h3 className="text-3xl font-bold gradient-text mb-6">
              Ready to Work Together?
            </h3>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              Join the list of satisfied clients who have experienced 
              <span className="text-primary font-semibold"> exceptional technical expertise</span>, 
              <span className="text-accent font-semibold"> reliable delivery</span>, and 
              <span className="text-accent-gold font-semibold"> outstanding collaboration</span>.
            </p>
            <div className="flex justify-center space-x-6">
              <div className="text-center">
                <div className="text-2xl mb-2">🏆</div>
                <div className="text-sm text-muted-foreground">Quality Assured</div>
              </div>
              <div className="text-center">
                <div className="text-2xl mb-2">⚡</div>
                <div className="text-sm text-muted-foreground">Fast Delivery</div>
              </div>
              <div className="text-center">
                <div className="text-2xl mb-2">🤝</div>
                <div className="text-sm text-muted-foreground">Great Communication</div>
              </div>
              <div className="text-center">
                <div className="text-2xl mb-2">🔄</div>
                <div className="text-sm text-muted-foreground">Ongoing Support</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;