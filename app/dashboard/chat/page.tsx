'use client';

import { useState } from 'react';

export default function ChatPage() {
  const [messages, setMessages] = useState([
    { id: 1, sender: 'Dr. Sarah Wilson', text: 'Hello! How are you feeling today?', time: '10:00 AM', isMe: false },
    { id: 2, sender: 'Me', text: 'Hi Doctor, I am feeling much better, thanks!', time: '10:05 AM', isMe: true },
    { id: 3, sender: 'Dr. Sarah Wilson', text: 'That is great to hear. Are you still taking the medication?', time: '10:06 AM', isMe: false },
  ]);
  const [newMessage, setNewMessage] = useState('');

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    setMessages([
      ...messages,
      {
        id: messages.length + 1,
        sender: 'Me',
        text: newMessage,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isMe: true,
      },
    ]);
    setNewMessage('');
  };

  return (
    <div className="flex h-[calc(100vh-8rem)] flex-col rounded-xl bg-white shadow-sm">
      <div className="border-b border-gray-100 p-4">
        <h2 className="text-lg font-bold text-gray-800">Chat with Dr. Sarah Wilson</h2>
        <p className="text-sm text-green-600">● Online</p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[70%] rounded-2xl px-4 py-2 ${
                msg.isMe
                  ? 'bg-indigo-600 text-white rounded-br-none'
                  : 'bg-gray-100 text-gray-800 rounded-bl-none'
              }`}
            >
              <p>{msg.text}</p>
              <p className={`mt-1 text-xs ${msg.isMe ? 'text-indigo-200' : 'text-gray-500'}`}>
                {msg.time}
              </p>
            </div>
          </div>
        ))}
      </div>

      <form onSubmit={handleSendMessage} className="border-t border-gray-100 p-4">
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Type your message..."
            className="flex-1 rounded-lg border border-gray-200 px-4 py-2 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
          />
          <button
            type="submit"
            className="rounded-lg bg-indigo-600 px-6 py-2 font-medium text-white transition-colors hover:bg-indigo-700"
          >
            Send
          </button>
        </div>
      </form>
    </div>
  );
}
