'use client';
import { useState, useRef, useEffect } from 'react';

const BOSS_REPLIES = [
  'Thanks for your message! Could you share a bit about your most recent project?',
  'Sounds good. What salary range are you looking for?',
  'Impressive! Would you be available for a quick call this week?',
  'Great. Could you send over your resume so I can pass it to the team?',
  'Perfect — I will set up an interview. Looking forward to meeting you!',
];

function greetingFor(contact) {
  if (contact.jobTitle) {
    return `Hello! Thanks for your interest in the ${contact.jobTitle} position (${contact.jobSalary}). Feel free to ask me anything about the role or the team.`;
  }
  return 'Hello! Thanks for reaching out. How can I help you?';
}

export default function ChatClient({ seeded, openContact }) {
  const [conversations, setConversations] = useState(() => {
    const list = seeded.map((c, i) => ({ id: i + 1, ...c, replyCount: 0 }));
    if (openContact) {
      const existing = list.find((c) => c.contact.bossId === openContact.bossId);
      if (existing) {
        return list;
      }
      list.unshift({
        id: list.length + 1,
        contact: openContact,
        messages: [{ from: 'boss', text: greetingFor(openContact) }],
        replyCount: 0,
      });
    }
    return list;
  });
  const [activeId, setActiveId] = useState(() => {
    if (openContact) {
      const match = conversations.find(
        (c) => c.contact.bossId === openContact.bossId
      );
      if (match) return match.id;
    }
    return conversations[0]?.id ?? null;
  });
  const [draft, setDraft] = useState('');
  const bottomRef = useRef(null);

  const active = conversations.find((c) => c.id === activeId) ?? null;

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeId, active?.messages.length]);

  const appendMessage = (convId, message) => {
    setConversations((prev) =>
      prev.map((c) =>
        c.id === convId ? { ...c, messages: [...c.messages, message] } : c
      )
    );
  };

  const send = (text) => {
    const trimmed = text.trim();
    if (!trimmed || !active) return;
    const convId = active.id;
    appendMessage(convId, { from: 'me', text: trimmed });
    setDraft('');

    const replyIndex = Math.min(active.replyCount, BOSS_REPLIES.length - 1);
    setTimeout(() => {
      setConversations((prev) =>
        prev.map((c) =>
          c.id === convId
            ? {
                ...c,
                replyCount: c.replyCount + 1,
                messages: [
                  ...c.messages,
                  { from: 'boss', text: BOSS_REPLIES[replyIndex] },
                ],
              }
            : c
        )
      );
    }, 900);
  };

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-4">Messages</h1>
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden grid grid-cols-1 sm:grid-cols-[280px_1fr] h-[600px]">
        {/* Conversation list */}
        <aside className="border-b sm:border-b-0 sm:border-r border-gray-200 overflow-y-auto">
          {conversations.map((conv) => (
            <button
              key={conv.id}
              onClick={() => setActiveId(conv.id)}
              className={`w-full text-left px-4 py-3 flex gap-3 border-b border-gray-100 transition-colors ${
                conv.id === activeId ? 'bg-brand-light' : 'hover:bg-gray-50'
              }`}
            >
              <span className="w-10 h-10 rounded-full bg-brand-light text-brand-dark font-bold flex items-center justify-center shrink-0 border border-brand/20">
                {conv.contact.name[0]}
              </span>
              <span className="min-w-0">
                <span className="block font-semibold text-gray-900 text-sm truncate">
                  {conv.contact.name}
                  <span className="font-normal text-gray-400">
                    {' '}
                    · {conv.contact.company}
                  </span>
                </span>
                <span className="block text-xs text-gray-500 truncate mt-0.5">
                  {conv.messages[conv.messages.length - 1]?.text}
                </span>
              </span>
            </button>
          ))}
          {conversations.length === 0 && (
            <p className="text-sm text-gray-400 p-4">
              No conversations yet. Find a job and hit “Chat Now”.
            </p>
          )}
        </aside>

        {/* Message pane */}
        {active ? (
          <section className="flex flex-col min-h-0">
            <header className="px-4 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="font-semibold text-gray-900 truncate">
                  {active.contact.name}
                  <span className="font-normal text-gray-500 text-sm">
                    {' '}
                    · {active.contact.title} @ {active.contact.company}
                  </span>
                </p>
                <p className="text-xs text-brand-dark">● {active.contact.active}</p>
              </div>
              {active.contact.jobTitle && (
                <div className="text-right shrink-0">
                  <p className="text-xs text-gray-500">{active.contact.jobTitle}</p>
                  <p className="text-sm text-salary font-semibold">
                    {active.contact.jobSalary}
                  </p>
                </div>
              )}
            </header>

            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
              {active.messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.from === 'me' ? 'justify-end' : 'justify-start'}`}
                >
                  <p
                    className={`max-w-[75%] rounded-2xl px-4 py-2 text-sm leading-relaxed ${
                      msg.from === 'me'
                        ? 'bg-brand text-white rounded-br-sm'
                        : 'bg-white border border-gray-200 text-gray-800 rounded-bl-sm'
                    }`}
                  >
                    {msg.text}
                  </p>
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            <div className="border-t border-gray-200 p-3">
              <div className="flex gap-2 mb-2">
                {['Send resume', 'Exchange contact info', 'Request interview'].map(
                  (quick) => (
                    <button
                      key={quick}
                      onClick={() => send(`[${quick}] Hi, I'd like to ${quick.toLowerCase()}.`)}
                      className="text-xs border border-gray-200 text-gray-600 rounded-full px-3 py-1 hover:border-brand hover:text-brand-dark transition-colors"
                    >
                      {quick}
                    </button>
                  )
                )}
              </div>
              <div className="flex gap-2">
                <input
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && send(draft)}
                  placeholder={`Message ${active.contact.name}...`}
                  className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-brand"
                />
                <button
                  onClick={() => send(draft)}
                  className="bg-brand hover:bg-brand-dark text-white font-semibold text-sm rounded-lg px-5 transition-colors"
                >
                  Send
                </button>
              </div>
            </div>
          </section>
        ) : (
          <section className="flex items-center justify-center text-gray-400">
            Select a conversation to start chatting.
          </section>
        )}
      </div>
      <p className="text-xs text-gray-400 mt-3">
        Demo chat — boss replies are simulated locally and are not persisted.
      </p>
    </main>
  );
}
