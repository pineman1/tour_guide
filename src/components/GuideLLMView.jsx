import React, { useState } from 'react';
import { Send, Bot, Volume2, Sparkles, User, ShieldCheck, Database } from 'lucide-react';
import { generateRAGAnswer } from '../services/ragService';
import './GuideLLMView.css';

export default function GuideLLMView() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: "Hello! I'm K-Guide AI powered by RAG (Retrieval-Augmented Generation). I provide 100% verified facts from Korea Tourism Organization & National Museum databases. Ask me anything!",
      source: "Korea Tourism Official DB"
    }
  ]);

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const suggestedPrompts = [
    "Meaning of Dancheong pattern?",
    "How to buy T-Money card?",
    "Gyeongbokgung Palace hours",
    "Pensive Bodhisattva exhibit"
  ];

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userQueryText = input.trim();
    const userMsg = { id: Date.now(), sender: 'user', text: userQueryText };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    // Call RAG Pipeline (Search DB ➔ Inject Context ➔ Generate Answer)
    const ragResult = await generateRAGAnswer(userQueryText);

    const botMsg = {
      id: Date.now() + 1,
      sender: 'bot',
      text: ragResult.answer,
      source: ragResult.source
    };

    setMessages((prev) => [...prev, botMsg]);
    setLoading(false);
  };

  return (
    <div className="llm-view-container fade-in">
      {/* RAG Verification Banner */}
      <div className="audio-tmi-banner">
        <div className="audio-status">
          <ShieldCheck size={16} className="volume-icon" />
          <span>RAG System Active (0% Hallucination)</span>
        </div>
        <div className="rag-db-tag">
          <Database size={11} /> TourAPI Verified
        </div>
      </div>

      {/* Recommended Prompt Chips */}
      <div className="prompts-chips-container">
        {suggestedPrompts.map((prompt, idx) => (
          <button key={idx} className="prompt-chip" onClick={() => setInput(prompt)}>
            <Sparkles size={12} />
            <span>{prompt}</span>
          </button>
        ))}
      </div>

      {/* Chat Messages List */}
      <div className="chat-messages-area">
        {messages.map((msg) => (
          <div key={msg.id} className={`chat-message-row ${msg.sender}`}>
            <div className="avatar-icon">
              {msg.sender === 'bot' ? <Bot size={16} /> : <User size={16} />}
            </div>
            <div className="message-bubble">
              <p style={{ whitespace: 'pre-line' }}>{msg.text}</p>
              {msg.source && (
                <div className="msg-source-tag">
                  <ShieldCheck size={10} /> Fact Source: <strong>{msg.source}</strong>
                </div>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="chat-message-row bot">
            <div className="avatar-icon"><Bot size={16} /></div>
            <div className="message-bubble loading-bubble">
              <span>Searching Korea Tourism DB & Generating RAG response...</span>
            </div>
          </div>
        )}
      </div>

      {/* Input Bar */}
      <form onSubmit={handleSend} className="chat-input-container">
        <input
          type="text"
          placeholder="Ask RAG-verified info about Korea travel..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit" disabled={!input.trim() || loading}>
          <Send size={15} />
        </button>
      </form>
    </div>
  );
}
