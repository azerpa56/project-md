// app/edit-create/components/AiAssistant.js
import React, { useState } from 'react';
import styles from './AiAssistant.module.css';

const AiAssistant = () => {
  const [inputText, setInputText] = useState('');
  const [aiResponse, setAiResponse] = useState('');

  const handleInputChange = (e) => {
    setInputText(e.target.value);
  };

  const handleSendToAI = async () => {
    // In a real application, you would send 'inputText' to your AI backend
    console.log('Sending to AI:', inputText);
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate AI response
    setAiResponse(`AI response for: "${inputText}"`);
  };

  return (
    <div className={styles.aiAssistant}>
      <h3>AI Assistant</h3>
      <textarea
        value={inputText}
        onChange={handleInputChange}
        placeholder="Ask the AI..."
        className={styles.aiInput}
      />
      <button onClick={handleSendToAI} className={styles.aiButton}>Send</button>
      {aiResponse && <div className={styles.aiResponse}>{aiResponse}</div>}
    </div>
  );
};

export default AiAssistant;