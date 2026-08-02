import React, { useState } from 'react';
import { Scan, Navigation, Info, Eye, CheckCircle } from 'lucide-react';
import './GuideARView.css';

export default function GuideARView() {
  const [arSubTab, setArSubTab] = useState('scan'); // 'scan' | 'navi'
  const [scannedObject, setScannedObject] = useState({
    title: 'Gilt-bronze Pensive Bodhisattva',
    koreanName: '금동미륵보살반가사유상 (국보)',
    desc: 'National Treasure No. 83. Created in the 7th century, renowned for serene smile and contemplative pose.',
    confidence: '99.4%'
  });

  return (
    <div className="ar-view-container fade-in">
      {/* AR Viewport Camera Overlay Simulation */}
      <div className="ar-camera-viewport">
        {/* Background Image / Camera Simulation */}
        <div className="camera-feed-bg"></div>

        {/* Sub Navigation Switcher overlay */}
        <div className="ar-mode-overlay-selector">
          <button
            className={arSubTab === 'scan' ? 'active' : ''}
            onClick={() => setArSubTab('scan')}
          >
            <Scan size={13} />
            <span>Object Scanner</span>
          </button>

          <button
            className={arSubTab === 'navi' ? 'active' : ''}
            onClick={() => setArSubTab('navi')}
          >
            <Navigation size={13} />
            <span>Indoor AR Navi</span>
          </button>
        </div>

        {/* MODE A: Object Scanning Ring */}
        {arSubTab === 'scan' && (
          <div className="ar-scanner-overlay">
            <div className="target-reticle">
              <div className="reticle-corner tl"></div>
              <div className="reticle-corner tr"></div>
              <div className="reticle-corner bl"></div>
              <div className="reticle-corner br"></div>
              <div className="scan-line"></div>
            </div>

            <div className="scanner-result-card">
              <div className="card-top">
                <span className="scanned-badge">
                  <CheckCircle size={12} /> Recognized ({scannedObject.confidence})
                </span>
                <span className="ar-live-tag">AR LIVE</span>
              </div>
              <h3 className="artifact-title">{scannedObject.title}</h3>
              <p className="artifact-sub">{scannedObject.koreanName}</p>
              <p className="artifact-desc">{scannedObject.desc}</p>
            </div>
          </div>
        )}

        {/* MODE B: 3D AR Navigation Arrows */}
        {arSubTab === 'navi' && (
          <div className="ar-navi-overlay">
            <div className="ar-nav-target-badge">
              <Navigation size={15} />
              <span>Destination: <strong>Exit & Airport Railway (KTX)</strong> (120m)</span>
            </div>

            {/* Simulated 3D Floor Arrows */}
            <div className="ar-3d-arrows-container">
              <div className="ar-arrow arrow-1">▲</div>
              <div className="ar-arrow arrow-2">▲</div>
              <div className="ar-arrow arrow-3">▲</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
