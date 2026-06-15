// Komponent för att hantera att skicka meddelanden och announcments
import {useState} from 'react';
import connection from "./signalr";
function MessageInput() {
  const[role, setRole] = useState("student");
  const[user, setUser] = useState("");
  const [message, setMessage] = useState("");
  const [announcement, setAnnouncement] = useState("");
  console.log("role:", role);

  const sendMessage = async() => {
    if (message.trim() !== "" && user.trim() !== "") {
      try{
        await connection.invoke("SendMessage", role, user, message);
        setMessage("");
      }
      catch(err){
        console.error("Error sending message:", err);
      }
    }
  };
  const sendAnnouncement = async () => {
    if (announcement.trim() !== "") {
      try {
        await connection.invoke("SendAnnouncement", announcement);
        setAnnouncement("");
      } catch (err) {
        console.error("Error sending announcement:", err);
      }
    }
  };

  return (
    <div>
      <div>
      <select 
        value={role} 
        onChange={(e) => setRole(e.target.value)}
      >
        <option value="student">Student</option>
        <option value="teacher">Teacher</option>
      </select>
        
      <input 
        type="text" 
        value={user}
        onChange={(e) => setUser(e.target.value)} 
      />
      <input
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder='Type your message here...'
      />
    <button onClick={sendMessage}>Send</button>

      </div>
      <div>
        {role === "teacher" &&  
        <div>
          <h3>Announcement</h3>

          <input
            placeholder="Write announcement..."
            value={announcement}
            onChange={(e) => setAnnouncement(e.target.value)}
          />

          <button onClick={sendAnnouncement}>Send</button>
        </div>}

      </div>

    </div>
  );
}
export default MessageInput;
