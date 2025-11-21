import React from 'react';
import { GalaxyBackground } from '../components/GalaxyBackground';

interface Props {
    onNavigate: (view: string) => void;
}

export const Home: React.FC<Props> = ({ onNavigate }) => {
    
    const features = [
        { id: 'chat', title: "Learnie", desc: "Interactive AI Coach", icon: "fas fa-robot", color: "#2dd4bf" },
        { id: 'game', title: "Topic to Game", desc: "Generate Quizzes", icon: "fas fa-gamepad", color: "#a855f7" },
        { id: 'notes', title: "AI Note", desc: "Smart Editor", icon: "fas fa-pen-nib", color: "#38bdf8" },
        { id: 'locked', title: "Book to Game", desc: "Coming Soon", icon: "fas fa-lock", color: "#f59e0b", locked: true },
    ];

    return (
        <div className="relative w-full h-[100dvh] flex flex-col bg-[#0f172a] text-white overflow-hidden">
            <GalaxyBackground />

            <header className="p-6 flex justify-between items-center z-20">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#0d9488] rounded-xl flex items-center justify-center shadow-lg shadow-teal-500/20">
                        <span className="font-grotesk font-bold text-xl">L</span>
                    </div>
                    <span className="font-grotesk text-xl font-bold tracking-wide">Learnty</span>
                </div>
                <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center">
                    <i className="fas fa-user text-slate-400"></i>
                </div>
            </header>

            <main className="flex-1 flex items-center justify-center z-10 overflow-x-auto pb-10">
                <div className="flex gap-6 px-8 snap-x">
                    {features.map((f, i) => (
                        <div 
                            key={i}
                            onClick={() => !f.locked && onNavigate(f.id)}
                            className={`
                                relative w-[260px] h-[340px] shrink-0 rounded-3xl p-6 flex flex-col justify-between 
                                backdrop-blur-md border border-white/10 transition-all duration-300 group cursor-pointer snap-center
                                ${f.locked ? 'bg-slate-900/40 grayscale opacity-60' : 'bg-slate-900/60 hover:bg-slate-800 hover:scale-105 hover:border-[#2dd4bf]/30 hover:shadow-2xl'}
                            `}
                        >
                            <div className="flex justify-between items-start">
                                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl bg-slate-950/50 border border-white/5 shadow-inner`} style={{color: f.color}}>
                                    <i className={f.icon}></i>
                                </div>
                                {f.locked && <span className="px-2 py-1 rounded bg-slate-950 text-[10px] font-bold uppercase tracking-wider text-slate-500">Locked</span>}
                            </div>

                            <div>
                                <h3 className="text-2xl font-grotesk font-bold mb-2 group-hover:text-white text-slate-100">{f.title}</h3>
                                <p className="text-sm text-slate-400 font-medium">{f.desc}</p>
                                <div className="mt-4 h-1 w-12 rounded-full transition-all duration-500 group-hover:w-full" style={{backgroundColor: f.color}}></div>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
            
            <div className="fixed bottom-8 right-6 z-30">
                <button className="w-14 h-14 bg-[#0d9488] rounded-full flex items-center justify-center shadow-[0_0_20px_#0d9488] hover:scale-110 transition-transform">
                    <i className="fas fa-star text-white text-xl animate-spin-slow"></i>
                </button>
            </div>
        </div>
    );
};