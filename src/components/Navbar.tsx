import React from 'react';
import { Button } from '@/components/ui/button';
import { Home, FileText, Code, Image } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeSection, onSectionChange }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'text', label: 'Text Generator', icon: FileText },
    { id: 'code', label: 'Code Generator', icon: Code },
    { id: 'image', label: 'Image Generator', icon: Image }
  ];

  return (
    <nav className="nav-fixed">
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold text-primary">
            CB STUDIOS
          </div>
          
          <div className="flex gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Button
                  key={item.id}
                  onClick={() => onSectionChange(item.id)}
                  className={`nav-item ${activeSection === item.id ? 'active' : ''}`}
                  variant="ghost"
                >
                  <Icon size={18} className="mr-2" />
                  {item.label}
                </Button>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;