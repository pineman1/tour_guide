import React, { useState } from 'react';
import Header from './components/Header';
import MapView from './components/MapView';
import ResizableHandle from './components/ResizableHandle';
import Timeline from './components/Timeline';
import Wishlist from './components/Wishlist';
import ModeSwitcher from './components/ModeSwitcher';
import GuideLLMView from './components/GuideLLMView';
import GuideARView from './components/GuideARView';
import AccountView from './components/AccountView';
import BottomNav from './components/BottomNav';

import './App.css';

export default function App() {
  // Main Tab State: 'map' | 'guide' | 'account'
  const [activeTab, setActiveTab] = useState('map');
  
  // Guide Sub-Mode State: 'llm' | 'ar'
  const [guideMode, setGuideMode] = useState('llm');

  // Dynamic Map Height State (vh)
  const [mapHeight, setMapHeight] = useState(45);
  const [isDragging, setIsDragging] = useState(false);

  // Handle Dragging for Map & Bottom Sheet Resize
  const handleDrag = (deltaY) => {
    setIsDragging(true);
    // Convert px delta to approx vh delta
    const deltaVh = (deltaY / window.innerHeight) * 100;
    setMapHeight((prev) => Math.min(Math.max(prev + deltaVh, 25), 70));
    setTimeout(() => setIsDragging(false), 150);
  };

  return (
    <div className="app-viewport">
      {/* Top Header */}
      <Header currentCity="Seoul, National Museum" nfcActive={true} />

      {/* Main Tab Content Routing */}
      <main className="app-main-content">
        {/* TAB 1: 지도, 일정 (Hand-Sketch Design Layout) */}
        {activeTab === 'map' && (
          <div className="tab-view-map-schedule fade-in">
            {/* Top Resizable Map Container */}
            <MapView heightRatio={mapHeight} />

            {/* Draggable Height Handle Bar */}
            <ResizableHandle onDrag={handleDrag} isDragging={isDragging} />

            {/* Bottom 2-Column Split Content Container */}
            <div className="split-columns-container">
              {/* Left Column: Timeline */}
              <Timeline />

              {/* Right Column: Personal Wishlist (Things to Do & Buy) */}
              <Wishlist />
            </div>
          </div>
        )}

        {/* TAB 2: 가이드 (Selected Sub-Mode: LLM vs AR) */}
        {activeTab === 'guide' && (
          <div className="tab-view-guide fade-in">
            {/* Top Sub-Mode Switcher */}
            <ModeSwitcher activeMode={guideMode} onChangeMode={setGuideMode} />

            {/* Sub-Mode Content */}
            <div className="guide-mode-content">
              {guideMode === 'llm' ? <GuideLLMView /> : <GuideARView />}
            </div>
          </div>
        )}

        {/* TAB 3: 계정 (Account & NFC Status) */}
        {activeTab === 'account' && (
          <div className="tab-view-account fade-in">
            <AccountView />
          </div>
        )}
      </main>

      {/* Fixed Bottom 3-Tab One-Touch Navigation Bar */}
      <BottomNav activeTab={activeTab} onChangeTab={setActiveTab} />
    </div>
  );
}
