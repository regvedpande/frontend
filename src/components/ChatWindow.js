import { motion } from 'framer-motion';
import React, { useState } from 'react';
import InputForm from './InputForm';
import MessageBubble from './MessageBubble';

const ChatWindow = () => {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (question) => {
    if (!question.trim()) return;

    setIsLoading(true);
    try {
      const response = await fetch('http://localhost:3003/api/ask/', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ question }),
    });
        const data = await response.json();
        
        if (response.ok) {
            setMessages(prev => [...prev, 
                { id: Date.now(), text: question, sender: 'user' },
                { id: Date.now() + 1, text: data.answer, sender: 'tutor' }
            ]);
        } else {
            console.error('Backend error:', response.status, data);
            setMessages(prev => [...prev,
                { id: Date.now(), text: question, sender: 'user' },
                { id: Date.now() + 1, text: data.error || 'Sorry, something went wrong!', sender: 'tutor' }
            ]);
        }
    } catch (error) {
        console.error('Network error:', error.message);
        setMessages(prev => [...prev,
            { id: Date.now(), text: question, sender: 'user' },
            { id: Date.now() + 1, text: 'Failed to connect to the server: ' + error.message, sender: 'tutor' }
        ]);
    } finally {
        setIsLoading(false);
    }
};

  return (
    <motion.div 
      className="chat-window"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="messages">
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg.text} sender={msg.sender} />
        ))}
        {isLoading && <MessageBubble message="Thinking..." sender="tutor" />}
      </div>
      <InputForm onSubmit={handleSubmit} disabled={isLoading} />
    </motion.div>
  );
};

export default ChatWindow;