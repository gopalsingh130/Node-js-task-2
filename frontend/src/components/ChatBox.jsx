import { useState } from "react";
import axios from "axios";
import Message from "./Message";

function ChatBox() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const sendMessage = async () => {
    if (!message) return;

    const userMessage = {
      sender: "user",
      text: message
    };

    setMessages((prev) => [...prev, userMessage]);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/chat",
        {
          message
        }
      );

      const botMessage = {
        sender: "bot",
        text: res.data.reply
      };

      setMessages((prev) => [...prev, botMessage]);

    } catch (err) {
      alert("Server Error");
    }

    setMessage("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <div style={{ minHeight: "300px" }}>
        {messages.map((msg, index) => (
          <Message
            key={index}
            text={msg.text}
            sender={msg.sender}
          />
        ))}
      </div>

      <input
        type="text"
        placeholder="Enter Message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button onClick={sendMessage}>
        Send
      </button>
    </div>
  );
}

export default ChatBox;