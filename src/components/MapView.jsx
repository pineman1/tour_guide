import React, { useState } from 'react';
import { MapPin, ExternalLink, Compass, PlusCircle, CalendarPlus } from 'lucide-react';
import './MapView.css';

export default function MapView({ heightRatio = 45, onSelectSpot, onAddToTimeline }) {
  // Current user GPS position (e.g. National Museum)
  const currentGps = { x: 50, y: 65, name: 'Current Location (National Museum)' };

  // Custom Dropped Pin State
  const [droppedPin, setDroppedPin] = useState({
    x: 68,
    y: 32,
    name: 'Gyeongbokgung Palace',
    lat: 37.5796,
    lng: 126.9770
  });

  const [isPinMode, setIsPinMode] = useState(true);

  // Handle map click to drop a new pin
  const handleMapClick = (e) => {
    if (!isPinMode) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const clickY = Math.round(((e.clientY - rect.top) / rect.height) * 100);

    const newPin = {
      x: clickX,
      y: clickY,
      name: `Pinned Spot (${clickX}°, ${clickY}°)`,
      lat: (37.5665 + (50 - clickY) * 0.001).toFixed(4),
      lng: (126.9780 + (clickX - 50) * 0.001).toFixed(4)
    };

    setDroppedPin(newPin);
    if (onSelectSpot) onSelectSpot(newPin);
  };

  // Trigger Add to Timeline Callback
  const handleAddToTimelineClick = () => {
    if (onAddToTimeline && droppedPin) {
      onAddToTimeline({
        time: '05:00 PM',
        title: droppedPin.name,
        location: `${droppedPin.lat}°, ${droppedPin.lng}°`
      });
    }
  };

  // Deep Link URLs for Google Maps & Kakao Map
  const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${droppedPin.lat},${droppedPin.lng}`;
  const kakaoMapUrl = `https://map.kakao.com/link/to/${encodeURIComponent(droppedPin.name)},${droppedPin.lat},${droppedPin.lng}`;

  return (
    <div className="map-container" style={{ height: `${heightRatio}vh` }}>
      {/* Interactive Map Canvas */}
      <div className="map-canvas" onClick={handleMapClick}>
        {/* Route Polyline SVG */}
        <svg className="map-routes-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
          <line
            x1={currentGps.x}
            y1={currentGps.y}
            x2={droppedPin.x}
            y2={droppedPin.y}
            className="route-line-pulse"
          />
        </svg>

        {/* Current User GPS Marker */}
        <div className="map-marker current-user" style={{ left: `${currentGps.x}%`, top: `${currentGps.y}%` }}>
          <div className="marker-pin user-pin">
            <Compass size={16} />
          </div>
          <div className="marker-tooltip">You are here</div>
        </div>

        {/* Custom Dropped Pin Marker */}
        {droppedPin && (
          <div className="map-marker custom-pin active" style={{ left: `${droppedPin.x}%`, top: `${droppedPin.y}%` }}>
            <div className="marker-pin dropped-head">
              <MapPin size={16} />
            </div>
            <div className="marker-tooltip custom-tooltip">
              <span>{droppedPin.name}</span>
            </div>
          </div>
        )}
      </div>

      {/* Floating Toolbar: Pin Mode Toggle */}
      <div className="map-overlay-tools">
        <button
          className={`map-tool-btn ${isPinMode ? 'active' : ''}`}
          onClick={() => setIsPinMode(!isPinMode)}
        >
          <PlusCircle size={14} />
          <span>{isPinMode ? 'Tap Map to Drop Pin' : 'Pin Dropper Off'}</span>
        </button>
      </div>

      {/* Action Card: Add to Timeline + Deep Links */}
      <div className="deeplink-action-card fade-in">
        <div className="card-header">
          <MapPin size={14} className="pin-icon" />
          <div className="pin-title-box">
            <span className="pin-target-name">{droppedPin.name}</span>
            <span className="pin-distance">Approx. 2.4 km • 12 mins by transport</span>
          </div>

          {/* ADD TO TIMELINE BUTTON */}
          <button className="add-to-timeline-btn" onClick={handleAddToTimelineClick} title="Add to Timeline">
            <CalendarPlus size={13} />
            <span>+ Add to Timeline</span>
          </button>
        </div>

        <div className="deeplink-buttons-grid">
          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="deeplink-btn google-maps"
          >
            <ExternalLink size={12} />
            <span>Google Maps</span>
          </a>

          <a
            href={kakaoMapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="deeplink-btn kakao-map"
          >
            <ExternalLink size={12} />
            <span>Kakao Map</span>
          </a>
        </div>
      </div>
    </div>
  );
}
