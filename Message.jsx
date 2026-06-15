function Message({ role, user, message }) {
    return (
      <div>
        <span>[{role}]</span> <strong>{user}:</strong> {message}
      </div>
    );
  }
  
  export default Message;
