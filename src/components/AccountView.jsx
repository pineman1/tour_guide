import React from 'react';
import { User, Tag, ShieldCheck, CreditCard, ChevronRight, Settings } from 'lucide-react';
import './AccountView.css';

export default function AccountView() {
  return (
    <div className="account-view-container fade-in">
      {/* Profile Card */}
      <div className="account-profile-card">
        <div className="profile-avatar">
          <User size={24} />
        </div>
        <div className="profile-details">
          <h3 className="profile-name">Alex Johnson</h3>
          <p className="profile-status">Tourist Pass Holder (USA)</p>
        </div>
      </div>

      {/* Phygital NFC Keyring Status Card */}
      <div className="nfc-keyring-card">
        <div className="nfc-icon-wrapper">
          <Tag size={20} />
        </div>
        <div className="nfc-card-info">
          <h4>Phygital NFC Keyring</h4>
          <p>Seoul Special Edition Keyring Tagged</p>
          <span className="nfc-pass-tag">
            <ShieldCheck size={12} /> All Premium Guides Unlocked
          </span>
        </div>
      </div>

      {/* Settings Menu List */}
      <div className="settings-menu-list">
        <div className="menu-item">
          <CreditCard size={18} className="item-icon" />
          <span>Freemium Pass & Billing</span>
          <ChevronRight size={16} className="arrow-icon" />
        </div>

        <div className="menu-item">
          <Settings size={18} className="item-icon" />
          <span>App Preferences & Audio Language</span>
          <ChevronRight size={16} className="arrow-icon" />
        </div>
      </div>
    </div>
  );
}
