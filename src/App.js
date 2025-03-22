import React from 'react';
import ChatWindow from './components/ChatWindow';
import './styles.css';

function App() {
  return (
    <div className="app">
      <h1 className="title">Gemini Powered Tutor</h1>
      <ChatWindow />
    </div>
  );
}

export default App;