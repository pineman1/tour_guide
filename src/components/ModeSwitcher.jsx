import React from 'react';
import { MessageSquareText, Camera } from 'lucide-react';
import './ModeSwitcher.css';

export default function ModeSwitcher({ activeMode, onChangeMode }) {
  return (
    <div className="mode-switcher-container">
      <button
        className={`mode-btn ${activeMode === 'llm' ? 'active' : ''}`}
        onClick={() => onChangeMode('llm')}
      >
        <MessageSquareText size={15} />
        <span>AI Tour LLM</span>
      </button>

      <button
        className={`mode-btn ${activeMode === 'ar' ? 'active' : ''}`}
        onClick={() => onChangeMode('ar')}
      >
        <Camera size={15} />
        <span>Indoor AR & Object</span>
      </button>
    </div>
  );
}
