import { useState, useEffect, useRef } from 'react';
import './App.css'; // Your new, enhanced styles

function App() {
  // State for messages, user input, session ID, and loading status
  const [messages, setMessages] = useState([
    { text: "Hey there! I'm Nexus, ready to help! What's your question? 🚀", sender: 'bot' }
  ]);
  const [input, setInput] = useState('');
  const [sessionId, setSessionId] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Ref for the chat box to enable auto-scrolling
  const chatBoxRef = useRef(null);

  // IMPORTANT: You've already set your n8n Production Webhook URL
  const N8N_WEBHOOK_URL = "http://localhost:5678/webhook/804272e0-4eb0-4a2a-b1a1-0a1e93be02b1";

  // Effect to manage the session ID on first load
  useEffect(() => {
    let storedSessionId = localStorage.getItem('chatSessionId');
    if (!storedSessionId) {
      storedSessionId = Date.now().toString(36) + Math.random().toString(36).substring(2);
      localStorage.setItem('chatSessionId', storedSessionId);
    }
    setSessionId(storedSessionId);
  }, []);

  // Effect to scroll to the bottom when new messages are added
  useEffect(() => {
    if (chatBoxRef.current) {
      chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSendMessage = async () => {
    if (input.trim() === '' || isLoading) return;

    // Add user's message to the chat
    const userMessage = { text: input, sender: 'user' };
    setMessages(prevMessages => [...prevMessages, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      // Send the message to the n8n workflow
      const response = await fetch(N8N_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId, query: userMessage.text }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const botResponseData = await response.json();
      const botMessage = { text: botResponseData[0].final_response, sender: 'bot' };

      // Add the bot's response to the chat
      setMessages(prevMessages => [...prevMessages, botMessage]);

    } catch (error) {
      console.error("Failed to send message:", error);
      const errorMessage = { text: 'Oops! I had a little trouble connecting. Please try again.', sender: 'bot' };
      setMessages(prevMessages => [...prevMessages, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (event) => {
    if (event.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <div className="chat-container">
      <div className="chat-header">Chat with Nexus 🧠</div>
      <div className="chat-box" ref={chatBoxRef}>
        {messages.map((msg, index) => (
          <div key={index} className={`message ${msg.sender}-message`}>
            {msg.text}
          </div>
        ))}
        {/* --- THIS IS THE MODIFIED PART --- */}
        {isLoading && (
          <div className="message bot-message thinking">
            <span>.</span>
            <span>.</span>
            <span>.</span>
          </div>
        )}
      </div>
      <div className="input-container">
        <input
          type="text"
          id="user-input"
          placeholder="Type a message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          disabled={isLoading}
        />
        <button id="send-btn" onClick={handleSendMessage} disabled={isLoading}>➤</button>
      </div>
    </div>
  );
}

export default App;