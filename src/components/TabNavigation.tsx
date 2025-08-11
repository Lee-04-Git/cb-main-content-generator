import React from 'react';
import { Button } from '@/components/ui/button';

interface Tab {
  id: string;
  label: string;
  icon: string;
}

interface TabNavigationProps {
  tabs: Tab[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
}

const TabNavigation: React.FC<TabNavigationProps> = ({ tabs, activeTab, onTabChange }) => {
  return (
    <div className="flex justify-center mb-12">
      <div className="nav-tabs flex gap-1 p-1">
        {tabs.map((tab) => (
          <Button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`nav-tab px-8 py-4 text-lg font-medium ${
              activeTab === tab.id ? 'active' : ''
            }`}
            variant="ghost"
          >
            <span className="mr-2 text-xl">{tab.icon}</span>
            {tab.label}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default TabNavigation;