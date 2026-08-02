import React from 'react';
import { Compass, Globe, Wifi, Tag } from 'lucide-react';
import './Header.css';

export default function Header({ currentCity = "Seoul, National Museum", nfcActive = true }) {
  return (
    <header className="app-header">
      <div className="header-brand">
        <Compass className="brand-icon" size={22} />
        <div className="brand-info">
          <span className="brand-title">K-Pass Guide</span>
          <span className="brand-subtitle">
            <span className="gps-indicator"></span> {currentCity}
          </span>
        </div>
      </div>

      <div className="header-actions">
        {nfcActive && (
          <div className="nfc-badge" title="NFC Smart Keyring Connected">
            <Tag size={13} />
            <span>NFC Linked</span>
          </div>
        )}
        
        <button className="lang-btn">
          <Globe size={16} />
          <span>EN</span>
        </button>
      </div>
    </header>
  );
}
