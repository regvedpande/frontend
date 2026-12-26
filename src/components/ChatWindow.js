import { motion } from 'framer-motion';
import React, { useEffect, useRef, useState } from 'react';
import InputForm from './InputForm';
import MessageBubble from './MessageBubble';

const API_URL = process.env.REACT_APP_TUTOR_API_URL || 'http://localhost:3003/api/ask/';

const ChatWindow = () => {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const active = useRef(false);
  const nextId = useRef(0);
  const end = useRef(null);

  useEffect(() => {
    end.current?.scrollIntoView({ block: 'nearest' });
  }, [messages, isLoading]);

  const append = (text, sender) => {
    const message = { id: ++nextId.current, text, sender };
    setMessages(previous => [...previous, message]);
  };

  const handleSubmit = async (question) => {
    const text = question.trim();
    if (!text || active.current) return;
    active.current = true;
    setIsLoading(true);
    append(text, 'user');
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 30000);
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: text }),
        signal: controller.signal,
      });
      if (!response.ok) throw new Error('Request failed');
      const data = await response.json();
      if (typeof data.answer !== 'string' || !data.answer.trim()) throw new Error('Invalid response');
      append(data.answer, 'tutor');
    } catch {
      append('The tutor service could not respond. Check the API connection and try again.', 'tutor');
    } finally {
      clearTimeout(timer);
      active.current = false;
      setIsLoading(false);
    }
  };

  return (
    <motion.div className="chat-window" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="messages" role="log" aria-live="polite" aria-label="Conversation">
        {!messages.length && <div className="empty"><h2>What are you curious about?</h2><p>Ask a question to start a conversation with your tutor.</p></div>}
        {messages.map(msg => <MessageBubble key={msg.id} message={msg.text} sender={msg.sender} />)}
        {isLoading && <div role="status" className="thinking">Generating a response…</div>}
        <div ref={end} />
      </div>
      <InputForm onSubmit={handleSubmit} disabled={isLoading} />
      <p className="note">AI responses can contain errors. Verify important information.</p>
    </motion.div>
  );
};

export default ChatWindow;
