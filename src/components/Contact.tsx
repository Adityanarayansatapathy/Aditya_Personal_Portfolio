import { useState } from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, Send, CheckCircle, MessageCircle, Twitter, Code2, ExternalLink } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'aditya.developer@email.com',
      href: 'mailto:aditya.developer@email.com',
      color: 'text-blue-500'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91 98765 43210',
      href: 'tel:+919876543210',
      color: 'text-green-500'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Bangalore, India',
      href: 'https://maps.google.com/?q=Bangalore,India',
      color: 'text-red-500'
    }
  ];

  const socialLinks = [
    {
      name: 'GitHub',
      icon: Github,
      href: 'https://github.com/aditya',
      color: 'hover:text-gray-400'
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      href: 'https://linkedin.com/in/aditya-developer',
      color: 'hover:text-blue-400'
    },
    {
      name: 'WhatsApp',
      icon: MessageCircle,
      href: 'https://wa.me/919876543210',
      color: 'hover:text-green-400'
    },
    {
      name: 'Twitter',
      icon: Twitter,
      href: 'https://twitter.com/aditya_dev',
      color: 'hover:text-sky-400'
    },
    {
      name: 'Telegram',
      icon: Send,
      href: 'https://t.me/aditya_dev',
      color: 'hover:text-blue-500'
    },
    {
      name: 'Stack Overflow',
      icon: Code2,
      href: 'https://stackoverflow.com/users/aditya',
      color: 'hover:text-orange-400'
    }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    try {
      // In a real application, you would send the data to your backend
      // or use a service like EmailJS, Formspree, etc.
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast({
        title: "Message Sent! 🎉",
        description: "Thanks for reaching out! I'll get back to you within 24 hours.",
      });

      // Reset form
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    } catch (error) {
      toast({
        title: "Error sending message",
        description: "Please try again or contact me directly via email.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormValid = formData.name && formData.email && formData.message;

  return (
    <section id="contact" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            Let's Work Together
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ready to bring your ideas to life? I'm always excited to discuss new opportunities 
            and collaborate on innovative projects.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-8 fade-in-delay-1">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-6">Get in Touch</h3>
              <p className="text-muted-foreground mb-8">
                I'm currently open to new opportunities and interesting projects. 
                Whether you have a question or just want to say hi, feel free to reach out!
              </p>
            </div>

            {/* Contact Details */}
            <div className="space-y-6">
              {contactInfo.map((contact, index) => {
                const Icon = contact.icon;
                return (
                  <a 
                    key={index}
                    href={contact.href}
                    target={contact.href.startsWith('http') ? '_blank' : undefined}
                    rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="flex items-center space-x-4 p-4 glass rounded-lg hover:bg-primary/5 transition-colors group"
                  >
                    <div className={`p-3 rounded-full bg-gradient-primary ${contact.color}`}>
                      <Icon className="h-5 w-5 text-primary-foreground" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground group-hover:text-primary transition-colors">
                        {contact.label}
                      </p>
                      <p className="text-muted-foreground">{contact.value}</p>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Enhanced Social Links */}
            <div className="pt-8">
              <h4 className="font-semibold text-foreground mb-4">Connect With Me</h4>
              <div className="grid grid-cols-3 gap-3">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`p-4 electric-border rounded-lg text-muted-foreground ${social.color} hover:shadow-glow hover:scale-105 transition-all duration-300 group flex flex-col items-center`}
                      title={social.name}
                    >
                      <Icon className="h-5 w-5 mb-1 group-hover:scale-110 transition-transform" />
                      <span className="text-xs">{social.name}</span>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Availability Status */}
            <div className="p-4 glass-strong rounded-lg border border-success/20">
              <div className="flex items-center space-x-2 mb-2">
                <div className="w-3 h-3 bg-success rounded-full animate-pulse"></div>
                <span className="font-semibold text-success">Available for Work</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Currently accepting new projects and full-time opportunities
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 fade-in-delay-2">
            <Card className="glass-strong">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-foreground mb-6">
                  Send me a message
                </h3>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                        Your Name *
                      </label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="John Doe"
                        required
                        className="glass-strong border-border/50 focus:border-primary"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                        Email Address *
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="john@example.com"
                        required
                        className="glass-strong border-border/50 focus:border-primary"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2">
                      Subject
                    </label>
                    <Input
                      id="subject"
                      name="subject"
                      type="text"
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="Project Discussion / Job Opportunity / Collaboration"
                      className="glass-strong border-border/50 focus:border-primary"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                      Message *
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Tell me about your project, requirements, or how I can help you..."
                      rows={6}
                      required
                      className="glass-strong border-border/50 focus:border-primary resize-none"
                    />
                  </div>

                  <Button 
                    type="submit" 
                    disabled={!isFormValid || isSubmitting}
                    className="w-full btn-hero py-3 text-lg font-semibold group disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                        Send Message
                      </>
                    )}
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    I'll respond within 24 hours. For urgent matters, please call or email directly.
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Enhanced Quick Contact Options */}
        <div className="mt-16 fade-in-delay-3">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold gradient-text mb-4">Quick Actions</h3>
            <p className="text-muted-foreground">Ready to take the next step? Let's make it happen!</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <Button 
              onClick={() => window.open('mailto:aditya.developer@email.com?subject=Professional Inquiry&body=Hi Aditya, I would like to discuss opportunities with you.', '_blank')}
              className="btn-hero px-6 py-4 h-auto flex-col group"
            >
              <Mail className="h-6 w-6 mb-2 group-hover:scale-110 transition-transform" />
              <span className="font-semibold">Email Me</span>
              <span className="text-xs opacity-90">Direct Contact</span>
            </Button>
            
            <Button 
              onClick={() => window.open('https://wa.me/919876543210?text=Hi Aditya, I found your portfolio and would like to connect!', '_blank')}
              variant="outline"
              className="btn-ghost px-6 py-4 h-auto flex-col group hover:bg-green-500/10"
            >
              <MessageCircle className="h-6 w-6 mb-2 group-hover:scale-110 transition-transform" />
              <span className="font-semibold">WhatsApp</span>
              <span className="text-xs opacity-70">Quick Chat</span>
            </Button>

            <Button 
              onClick={() => {
                const link = document.createElement('a');
                link.href = '/Aditya_Resume.pdf';
                link.download = 'Aditya_Resume.pdf';
                link.click();
              }}
              variant="outline"
              className="btn-ghost px-6 py-4 h-auto flex-col group hover:bg-blue-500/10"
            >
              <CheckCircle className="h-6 w-6 mb-2 group-hover:animate-bounce transition-transform" />
              <span className="font-semibold">Download Resume</span>
              <span className="text-xs opacity-70">PDF Format</span>
            </Button>

            <Button 
              onClick={() => window.open('https://linkedin.com/in/aditya-developer', '_blank')}
              variant="outline"
              className="btn-ghost px-6 py-4 h-auto flex-col group hover:bg-blue-600/10"
            >
              <Linkedin className="h-6 w-6 mb-2 group-hover:scale-110 transition-transform" />
              <span className="font-semibold">LinkedIn</span>
              <span className="text-xs opacity-70">Professional Network</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;