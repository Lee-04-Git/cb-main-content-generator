import React from 'react';
import { FileText, Code, Image, Sparkles } from 'lucide-react';

interface DashboardProps {
  onSectionChange: (section: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onSectionChange }) => {
  const cards = [
    {
      id: 'image',
      title: 'Image Generator',
      description: 'Create stunning AI-generated images from text descriptions',
      icon: Image,
      gradient: 'from-primary/20 to-accent/20'
    },
    {
      id: 'text',
      title: 'Text Generator', 
      description: 'Generate creative text content with advanced AI models',
      icon: FileText,
      gradient: 'from-accent/20 to-primary/20'
    },
    {
      id: 'code',
      title: 'Code Generator',
      description: 'Generate clean, efficient code in multiple programming languages',
      icon: Code,
      gradient: 'from-primary/30 to-accent/10'
    }
  ];

  return (
    <div className="slide-section active">
      <div className="text-center mb-12">
        <h1 className="text-6xl font-bold mb-4 text-primary flex items-center justify-center gap-4">
          <Sparkles size={60} className="text-primary" />
          CB STUDIOS
        </h1>
        <p className="text-xl text-muted-foreground font-medium max-w-2xl mx-auto">
          Harness the power of artificial intelligence to generate amazing text, code, and images
        </p>
        <div className="w-32 h-1 bg-gradient-to-r from-primary to-accent mx-auto mt-6 rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.id}
              className="dashboard-card p-8 text-center"
              onClick={() => onSectionChange(card.id)}
            >
              <div className={`w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br ${card.gradient} flex items-center justify-center border-2 border-primary/30`}>
                <Icon size={40} className="text-primary" />
              </div>
              
              <h3 className="text-2xl font-bold mb-4 text-foreground">
                {card.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed">
                {card.description}
              </p>
              
              <div className="mt-6 inline-flex items-center text-primary font-medium">
                Get Started
                <svg className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Dashboard;