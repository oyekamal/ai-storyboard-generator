
import React, { useState, useRef, useEffect } from 'react';
import type { ChatMessage } from '../types';
import { PaperAirplaneIcon } from './icons/PaperAirplaneIcon';

interface ChatWindowProps {
    messages: ChatMessage[];
    onSendMessage: (message: string) => void;
    isChatting: boolean;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ messages, onSendMessage, isChatting }) => {
    const [input, setInput] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (input.trim()) {
            onSendMessage(input);
            setInput('');
        }
    };

    return (
        <div className="max-w-3xl mx-auto h-[calc(100vh-150px)] flex flex-col bg-slate-800/50 border border-slate-700 rounded-lg shadow-2xl">
            <div className="flex-grow p-6 overflow-y-auto">
                <div className="flex flex-col space-y-4">
                    {messages.map((message) => (
                        <div key={message.id} className={`flex items-end ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`px-4 py-3 rounded-2xl max-w-sm md:max-w-md lg:max-w-lg ${message.sender === 'user' ? 'bg-purple-600 text-white rounded-br-none' : 'bg-slate-700 text-slate-200 rounded-bl-none'}`}>
                                <p style={{ whiteSpace: 'pre-wrap' }}>{message.text}</p>
                            </div>
                        </div>
                    ))}
                    {isChatting && (
                        <div className="flex items-end justify-start">
                             <div className="px-4 py-3 rounded-2xl max-w-sm bg-slate-700 text-slate-200 rounded-bl-none">
                                <div className="flex items-center justify-center space-x-1">
                                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse [animation-delay:-0.3s]"></div>
                                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse [animation-delay:-0.15s]"></div>
                                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse"></div>
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>
            </div>
            <div className="p-4 border-t border-slate-700">
                <form onSubmit={handleSubmit} className="flex items-center space-x-3">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Ask for creative ideas..."
                        className="w-full bg-slate-900 border border-slate-600 rounded-full py-2 px-4 text-slate-300 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors duration-200"
                        disabled={isChatting}
                    />
                    <button type="submit" disabled={isChatting || !input.trim()} className="bg-purple-600 hover:bg-purple-700 disabled:bg-slate-600 disabled:cursor-not-allowed text-white p-2.5 rounded-full transition-colors duration-200 flex-shrink-0">
                        <PaperAirplaneIcon className="w-5 h-5" />
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ChatWindow;
