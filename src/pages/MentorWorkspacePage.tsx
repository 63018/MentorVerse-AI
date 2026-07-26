import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  Bot,
  Send,
  Mic,
  MicOff,
  Sparkles,
  User,
  ArrowRight,
  Brain,
  Lightbulb,
  HelpCircle,
  Code,
  Check
} from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { MobileNav } from '../components/MobileNav';
import { ApiService } from '../services/api';
import { StorageService } from '../services/storage';
import { ChatMessage, UserProgress } from '../types';

export const MentorWorkspacePage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const topicParam = searchParams.get('topic') || '';

  const [messages, setMessages] = useState<ChatMessage[]>(StorageService.getChatHistory());
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [progress, setProgress] = useState<UserProgress>(StorageService.getProgress());
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const profile = StorageService.getProfile();
  const currentDream = profile?.dream || 'Mastery Journey';
  const lessonContext = topicParam || 'General Guidance & Mentorship';

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isSending]);

  const handleSend = async (messageText = input) => {
    if (!messageText.trim() || isSending) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: messageText,
      timestamp: new Date().toISOString()
    };

    const newHistory = [...messages, userMsg];
    setMessages(newHistory);
    StorageService.saveChatHistory(newHistory);
    setInput('');
    setIsSending(true);

    try {
      const response = await ApiService.chatMentor({
        dream: currentDream,
        lessonContext,
        chatHistory: newHistory,
        userMessage: messageText
      });

      const mentorMsg: ChatMessage = {
        id: `msg-mentor-${Date.now()}`,
        sender: 'mentor',
        text: response.text,
        timestamp: new Date().toISOString(),
        suggestedPrompts: response.suggestedPrompts
      };

      const updatedHistory = [...newHistory, mentorMsg];
      setMessages(updatedHistory);
      StorageService.saveChatHistory(updatedHistory);
    } catch (e) {
      console.error('Failed to send message to AI mentor:', e);
    } finally {
      setIsSending(false);
    }
  };

  const handleVoiceToggle = () => {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      alert('Voice dictation is supported in Chrome/Edge browsers.');
      return;
    }

    if (isListening) {
      setIsListening(false);
      return;
    }

    try {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;

      recognition.onstart = () => setIsListening(true);
      recognition.onresult = (e: any) => {
        const transcript = e.results[0][0].transcript;
        setInput(transcript);
        setIsListening(false);
      };
      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);

      recognition.start();
    } catch (e) {
      console.error('Speech recognition error:', e);
      setIsListening(false);
    }
  };

  const quickActionChips = [
    'Explain Simply',
    'Give Real World Example',
    'Explain Like I\'m 10',
    'Generate 3-Min Quiz',
    'How to apply in real project?'
  ];

  return (
    <div id="mentor-workspace-page" className="min-h-screen bg-[#050505] text-slate-100 flex flex-col justify-between pb-20 md:pb-0">
      <Navbar progress={progress} />

      {/* Mentor Workspace Canvas */}
      <main className="max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-6 flex-1 flex flex-col space-y-4 my-auto">
        {/* Top Context Header Card */}
        <div className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-[#0a0a0a] border border-white/5 shadow-inner flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20 shrink-0">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-sm text-white">
                AI Mentor Workspace
              </h2>
              <p className="text-xs text-white/40">
                Dream: <strong className="text-indigo-400 font-medium">{currentDream}</strong> • Context: {lessonContext}
              </p>
            </div>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold shrink-0">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Active Session</span>
          </div>
        </div>

        {/* Messages Stream Container */}
        <div className="flex-1 bg-[#0a0a0a] border border-white/5 rounded-[32px] p-4 sm:p-6 overflow-y-auto max-h-[58vh] min-h-[350px] space-y-6 shadow-inner">
          {messages.map((msg) => {
            const isMentor = msg.sender === 'mentor';
            return (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-3xl ${isMentor ? 'items-start' : 'items-end flex-row-reverse ml-auto'}`}
              >
                {/* Avatar */}
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                    isMentor
                      ? 'bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-md shadow-indigo-500/20'
                      : 'bg-[#1a1a1a] border border-white/10 text-white'
                  }`}
                >
                  {isMentor ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                </div>

                {/* Message Bubble */}
                <div
                  className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed space-y-2 ${
                    isMentor
                      ? 'bg-white/5 text-white border border-white/10 rounded-tl-sm'
                      : 'bg-indigo-500 text-white rounded-tr-sm shadow-lg shadow-indigo-500/30'
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.text}</p>

                  {/* Mentor Follow-up Suggested Prompts */}
                  {isMentor && msg.suggestedPrompts && msg.suggestedPrompts.length > 0 && (
                    <div className="pt-3 border-t border-white/10 space-y-1.5">
                      <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest block">
                        Suggested Follow-ups
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {msg.suggestedPrompts.map((prompt, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleSend(prompt)}
                            className="px-2.5 py-1 rounded-lg bg-indigo-500/10 border border-indigo-500/20 hover:bg-indigo-500/20 text-indigo-300 text-xs transition-colors"
                          >
                            {prompt}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {/* Typing Indicator */}
          {isSending && (
            <div className="flex items-center gap-2 text-indigo-400 text-xs font-medium p-2">
              <Sparkles className="w-4 h-4 animate-spin" />
              <span>AI Mentor is crafting response...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Action Chips Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {quickActionChips.map((chip, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(chip)}
              disabled={isSending}
              className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-white/70 hover:bg-white/10 hover:text-white whitespace-nowrap transition-all"
            >
              {chip}
            </button>
          ))}
        </div>

        {/* Bottom Input Field */}
        <div className="pb-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2 bg-[#0d0d0d] border border-white/10 rounded-2xl p-2 shadow-2xl focus-within:border-indigo-500/50 transition-all"
          >
            <button
              type="button"
              onClick={handleVoiceToggle}
              className={`p-2.5 rounded-xl transition-colors ${
                isListening
                  ? 'bg-rose-500 text-white animate-pulse'
                  : 'text-white/40 hover:text-white'
              }`}
              title="Voice Input"
            >
              {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
            </button>

            <input
              id="mentor-chat-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask your AI mentor anything..."
              className="flex-1 bg-transparent text-sm text-white placeholder:text-white/30 focus:outline-none px-2"
            />

            <button
              id="mentor-chat-send-btn"
              type="submit"
              disabled={!input.trim() || isSending}
              className="p-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 disabled:opacity-40 text-white font-medium transition-all shadow-lg shadow-indigo-500/30"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </main>

      <MobileNav />
    </div>
  );
};
