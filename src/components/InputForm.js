import React, { useState } from 'react';

const InputForm = ({ onSubmit, disabled = false }) => {
  const [question, setQuestion] = useState('');
  const handleSubmit = (event) => {
    event.preventDefault();
    if (disabled || !question.trim()) return;
    onSubmit(question.trim());
    setQuestion('');
  };
  return (
    <form onSubmit={handleSubmit} className="input-form">
      <input type="text" value={question} onChange={event => setQuestion(event.target.value)} placeholder="Ask a question…" aria-label="Your question" className="input-field" maxLength={2000} required disabled={disabled} />
      <button type="submit" className="submit-btn" disabled={disabled || !question.trim()}>Send</button>
    </form>
  );
};

export default InputForm;
