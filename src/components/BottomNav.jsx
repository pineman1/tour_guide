import React from 'react';
import { Map, Bot, User } from 'lucide-react';
import './BottomNav.css';

export default function BottomNav({ activeTab, onChangeTab }) {
  const tabs = [
    { id: 'map', label: '지도, 일정', icon: Map },
    { id: 'guide', label: '가이드', icon: Bot },
    { id: 'account', label: '계정', icon: User }
  ];

  return (
    <nav className="bottom-nav-bar">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            className={`nav-tab-btn ${isActive ? 'active' : ''}`}
            onClick={() => onChangeTab(tab.id)}
          >
            {isActive && <div className="active-indicator"></div>}
            <Icon size={20} className="tab-icon" />
            <span className="tab-label">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
