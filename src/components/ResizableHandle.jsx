import React from 'react';
import { GripHorizontal } from 'lucide-react';
import './ResizableHandle.css';

export default function ResizableHandle({ onDrag, isDragging }) {
  const handleMouseDown = (e) => {
    e.preventDefault();
    const startY = e.clientY || (e.touches && e.touches[0].clientY);

    const onMove = (moveEvent) => {
      const currentY = moveEvent.clientY || (moveEvent.touches && moveEvent.touches[0].clientY);
      const deltaY = currentY - startY;
      onDrag(deltaY);
    };

    const onEnd = () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onEnd);
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('touchend', onEnd);
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onEnd);
    window.addEventListener('touchmove', onMove);
    window.addEventListener('touchend', onEnd);
  };

  return (
    <div
      className={`resizable-handle-bar ${isDragging ? 'dragging' : ''}`}
      onMouseDown={handleMouseDown}
      onTouchStart={handleMouseDown}
      title="Drag up/down to resize map & sheet view"
    >
      <div className="handle-pill"></div>
      <span className="handle-label">
        <GripHorizontal size={14} /> Slide Height
      </span>
    </div>
  );
}
