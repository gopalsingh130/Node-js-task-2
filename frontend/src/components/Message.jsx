function Message({ text, sender }) {
  return (
    <div
      style={{
        textAlign: sender === "user" ? "right" : "left",
        margin: "10px"
      }}
    >
      <span
        style={{
          background: sender === "user" ? "#4caf50" : "#2196f3",
          color: "white",
          padding: "10px",
          borderRadius: "10px",
          display: "inline-block"
        }}
      >
        {text}
      </span>
    </div>
  );
}

export default Message;