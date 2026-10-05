'use client'

import React, { useState, useEffect, useRef } from 'react';
import { Send, Paperclip, Smile, MessageSquare, ArrowUpRight } from 'lucide-react';
import { useAppSelector } from '@/lib/store/hooks';
import { Message } from '@/types';

/**
 * ChatWidget Component
 * Seeds initial messages from Redux, then manages all new messages via local state.
 * Supports: send message (text input + enter/click), auto-scroll to latest.
 */
export default function ChatWidget() {
  const reduxChat = useAppSelector((s) => s.dashboard.activeProfile.chat);
  const activeProfile = useAppSelector((s) => s.dashboard.activeProfile);
  const selectedId = useAppSelector((s) => s.dashboard.selectedId);

  // Local mutable copy — reseeds when the active profile changes
  const [messages, setMessages] = useState<Message[]>(reduxChat.messages);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Reseed messages when a different contact is selected
  useEffect(() => {
    setMessages(reduxChat.messages);
    setInputValue('');
  }, [selectedId, reduxChat]);

  // Auto-scroll to the bottom when new messages are added
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = () => {
    const text = inputValue.trim();
    if (!text) return;

    const now = new Date();
    const timeStr = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });

    const newMsg: Message = {
      id: `local-${Date.now()}`,
      text,
      time: timeStr,
      sender: 'me',
      avatar: activeProfile.avatar,
    };

    setMessages((prev) => [...prev, newMsg]);
    setInputValue('');
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <section className="bg-primary rounded-lg m-1 p-6 shadow-sm border border-slate-100 flex flex-col flex-1 relative">
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-3 text-slate-800">
          <MessageSquare size={20} strokeWidth={2.5} />
          <h3 className="font-semibold text-slate-800 tracking-wide text-lg">Chat</h3>
          {messages.length > 0 && (
            <span className="bg-slate-100 text-slate-500 text-[10px] font-bold px-2 py-0.5 rounded-lg">
              {messages.length}
            </span>
          )}
        </div>
        <button className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition-colors cursor-pointer">
          <ArrowUpRight size={16} className="text-slate-600" />
        </button>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto space-y-3 flex flex-col mb-4 pr-2 min-h-0">
        {messages.length === 0 && (
          <p className="text-sm text-slate-400 italic text-center py-8">No messages yet. Start a conversation!</p>
        )}
        {messages.map((msg) => {
          const isMe = msg.sender === 'me';
          return (
            <div
              key={msg.id}
              className={`flex flex-col w-full animate-in fade-in slide-in-from-bottom-2 duration-200 ${isMe ? 'items-end' : 'items-start'
                }`}
            >
              <div className={`text-sm font-medium p-4 max-w-[85%] leading-snug ${isMe
                ? 'bg-crm-yellow/30 text-slate-800 rounded-t-[1.5rem] rounded-bl-[1.5rem] rounded-br-sm'
                : 'bg-[#f8f9f6] text-slate-800 rounded-t-[1.5rem] rounded-br-[1.5rem] rounded-bl-sm'
                }`}>
                {msg.text}
              </div>
              <div className={`flex items-center gap-2 mt-1.5 ${isMe ? '' : 'flex-row-reverse'}`}>
                <span className="text-[10px] text-slate-400 font-medium">{msg.time}</span>
                <img src={msg.avatar} alt={msg.sender} className="w-5 h-5 rounded-lg border border-white shadow-sm" />
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="relative mt-2">
        <input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type something..."
          className="w-full bg-[#f8f9f6] rounded-lg py-4 pl-6 pr-28 text-sm font-medium text-slate-800 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-crm-yellow/50 transition-all"
        />
        <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-1">
          <button className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-200 transition-colors cursor-pointer">
            <Paperclip size={18} />
          </button>
          <button
            onClick={sendMessage}
            disabled={!inputValue.trim()}
            className={`w-9 h-9 rounded-lg flex items-center justify-center shadow-sm transition-all cursor-pointer ${inputValue.trim()
              ? 'bg-crm-yellow text-slate-800 hover:brightness-95'
              : 'bg-slate-100 text-slate-400'
              }`}
            aria-label="Send message"
          >
            <Send size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
