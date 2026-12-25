import { useState } from 'react';
import { ArrowLeft, Building2, CalendarDays, FileText, Flag, House, MoreHorizontal, Phone, Send, UserRound, X } from 'lucide-react';
import { ChatThread } from '../types';
import { getMatch } from '../data/matches';

export function ChatDetailScreen({
  thread,
  onBack,
  onSendMessage,
  onAction,
}: {
  thread: ChatThread;
  onBack: () => void;
  onSendMessage: (text: string) => void;
  onAction: (action: 'profile' | 'requestHome' | 'viewing' | 'documents' | 'sharePhone' | 'report') => void;
}) {
  const [menu, setMenu] = useState(false);
  const [draft, setDraft] = useState('');
  const match = getMatch(thread.matchId);
  if (!match) return null;

  // the other person is a tenant when you are the one with the place
  const iHavePlace = match.kind === 'tenant';
  const options = [
    iHavePlace
      ? { id: 'profile' as const, icon: UserRound, label: 'View profile' }
      : { id: 'profile' as const, icon: Building2, label: 'View request' },
    { id: 'viewing' as const, icon: CalendarDays, label: 'Plan a viewing' },
    iHavePlace
      ? { id: 'requestHome' as const, icon: House, label: 'My request' }
      : { id: 'documents' as const, icon: FileText, label: 'Share documents' },
    { id: 'sharePhone' as const, icon: Phone, label: 'Share your number' },
  ];

  const submit = () => {
    const text = draft.trim();
    if (!text) return;
    onSendMessage(text);
    setDraft('');
  };

  return (
    <main className="app-shell chat-detail-screen">
      <header className="chat-detail-header">
        <button className="back-link" onClick={onBack}>
          <ArrowLeft size={18} />
        </button>
        <div className="avatar">{match.name[0]}</div>
        <div className="chat-detail-identity">
          <strong>{match.name}</strong>
          <span>Online</span>
        </div>
        <button className="circle-button circle-button--light" aria-label="More options" onClick={() => setMenu(true)}>
          <MoreHorizontal size={18} />
        </button>
      </header>
      {menu && (
        <>
          <button className="settings-overlay" onClick={() => setMenu(false)} aria-label="Close menu" />
          <div className="chat-sheet" role="dialog" aria-label="Chat options">
            <div className="chat-sheet-head">
              <strong>Chat options</strong>
              <button onClick={() => setMenu(false)}>Hide <X size={18} /></button>
            </div>
            {options.map(({ id, icon: Icon, label }) => (
              <button className="chat-sheet-item" key={id} onClick={() => onAction(id)}><Icon size={22} strokeWidth={1.6} /> {label}</button>
            ))}
            <div className="chat-sheet-divider" />
            <button className="chat-sheet-item" onClick={() => onAction('report')}><Flag size={22} strokeWidth={1.6} /> Report or block</button>
          </div>
        </>
      )}
      <div className="chat-messages">
        {thread.messages.map((message) => (
          <div key={message.id} className={`chat-bubble-row ${message.from === 'me' ? 'chat-bubble-row--me' : ''}`}>
            <div className={`chat-bubble ${message.from === 'me' ? 'chat-bubble--me' : 'chat-bubble--them'}`}>
              <p>{message.text}</p>
              <span>{message.time}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="chat-input-bar">
        <input
          type="text"
          placeholder="Type a message..."
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => event.key === 'Enter' && submit()}
        />
        <button className="chat-send-button" onClick={submit} aria-label="Send message">
          <Send size={16} />
        </button>
      </div>
    </main>
  );
}
