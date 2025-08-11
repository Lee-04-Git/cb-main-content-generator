import React, { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { typeWriterEffect } from '@/utils/animationHelpers';
import { getRandomPrompt } from '@/utils/promptHelpers';
import { Lightbulb, Zap, Trash2, ArrowLeft, LucideProps } from 'lucide-react';

interface GeneratorSectionProps {
  id: string;
  title: string;
  icon: React.ComponentType<LucideProps>;
  placeholder: string;
  type: 'text' | 'code' | 'image';
  isActive: boolean;
  onGenerate: (prompt: string) => Promise<void>;
  onClearContent: () => void;
  onBackToDashboard: () => void;
  isLoading: boolean;
}

const GeneratorSection: React.FC<GeneratorSectionProps> = ({
  id,
  title,
  icon: Icon,
  placeholder,
  type,
  isActive,
  onGenerate,
  onClearContent,
  onBackToDashboard,
  isLoading
}) => {
  const [prompt, setPrompt] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleInspireMe = async () => {
    if (textareaRef.current) {
      const randomPrompt = getRandomPrompt(type);
      await typeWriterEffect(textareaRef.current, randomPrompt, 40);
      setPrompt(randomPrompt);
    }
  };

  const handleGenerate = async () => {
    if (prompt.trim()) {
      await onGenerate(prompt.trim());
    }
  };

  const handleClearPrompt = () => {
    setPrompt('');
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  };

  return (
    <div className={`slide-section ${isActive ? 'active' : ''}`} id={id}>
      <div className="mb-6">
        <Button
          onClick={onBackToDashboard}
          variant="ghost"
          className="text-muted-foreground hover:text-primary"
        >
          <ArrowLeft size={18} className="mr-2" />
          Back to Dashboard
        </Button>
      </div>

      <div className="futuristic-card p-8 mb-8">
        <h2 className="text-3xl font-bold mb-6 text-foreground flex items-center gap-3">
          <Icon size={36} className="text-primary" />
          {title}
        </h2>
        
        <div className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor={`${type}-prompt`} className="text-foreground font-medium">
              Enter your {type === 'image' ? 'image description' : `${type} request`}:
            </Label>
            <div className="relative">
              <Textarea
                ref={textareaRef}
                id={`${type}-prompt`}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder={placeholder}
                rows={4}
                className="w-full p-4 border-2 border-border rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-none bg-input text-foreground"
              />
              {prompt && (
                <Button
                  onClick={handleClearPrompt}
                  size="sm"
                  variant="ghost"
                  className="absolute top-2 right-2 text-muted-foreground hover:text-primary"
                >
                  <Trash2 size={16} />
                </Button>
              )}
            </div>
          </div>
          
          <div className="flex gap-4 flex-wrap">
            <Button
              onClick={handleGenerate}
              disabled={!prompt.trim() || isLoading}
              className="btn-futuristic px-8 py-3 text-lg font-semibold"
            >
              <Zap size={20} className="mr-2" />
              Generate {type.charAt(0).toUpperCase() + type.slice(1)}
            </Button>
            
            <Button
              onClick={handleInspireMe}
              variant="outline"
              className="btn-clear px-6 py-3"
              disabled={isLoading}
            >
              <Lightbulb size={18} className="mr-2" />
              Inspire Me
            </Button>

            <Button
              onClick={onClearContent}
              variant="outline"
              className="btn-clear px-6 py-3"
            >
              <Trash2 size={18} className="mr-2" />
              Clear Content
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GeneratorSection;