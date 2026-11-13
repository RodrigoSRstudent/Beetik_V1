export default function ChatBubble({
  message,
  sender = 'bot',
}) {
  return (
    <div
      className={`chat-bubble ${sender}`}
    >
      {message}
    </div>
  );
}

