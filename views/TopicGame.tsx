import React, { useState, useEffect } from 'react';
import { GalaxyBackground } from '../components/GalaxyBackground';
import { generateQuizForTopic } from '../services/geminiService';
import { QuizStepData } from '../types';

interface Props {
    onBack: () => void;
}

export const TopicGame: React.FC<Props> = ({ onBack }) => {
    const [view, setView] = useState<'input' | 'generating' | 'quiz' | 'victory'>('input');
    const [topic, setTopic] = useState("");
    const [quizData, setQuizData] = useState<QuizStepData[]>([]);
    const [stepIndex, setStepIndex] = useState(0);
    const [genStep, setGenStep] = useState(0);

    // Quiz State
    const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
    const [isLocked, setIsLocked] = useState(false);
    const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
    const [streak, setStreak] = useState(0);
    const [xp, setXp] = useState(1250);

    const handleGenerate = async () => {
        if (!topic) return;
        setView('generating');
        setGenStep(0);
        
        const interval = setInterval(() => {
            setGenStep(s => (s < 3 ? s + 1 : s));
        }, 1500);

        try {
            const data = await generateQuizForTopic(topic, 'Standard');
            
            if (data && data.length > 0) {
                setQuizData(data);
                setStepIndex(0);
                setView('quiz');
            } else {
                throw new Error("Empty data");
            }
        } catch (e) {
            alert("Neuro failed to generate. Try a different topic.");
            setView('input');
        } finally {
            clearInterval(interval);
        }
    };

    const handleAnswer = (idx: number) => {
        if (isLocked) return;
        setSelectedOpt(idx);
    };

    const handleLock = () => {
        if (selectedOpt === null) return;
        setIsLocked(true);
        const correct = selectedOpt === quizData[stepIndex].correctId;
        setFeedback(correct ? 'correct' : 'wrong');
        if (correct) {
            setStreak(s => s + 1);
            setXp(x => x + 150 + (streak * 10));
        } else {
            setStreak(0);
        }
    };

    const handleNext = () => {
        if (stepIndex < quizData.length - 1) {
            setStepIndex(i => i + 1);
            setSelectedOpt(null);
            setIsLocked(false);
            setFeedback(null);
        } else {
            setView('victory');
        }
    };

    return (
        <div className="relative w-full h-[100dvh] bg-[#0f172a] text-white overflow-hidden flex flex-col">
            <GalaxyBackground />

            {/* Header */}
            <div className="absolute top-0 w-full p-6 flex justify-between items-center z-30">
                <button onClick={onBack} className="w-10 h-10 rounded-full bg-slate-800/50 flex items-center justify-center border border-white/10"><i className="fas fa-times"></i></button>
                {view === 'quiz' && (
                    <div className="flex gap-4">
                        <div className="px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 text-xs font-bold flex items-center gap-1">
                            <i className="fas fa-bolt"></i> {streak}x
                        </div>
                        <div className="px-3 py-1 rounded-full bg-[#0d9488]/10 border border-[#0d9488]/30 text-[#2dd4bf] text-xs font-bold">
                            {xp} XP
                        </div>
                    </div>
                )}
            </div>

            <main className="flex-1 flex items-center justify-center relative z-10 px-6">
                
                {view === 'input' && (
                    <div className="w-full max-w-md bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-3xl p-8 text-center animate-[float_4s_infinite]">
                        <div className="w-20 h-20 rounded-full bg-[#0d9488]/10 flex items-center justify-center mx-auto mb-6">
                            <i className="fas fa-bolt text-4xl text-[#2dd4bf]"></i>
                        </div>
                        <h1 className="text-3xl font-grotesk font-bold mb-2">What do you want to master?</h1>
                        <p className="text-slate-400 mb-8 text-sm">Learnty transforms any topic into an active learning quest.</p>
                        
                        <div className="relative mb-6">
                            <i className="fas fa-search absolute left-4 top-4 text-slate-500"></i>
                            <input 
                                value={topic}
                                onChange={e => setTopic(e.target.value)}
                                placeholder="e.g. Astrophysics, React Hooks..." 
                                className="w-full bg-slate-800/50 border border-slate-600 rounded-xl py-3.5 pl-12 pr-4 text-white placeholder-slate-500 focus:border-[#0d9488] outline-none transition-all"
                            />
                        </div>

                        <button 
                            onClick={handleGenerate}
                            disabled={!topic.trim()}
                            className="w-full py-4 bg-gradient-to-r from-[#0d9488] to-teal-700 rounded-xl font-bold shadow-[0_0_20px_rgba(13,148,136,0.4)] transition-all active:scale-95 disabled:opacity-50"
                        >
                            Generate Quest
                        </button>
                    </div>
                )}

                {view === 'generating' && (
                    <div className="text-center">
                        <div className="text-2xl font-mono text-[#2dd4bf] mb-4 animate-pulse">
                            {genStep === 0 && "DECONSTRUCTING TOPIC..."}
                            {genStep === 1 && "GAMIFYING DATA..."}
                            {genStep === 2 && "CRAFTING BOSS BATTLE..."}
                            {genStep === 3 && "FINALIZING QUEST..."}
                        </div>
                        <div className="w-64 h-2 bg-slate-800 rounded-full overflow-hidden mx-auto">
                            <div className="h-full bg-[#0d9488] animate-[width_2s_ease-out]" style={{width: `${(genStep + 1) * 25}%`}}></div>
                        </div>
                    </div>
                )}

                {view === 'quiz' && quizData.length > 0 && (
                    <div className="w-full max-w-2xl flex flex-col items-center animate-[fade-in_0.5s]">
                        <span className={`px-3 py-1 rounded text-[10px] font-bold uppercase tracking-widest mb-4 border ${
                            quizData[stepIndex].type === 'Boss' ? 'bg-red-500/20 text-red-400 border-red-500' : 'bg-[#0d9488]/20 text-[#2dd4bf] border-[#0d9488]'
                        }`}>
                            {quizData[stepIndex].type}
                        </span>

                        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
                            {quizData[stepIndex].question}
                        </h2>

                        {quizData[stepIndex].codeDisplay && (
                            <div className="w-full bg-slate-950/50 border border-white/10 rounded-xl p-6 font-mono text-sm md:text-base text-slate-300 mb-8 whitespace-pre-wrap">
                                {quizData[stepIndex].codeDisplay}
                            </div>
                        )}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full mb-8">
                            {quizData[stepIndex].options.map((opt, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => handleAnswer(idx)}
                                    disabled={isLocked}
                                    className={`p-4 rounded-xl border font-bold text-left transition-all ${
                                        selectedOpt === idx 
                                            ? (isLocked 
                                                ? (feedback === 'correct' ? 'bg-green-500/20 border-green-500 text-green-400' : 'bg-red-500/20 border-red-500 text-red-400') 
                                                : 'bg-white/10 border-white text-white') 
                                            : 'bg-slate-800/40 border-slate-700 text-slate-400 hover:bg-slate-800'
                                    } ${isLocked && idx === quizData[stepIndex].correctId ? 'bg-green-500/20 border-green-500 text-green-400' : ''}`}
                                >
                                    {opt}
                                </button>
                            ))}
                        </div>

                        {!isLocked ? (
                            <button 
                                onClick={handleLock}
                                disabled={selectedOpt === null}
                                className="w-full max-w-sm py-4 bg-[#0d9488] rounded-xl font-bold shadow-lg disabled:opacity-50 transition-all active:scale-95"
                            >
                                Lock Answer
                            </button>
                        ) : (
                            <div className="w-full max-w-lg bg-slate-900 border border-white/10 rounded-xl p-6 animate-[slide-up_0.3s]">
                                <h3 className={`font-bold mb-2 ${feedback === 'correct' ? 'text-green-400' : 'text-red-400'}`}>
                                    {feedback === 'correct' ? "Correct!" : "Not quite."}
                                </h3>
                                <p className="text-sm text-slate-300 mb-4">{quizData[stepIndex].explanation}</p>
                                <button onClick={handleNext} className="w-full py-3 bg-white text-slate-900 font-bold rounded-lg hover:bg-slate-200">Continue</button>
                            </div>
                        )}
                    </div>
                )}

                {view === 'victory' && (
                    <div className="text-center animate-[pop_0.5s]">
                        <h1 className="text-5xl font-black text-[#2dd4bf] mb-4">LEGENDARY!</h1>
                        <p className="text-slate-400 mb-8">Neural pathways reinforced.</p>
                        <div className="bg-white/5 p-6 rounded-2xl border border-white/10 mb-8">
                            <div className="text-2xl font-mono text-white">+{xp - 1250} XP</div>
                        </div>
                        <button onClick={onBack} className="px-8 py-3 bg-[#0d9488] rounded-full font-bold">Return to Base</button>
                    </div>
                )}
            </main>
        </div>
    );
};