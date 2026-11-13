import { useState } from 'react';
import ChatPanel from './ChatPanel.jsx';
import ChatWindow from './ChatWindow.jsx';

export default function ChatLauncher() {
  const [panelOpen, setPanelOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <>
      {!panelOpen && !chatOpen && (
        <button
          className="chat-launcher"
          onClick={() => setPanelOpen(true)}
        >
           Chat
        </button>
      )}

      {panelOpen && (
        <ChatPanel
          onClose={() => setPanelOpen(false)}
          onOpenChat={() => {
            setPanelOpen(false);
            setChatOpen(true);
          }}
        />
      )}

      {chatOpen && (
        <ChatWindow
          onClose={() => setChatOpen(false)}
        />
      )}
    </>
  );
}