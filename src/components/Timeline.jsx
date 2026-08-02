import React, { useState } from 'react';
import { Clock, CheckCircle2, Circle, MapPin, Plus, Edit2, Trash2, Save, X } from 'lucide-react';
import './Timeline.css';

export default function Timeline() {
  const [scheduleItems, setScheduleItems] = useState([
    { id: 1, time: '09:30 AM', title: 'Incheon Airport Entry', location: 'Terminal 1, ICN', status: 'completed' },
    { id: 2, time: '11:00 AM', title: 'Buy T-Money Card', location: 'CU Convenience Store B1', status: 'completed' },
    { id: 3, time: '01:30 PM', title: 'National Museum of Korea', location: 'Main Exhibition Hall', status: 'active', tag: 'AR Ready' }
  ]);

  // Form Add Inputs State
  const [timeInput, setTimeInput] = useState('04:30 PM');
  const [titleInput, setTitleInput] = useState('');
  const [locationInput, setLocationInput] = useState('');

  // Inline Edit State
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editTime, setEditTime] = useState('');

  // Add New Timeline Item
  const handleAddSchedule = (e) => {
    e.preventDefault();
    if (!titleInput.trim()) return;

    const newItem = {
      id: Date.now(),
      time: timeInput.trim() || '12:00 PM',
      title: titleInput.trim(),
      location: locationInput.trim() || 'Seoul Spot',
      status: 'upcoming'
    };

    setScheduleItems([...scheduleItems, newItem]);
    setTitleInput('');
    setLocationInput('');
  };

  // Start Edit
  const startEdit = (item) => {
    setEditingId(item.id);
    setEditTitle(item.title);
    setEditTime(item.time);
  };

  // Save Edit
  const saveEdit = (id) => {
    if (!editTitle.trim()) return;
    setScheduleItems(
      scheduleItems.map((item) =>
        item.id === id ? { ...item, title: editTitle.trim(), time: editTime.trim() } : item
      )
    );
    setEditingId(null);
  };

  // Delete Schedule
  const deleteSchedule = (id) => {
    setScheduleItems(scheduleItems.filter((item) => item.id !== id));
  };

  return (
    <div className="timeline-container">
      {/* Timeline Header */}
      <div className="timeline-header">
        <Clock size={15} className="header-icon" />
        <h3>Time Line</h3>
        <span className="count-badge">{scheduleItems.length} spots</span>
      </div>

      {/* Add New Schedule Form */}
      <form onSubmit={handleAddSchedule} className="timeline-add-form">
        <div className="form-input-row">
          <input
            type="text"
            placeholder="04:30 PM"
            value={timeInput}
            onChange={(e) => setTimeInput(e.target.value)}
            className="time-input"
          />
          <input
            type="text"
            placeholder="+ Add title..."
            value={titleInput}
            onChange={(e) => setTitleInput(e.target.value)}
            className="title-input"
          />
        </div>
        <div className="form-input-row">
          <input
            type="text"
            placeholder="Location..."
            value={locationInput}
            onChange={(e) => setLocationInput(e.target.value)}
            className="location-input"
          />
          <button type="submit" className="add-schedule-btn" title="Add to Timeline">
            <Plus size={16} />
          </button>
        </div>
      </form>

      {/* Timeline List */}
      <div className="timeline-list">
        {scheduleItems.map((item, index) => {
          const isEditing = editingId === item.id;

          return (
            <div key={item.id} className={`timeline-item ${item.status}`}>
              <div className="timeline-left-node">
                {item.status === 'completed' ? (
                  <CheckCircle2 size={16} className="node-icon completed" />
                ) : item.status === 'active' ? (
                  <div className="node-icon active-ping"></div>
                ) : (
                  <Circle size={14} className="node-icon upcoming" />
                )}
                {index < scheduleItems.length - 1 && <div className="node-line"></div>}
              </div>

              {/* Inline Edit View vs Normal Display View */}
              {isEditing ? (
                <div className="timeline-edit-box">
                  <input
                    type="text"
                    value={editTime}
                    onChange={(e) => setEditTime(e.target.value)}
                    className="edit-time-field"
                  />
                  <input
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="edit-title-field"
                    autoFocus
                  />
                  <button className="icon-btn save" onClick={() => saveEdit(item.id)} title="Save">
                    <Save size={12} />
                  </button>
                  <button className="icon-btn cancel" onClick={() => setEditingId(null)} title="Cancel">
                    <X size={12} />
                  </button>
                </div>
              ) : (
                <div className="timeline-content">
                  <div className="timeline-content-top">
                    <span className="timeline-time">{item.time}</span>
                    <div className="timeline-action-btns">
                      <button className="icon-btn edit" onClick={() => startEdit(item)} title="Edit Schedule">
                        <Edit2 size={11} />
                      </button>
                      <button className="icon-btn delete" onClick={() => deleteSchedule(item.id)} title="Delete Schedule">
                        <Trash2 size={11} />
                      </button>
                    </div>
                  </div>
                  <h4 className="timeline-title">{item.title}</h4>
                  <p className="timeline-location">
                    <MapPin size={11} /> {item.location}
                  </p>
                  {item.tag && <span className="timeline-tag">{item.tag}</span>}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
