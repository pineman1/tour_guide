import React, { useState } from 'react';
import { Heart, Plus, ShoppingBag, Sparkles, Check, Edit2, Trash2, Save, X } from 'lucide-react';
import './Wishlist.css';

export default function Wishlist() {
  const [items, setItems] = useState([
    { id: 1, text: 'Try Dancheong traditional pattern painting', type: 'Do', checked: false },
    { id: 2, text: 'Buy NFC Tour Keyring at souvenir shop', type: 'Buy', checked: true },
    { id: 3, text: 'Taste Myeongdong K-Street Food', type: 'Do', checked: false }
  ]);

  const [inputVal, setInputVal] = useState('');
  const [inputType, setInputType] = useState('Do'); // 'Do' or 'Buy'

  // Edit State Tracking
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');

  // Toggle Check Completed
  const toggleCheck = (id) => {
    setItems(items.map(item => item.id === id ? { ...item, checked: !item.checked } : item));
  };

  // Add New Item
  const handleAdd = (e) => {
    e.preventDefault();
    if (!inputVal.trim()) return;
    const newItem = {
      id: Date.now(),
      text: inputVal.trim(),
      type: inputType,
      checked: false
    };
    setItems([...items, newItem]);
    setInputVal('');
  };

  // Start Editing Item
  const startEdit = (item, e) => {
    e.stopPropagation();
    setEditingId(item.id);
    setEditText(item.text);
  };

  // Save Edit
  const saveEdit = (id, e) => {
    e.stopPropagation();
    if (!editText.trim()) return;
    setItems(items.map(item => item.id === id ? { ...item, text: editText.trim() } : item));
    setEditingId(null);
  };

  // Cancel Edit
  const cancelEdit = (e) => {
    e.stopPropagation();
    setEditingId(null);
  };

  // Delete Item
  const deleteItem = (id, e) => {
    e.stopPropagation();
    setItems(items.filter(item => item.id !== id));
  };

  return (
    <div className="wishlist-container">
      <div className="wishlist-header">
        <Heart size={15} className="header-icon" />
        <h3>My Korea Wishlist</h3>
        <span className="items-count-tag">{items.length} items</span>
      </div>
      <p className="wishlist-desc">Things I want to do & buy on this trip</p>

      {/* Add New Item Form */}
      <form onSubmit={handleAdd} className="wishlist-input-form">
        <div className="input-row">
          <input
            type="text"
            placeholder="+ Add item to do or buy..."
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
          />
          <select
            value={inputType}
            onChange={(e) => setInputType(e.target.value)}
            className="type-select"
          >
            <option value="Do">✨ Do</option>
            <option value="Buy">🛍️ Buy</option>
          </select>
          <button type="submit" className="add-btn" title="Add Wishlist Item">
            <Plus size={15} />
          </button>
        </div>
      </form>

      {/* Items List */}
      <div className="wishlist-items-list">
        {items.map((item) => {
          const isEditing = editingId === item.id;

          return (
            <div
              key={item.id}
              className={`wishlist-card ${item.checked ? 'completed' : ''} ${isEditing ? 'editing-mode' : ''}`}
              onClick={() => !isEditing && toggleCheck(item.id)}
            >
              <div className={`checkbox-circle ${item.checked ? 'checked' : ''}`}>
                {item.checked && <Check size={11} />}
              </div>

              {/* Inline Edit View vs Normal Display View */}
              {isEditing ? (
                <div className="inline-edit-box" onClick={(e) => e.stopPropagation()}>
                  <input
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    autoFocus
                  />
                  <button className="icon-action-btn save" onClick={(e) => saveEdit(item.id, e)} title="Save">
                    <Save size={13} />
                  </button>
                  <button className="icon-action-btn cancel" onClick={cancelEdit} title="Cancel">
                    <X size={13} />
                  </button>
                </div>
              ) : (
                <>
                  <div className="card-info">
                    <span className="card-text">{item.text}</span>
                    <span className={`card-type-badge ${item.type.toLowerCase()}`}>
                      {item.type === 'Buy' ? <ShoppingBag size={10} /> : <Sparkles size={10} />}
                      {item.type}
                    </span>
                  </div>

                  {/* Actions: Edit & Delete */}
                  <div className="card-action-buttons">
                    <button className="icon-action-btn edit" onClick={(e) => startEdit(item, e)} title="Edit Text">
                      <Edit2 size={12} />
                    </button>
                    <button className="icon-action-btn delete" onClick={(e) => deleteItem(item.id, e)} title="Delete Item">
                      <Trash2 size={12} />
                    </button>
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
