import ChatBubble from './ChatBubble.jsx';

export default function ChatWindow({
  onClose,
}) {
  return (
    <div className="chat-window">
      <div className="chat-header">
        <span>HanIA Chatbot</span>

        <button onClick={onClose}>
          ✕
        </button>
      </div>

      <div className="chat-messages">
        <ChatBubble
            sender="bot"
            message="Hola, soy HanIA Chatbot. ¿Cómo puedo ayudarte hoy?"
        />
      </div>

      <div className="chat-input">
        <input
          placeholder="Escribe tu mensaje..."
          disabled
        />

        <button disabled>
          Enviar
        </button>
      </div>
    </div>
  );
}
