export default function ChatPanel({
  onClose,
  onOpenChat,
}) {
  return (
    <div className="chat-panel">
      <button
        className="chat-close"
        onClick={onClose}
      >
        ✕
      </button>

      <h3> HanIA</h3>

      <button
        className="chat-now-btn"
        onClick={onOpenChat}
      >
        Iniciar conversación
      </button>
    </div>
  );
}