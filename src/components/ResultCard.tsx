import React, { useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { fadeInUp } from '@/utils/animationHelpers';
import { downloadText, downloadCode, downloadImage, previewHTML } from '@/utils/downloadHelpers';
import { Download, Eye, RotateCcw, Sparkles } from 'lucide-react';

interface ResultCardProps {
  type: 'text' | 'code' | 'image';
  content: string;
  onRegenerate?: () => void;
}

const ResultCard: React.FC<ResultCardProps> = ({ type, content, onRegenerate }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (cardRef.current) {
      fadeInUp(cardRef.current);
      cardRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, []);

  const handleDownload = () => {
    switch (type) {
      case 'text':
        downloadText(content);
        break;
      case 'code':
        downloadCode(content);
        break;
      case 'image':
        downloadImage(content);
        break;
    }
  };

  const handlePreview = () => {
    if (type === 'code' && isHTMLCode(content)) {
      previewHTML(content);
    }
  };

  const isHTMLCode = (code: string): boolean => {
    return code.toLowerCase().includes('<html') || code.toLowerCase().includes('<!doctype');
  };

  const renderContent = () => {
    switch (type) {
      case 'text':
        return (
          <div className="prose max-w-none">
            <p className="text-foreground leading-relaxed whitespace-pre-wrap">
              {content}
            </p>
          </div>
        );
      case 'code':
        return (
          <div className="code-block p-6 rounded-xl overflow-x-auto">
            <pre className="text-sm leading-relaxed">
              <code>{content}</code>
            </pre>
          </div>
        );
      case 'image':
        return (
          <div className="text-center">
            <img
              src={content}
              alt="Generated Image"
              className="max-w-full h-auto rounded-xl shadow-lg mx-auto"
              style={{ maxHeight: '500px' }}
            />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div ref={cardRef} className="result-card p-6 mt-6">
      <h3 className="text-xl font-semibold mb-4 text-foreground flex items-center gap-2">
        <Sparkles size={20} className="text-primary" />
        Generated {type.charAt(0).toUpperCase() + type.slice(1)}
      </h3>
      
      {renderContent()}
      
      <div className="flex gap-3 mt-6 flex-wrap">
        <Button
          onClick={handleDownload}
          variant="outline"
          className="btn-clear"
        >
          <Download size={16} className="mr-2" />
          Download
        </Button>
        
        {type === 'code' && isHTMLCode(content) && (
          <Button
            onClick={handlePreview}
            variant="outline"
            className="btn-clear"
          >
            <Eye size={16} className="mr-2" />
            Preview HTML
          </Button>
        )}
        
        {type === 'image' && onRegenerate && (
          <Button
            onClick={onRegenerate}
            variant="outline"
            className="btn-clear"
          >
            <RotateCcw size={16} className="mr-2" />
            Regenerate
          </Button>
        )}
      </div>
    </div>
  );
};

export default ResultCard;