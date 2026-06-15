// Komponent för att skapa chattrutorna
import { useEffect, useState } from "react";
import connection from "./signalr";
import MessageInput from "./MessageInput";
import Message from "./Message";
import Announcement from "./Announcement";


function ChatWindow() {
  const [messages, setMessages] = useState([]);
  const [announcement, setAnnouncement] = useState([]);
  
  useEffect(() => {
    const startConnection = async () => {
      try {
        if (connection.state === "Disconnected") {
          await connection.start();
          console.log("SignalR Connected.");
        }
      } catch (err) {
        console.error("Connection failed:", err);
      }
    };

    startConnection();

    connection.on("ReceiveMessage", (role, user, message) => {
      setMessages(prev => {
        const updatedMessages = [...prev, { role, user, message }];
        return updatedMessages.slice(-5);
      });
    });
    connection.on("ReceiveAnnouncement", (announcement) => {
    
      setAnnouncement(prev => [...prev, announcement]);
    });

    return () => {
      connection.off("ReceiveMessage");
      connection.off("ReceiveAnnouncement");
    };
  }, []);

  return (
  
    <div>
    <div>
      <h3>Announcements</h3>

      {announcement.map((a, i) => (
        <div key={i}> {a}</div>
      ))}
    </div>

      <h2>Chat</h2>

      <div>
        {messages.map((msg, i) => (
        
          <Message key={i} role={msg.role} user={msg.user} message={msg.message}/>
        ))}
      </div>

      <MessageInput />
    </div>
  );
}

export default ChatWindow;
