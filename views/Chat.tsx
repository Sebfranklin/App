import React, { useState, useRef, useEffect } from 'react';
import { GalaxyBackground } from '../components/GalaxyBackground';
import { chatWithNeuro } from '../services/geminiService';

interface Props {
    onBack: () => void;
}

export const Chat: React.FC<Props> = ({ onBack }) => {
    const [messages, setMessages] = useState([
        { id: 1, text: "Welcome back, Legend! 🧠 Brains are like muscles—rest days happen. Are you ready to build some new neurons?", sender: 'bot' }
    ]);
    const [input, setInput] = useState("");
    const [typing, setTyping] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, typing]);

    const handleSend = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg = { id: Date.now(), text: input, sender: 'user' };
        setMessages(prev => [...prev, userMsg]);
        setInput("");
        setTyping(true);

        // Build history for context
        const history = messages.map(m => ({
            role: m.sender === 'bot' ? 'model' : 'user',
            parts: [{ text: m.text }]
        }));

        const reply = await chatWithNeuro(input, history);
        
        setTyping(false);
        setMessages(prev => [...prev, { id: Date.now() + 1, text: reply, sender: 'bot' }]);
    };

    return (
        <div className="relative w-full h-[100dvh] flex flex-col bg-[#0f172a] overflow-hidden">
            <GalaxyBackground />

            <header className="absolute top-0 w-full p-4 flex items-center justify-between z-30 bg-gradient-to-b from-[#0f172a] to-transparent">
                <button onClick={onBack} className="p-2 rounded-full bg-white/10 text-white hover:bg-white/20"><i className="fas fa-arrow-left"></i></button>
                <div className="flex flex-col items-center">
                    <div className="w-10 h-10 rounded-xl bg-[#0d9488]/20 border border-[#0d9488] flex items-center justify-center text-[#2dd4bf] shadow-[0_0_15px_#0d9488]">
                        <i className="fas fa-brain animate-pulse"></i>
                    </div>
                    <span className="text-[10px] font-mono text-[#2dd4bf] mt-1 tracking-widest">NEURO</span>
                </div>
                <div className="w-10"></div>
            </header>

            <main className="flex-1 overflow-y-auto p-4 pt-24 pb-24 z-10 custom-scrollbar">
                <div className="max-w-2xl mx-auto flex flex-col gap-6">
                    {messages.map((msg) => (
                        <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                            {msg.sender === 'bot' && (
                                <div className="w-8 h-8 rounded-lg bg-[#0d9488]/20 flex shrink-0 items-center justify-center mr-2 border border-[#0d9488]/30">
                                    <i className="fas fa-robot text-[#2dd4bf] text-xs"></i>
                                </div>
                            )}
                            <div className={`p-4 rounded-2xl max-w-[80%] text-sm leading-relaxed ${
                                msg.sender === 'user' 
                                ? 'bg-[#0d9488] text-white rounded-tr-none shadow-lg' 
                                : 'bg-slate-800/80 border border-slate-700 text-slate-200 rounded-tl-none backdrop-blur-md'
                            }`}>
                                {msg.text}
                            </div>
                        </div>
                    ))}
                    {typing && (
                        <div className="flex justify-start animate-pulse">
                            <div className="p-4 rounded-2xl bg-slate-800/50 border border-slate-700 rounded-tl-none ml-10">
                                <span className="text-xs text-slate-400">Neuro is thinking...</span>
                            </div>
                        </div>
                    )}
                    <div ref={scrollRef}></div>
                </div>
            </main>

            <footer className="absolute bottom-0 w-full p-4 bg-slate-900/80 backdrop-blur-md border-t border-white/5 z-20">
                <form onSubmit={handleSend} className="max-w-2xl mx-auto flex gap-3">
                    <input 
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Ask Neuro..."
                        className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#0d9488] transition-all"
                    />
                    <button type="submit" disabled={!input.trim()} className="w-12 h-12 bg-[#0d9488] rounded-xl flex items-center justify-center text-white shadow-lg disabled:opacity-50">
                        <i className="fas fa-paper-plane"></i>
                    </button>
                </form>
            </footer>
        </div>
    );
};