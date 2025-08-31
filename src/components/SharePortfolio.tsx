import { useState } from 'react';
import { Share2, Mail, MessageCircle, Send, Twitter, Copy, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';

const SharePortfolio = () => {
  const [copiedUrl, setCopiedUrl] = useState(false);
  const { toast } = useToast();

  const portfolioUrl = window.location.href;
  const portfolioTitle = "Check out Aditya's Professional Portfolio - Java Full Stack Developer";
  const portfolioDescription = "Experienced Java Full Stack Developer specializing in Spring Boot, Angular, React, Microservices, and Cloud technologies. Available for exciting opportunities!";

  const shareOptions = [
    {
      name: 'Email',
      icon: Mail,
      color: 'hover:bg-red-500/10 hover:text-red-500',
      action: () => shareViaEmail()
    },
    {
      name: 'WhatsApp',
      icon: MessageCircle,
      color: 'hover:bg-green-500/10 hover:text-green-500',
      action: () => shareViaWhatsApp()
    },
    {
      name: 'Telegram',
      icon: Send,
      color: 'hover:bg-blue-500/10 hover:text-blue-500',
      action: () => shareViaTelegram()
    },
    {
      name: 'Twitter',
      icon: Twitter,
      color: 'hover:bg-sky-500/10 hover:text-sky-500',
      action: () => shareViaTwitter()
    }
  ];

  const shareViaEmail = () => {
    const subject = encodeURIComponent(portfolioTitle);
    const body = encodeURIComponent(`${portfolioDescription}\n\nVisit: ${portfolioUrl}`);
    window.open(`mailto:?subject=${subject}&body=${body}`, '_blank');
    
    toast({
      title: "Email client opened!",
      description: "Share my portfolio via email.",
    });
  };

  const shareViaWhatsApp = () => {
    const text = encodeURIComponent(`${portfolioTitle}\n\n${portfolioDescription}\n\n${portfolioUrl}`);
    window.open(`https://wa.me/?text=${text}`, '_blank');
    
    toast({
      title: "WhatsApp opened!",
      description: "Share my portfolio via WhatsApp.",
    });
  };

  const shareViaTelegram = () => {
    const text = encodeURIComponent(`${portfolioTitle}\n\n${portfolioDescription}`);
    const url = encodeURIComponent(portfolioUrl);
    window.open(`https://t.me/share/url?url=${url}&text=${text}`, '_blank');
    
    toast({
      title: "Telegram opened!",
      description: "Share my portfolio via Telegram.",
    });
  };

  const shareViaTwitter = () => {
    const text = encodeURIComponent(`${portfolioTitle}\n\n${portfolioDescription}`);
    const url = encodeURIComponent(portfolioUrl);
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}&hashtags=FullStackDeveloper,Java,SpringBoot,Angular,React,Hiring`, '_blank');
    
    toast({
      title: "Twitter opened!",
      description: "Share my portfolio on Twitter.",
    });
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(portfolioUrl);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2000);
      
      toast({
        title: "Link copied!",
        description: "Portfolio URL copied to clipboard.",
      });
    } catch (err) {
      toast({
        title: "Failed to copy",
        description: "Please copy the URL manually.",
        variant: "destructive",
      });
    }
  };

  const shareViaWebAPI = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: portfolioTitle,
          text: portfolioDescription,
          url: portfolioUrl
        });
        
        toast({
          title: "Thanks for sharing!",
          description: "Portfolio shared successfully.",
        });
      } catch (err) {
        if (err instanceof Error && err.name !== 'AbortError') {
          toast({
            title: "Share failed",
            description: "Please try other sharing options.",
            variant: "destructive",
          });
        }
      }
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Share Button */}
      <div className="group relative">
        <Button
          onClick={navigator.share ? shareViaWebAPI : undefined}
          className="btn-hero w-14 h-14 rounded-full shadow-electric hover:shadow-aurora p-0 group"
        >
          <Share2 className="h-6 w-6 group-hover:scale-110 transition-transform" />
        </Button>

        {/* Share Options Tooltip */}
        <div className="absolute bottom-16 right-0 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
          <Card className="electric-border w-64">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm gradient-text">Share Portfolio</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {/* Copy URL */}
              <Button
                onClick={copyToClipboard}
                variant="outline"
                className="w-full justify-start glass text-left group"
              >
                {copiedUrl ? (
                  <Check className="mr-2 h-4 w-4 text-green-500" />
                ) : (
                  <Copy className="mr-2 h-4 w-4" />
                )}
                <span className="truncate">
                  {copiedUrl ? 'Copied!' : 'Copy Link'}
                </span>
              </Button>

              {/* Share Options */}
              <div className="grid grid-cols-2 gap-2">
                {shareOptions.map((option) => {
                  const Icon = option.icon;
                  return (
                    <Button
                      key={option.name}
                      onClick={option.action}
                      variant="outline"
                      className={`glass justify-start text-xs ${option.color} transition-all duration-200`}
                    >
                      <Icon className="mr-2 h-4 w-4" />
                      {option.name}
                    </Button>
                  );
                })}
              </div>

              {/* Quick Share Message */}
              <div className="text-xs text-muted-foreground text-center pt-2 border-t border-border/50">
                Help me reach more opportunities! 🚀
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default SharePortfolio;