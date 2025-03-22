import { motion } from 'framer-motion';
import React from 'react';

const MessageBubble = ({ message, sender }) => {
  return (
    <motion.div
      className={`message-bubble ${sender}`}
      initial={{ opacity: 0, x: sender === 'user' ? 50 : -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
    >
      {message}
    </motion.div>
  );
};

export default MessageBubble;