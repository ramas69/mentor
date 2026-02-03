'use client';

import { useState, useEffect, useRef } from 'react';
import { Send, Sparkles, User, Bot, ChevronLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import AutonomyGauge from './AutonomyGauge';
import Link from 'next/link';

interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
}

interface ChatInterfaceProps {
    competencyId: string;
    subjectName: string;
    competencyName: string;
}

export default function ChatInterface({ competencyId, subjectName, competencyName }: ChatInterfaceProps) {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [hintsUsed, setHintsUsed] = useState(0);
    const [isLoading, setIsLoading] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    const autonomyScore = Math.max(0, 10 - hintsUsed * 2);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSend = async () => {
        if (!input.trim() || isLoading) return;

        const userMsg: Message = { id: Date.now().toString(), role: 'user', content: input };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsLoading(true);

        try {
            // Simulation API Appel
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    messages: [...messages, userMsg],
                    competencyId
                })
            });
            const data = await response.json();

            const assistantMsg: Message = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: data.content
            };
            setMessages(prev => [...prev, assistantMsg]);
        } catch (error) {
            console.error('Erreur chat:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleAskHint = () => {
        setHintsUsed(prev => prev + 1);
        const hintMsg: Message = {
            id: Date.now().toString(),
            role: 'assistant',
            content: "💡 Indice (Niveau " + (hintsUsed + 1) + ") : Et si tu essayais de regarder la définition du cours sur les fractions ?"
        };
        setMessages(prev => [...prev, hintMsg]);
    };

    return (
        <div className="flex flex-col h-screen bg-slate-50">
            {/* Header */}
            <header className="bg-white border-b px-4 py-3 flex items-center gap-4">
                <Link href="/" className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                    <ChevronLeft className="w-5 h-5 text-slate-600" />
                </Link>
                <div>
                    <h2 className="text-sm font-medium text-slate-500 uppercase tracking-wider">{subjectName}</h2>
                    <h1 className="text-lg font-bold text-slate-900">{competencyName}</h1>
                </div>
            </header>

            <AutonomyGauge score={autonomyScore} />

            {/* Chat Area */}
            <div
                ref={scrollRef}
                className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6"
            >
                <AnimatePresence initial={false}>
                    {messages.length === 0 && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 max-w-2xl mx-auto text-center space-y-4"
                        >
                            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto">
                                <Sparkles className="w-8 h-8 text-emerald-600" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-800">Prête pour ta quête ?</h3>
                            <p className="text-slate-600">Le Mentor Bienveillant est là pour t'aider à découvrir la solution par toi-même.</p>
                        </motion.div>
                    )}

                    {messages.map((msg) => (
                        <motion.div
                            key={msg.id}
                            initial={{ opacity: 0, x: msg.role === 'user' ? 20 : -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                            <div className={`max-w-[85%] flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === 'user' ? 'bg-slate-200' : 'bg-emerald-600'
                                    }`}>
                                    {msg.role === 'user' ? <User className="w-4 h-4 text-slate-600" /> : <Bot className="w-4 h-4 text-white" />}
                                </div>
                                <div className={`p-4 rounded-2xl shadow-sm ${msg.role === 'user'
                                        ? 'bg-slate-800 text-white rounded-tr-none'
                                        : 'bg-white text-slate-800 border border-slate-100 rounded-tl-none'
                                    }`}>
                                    <p className="text-sm leading-relaxed">{msg.content}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {/* Input Area */}
            <div className="bg-white border-t p-4 md:p-6">
                <div className="max-w-4xl mx-auto flex items-center gap-3">
                    <button
                        onClick={handleAskHint}
                        disabled={hintsUsed >= 3 || isLoading}
                        className="p-3 bg-amber-50 text-amber-600 rounded-xl hover:bg-amber-100 transition-colors disabled:opacity-50 flex items-center gap-2"
                    >
                        <Sparkles className="w-5 h-5" />
                        <span className="hidden sm:inline font-bold text-sm">INDICE</span>
                    </button>

                    <div className="flex-1 relative">
                        <input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                            placeholder="Explique ton raisonnement au Mentor..."
                            className="w-full bg-slate-100 border-none rounded-2xl px-6 py-4 pr-12 text-sm focus:ring-2 focus:ring-emerald-500 transition-all"
                        />
                        <button
                            onClick={handleSend}
                            disabled={!input.trim() || isLoading}
                            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors disabled:opacity-50"
                        >
                            <Send className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
