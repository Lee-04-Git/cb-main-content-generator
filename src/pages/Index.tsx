import React, { useState, useEffect } from 'react';
import { toast } from '@/hooks/use-toast';
import Navbar from '@/components/Navbar';
import Dashboard from '@/components/Dashboard';
import GeneratorSection from '@/components/GeneratorSection';
import ResultCard from '@/components/ResultCard';
import LoadingSpinner from '@/components/LoadingSpinner';
import BackgroundBubbles from '@/components/BackgroundBubbles';
import { generateText, generateCode, generateImage } from '@/utils/apiHelpers';
import { FileText, Code, Image } from 'lucide-react';

const GENERATORS = [
  { id: 'text', title: 'Text Generator', icon: FileText, placeholder: 'Describe what you want to generate...' },
  { id: 'code', title: 'Code Generator', icon: Code, placeholder: 'Describe the code you want to generate...' },
  { id: 'image', title: 'Image Generator', icon: Image, placeholder: 'Describe the image you want to generate...' }
];

interface GeneratedContent {
  type: 'text' | 'code' | 'image';
  content: string;
  prompt?: string;
}

const Index = () => {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [isLoading, setIsLoading] = useState(true);
  const [results, setResults] = useState<GeneratedContent[]>([]);

  // Initial loading simulation
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    
    return () => clearTimeout(timer);
  }, []);

  const handleSectionChange = (sectionId: string) => {
    setActiveSection(sectionId);
  };

  const handleBackToDashboard = () => {
    setActiveSection('dashboard');
  };

  const handleClearContent = (type: 'text' | 'code' | 'image') => {
    setResults(prev => prev.filter(result => result.type !== type));
    toast({
      title: "Content Cleared",
      description: `${type.charAt(0).toUpperCase() + type.slice(1)} content has been cleared.`,
    });
  };

  const handleGenerate = async (prompt: string, type: 'text' | 'code' | 'image') => {
    setIsLoading(true);
    
    try {
      let result;
      
      switch (type) {
        case 'text':
          result = await generateText(prompt);
          break;
        case 'code':
          result = await generateCode(prompt);
          break;
        case 'image':
          result = await generateImage(prompt);
          break;
        default:
          throw new Error('Invalid generation type');
      }

      if (result.success && result.data) {
        const newContent: GeneratedContent = {
          type,
          content: result.data,
          prompt: type === 'image' ? prompt : undefined
        };
        
        setResults(prev => [newContent, ...prev]);
        
        toast({
          title: "Success!",
          description: `${type.charAt(0).toUpperCase() + type.slice(1)} generated successfully!`,
        });
      } else {
        throw new Error(result.error || 'Generation failed');
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown error occurred';
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: message,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegenerate = (prompt: string) => {
    handleGenerate(prompt, 'image');
  };

  const currentResults = results.filter(result => result.type === activeSection);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <BackgroundBubbles />
      <LoadingSpinner isVisible={isLoading} />
      
      <Navbar 
        activeSection={activeSection}
        onSectionChange={handleSectionChange}
      />
      
      <div className="pt-24 px-6 pb-12">
        <div className="max-w-6xl mx-auto">
          {/* Dashboard */}
          {activeSection === 'dashboard' && (
            <Dashboard onSectionChange={handleSectionChange} />
          )}

          {/* Content Sections */}
          <div className="slide-container">
            {GENERATORS.map((generator) => (
              <GeneratorSection
                key={generator.id}
                id={`${generator.id}-section`}
                title={generator.title}
                icon={generator.icon}
                placeholder={generator.placeholder}
                type={generator.id as 'text' | 'code' | 'image'}
                isActive={activeSection === generator.id}
                onGenerate={(prompt) => handleGenerate(prompt, generator.id as 'text' | 'code' | 'image')}
                onClearContent={() => handleClearContent(generator.id as 'text' | 'code' | 'image')}
                onBackToDashboard={handleBackToDashboard}
                isLoading={isLoading}
              />
            ))}
          </div>

          {/* Results */}
          {activeSection !== 'dashboard' && (
            <div className="results-container">
              {currentResults.map((result, index) => (
                <ResultCard
                  key={`${result.type}-${index}`}
                  type={result.type}
                  content={result.content}
                  onRegenerate={result.prompt ? () => handleRegenerate(result.prompt!) : undefined}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Index;
