import React, { useState } from 'react';
import { GalaxyBackground } from '../components/GalaxyBackground';

interface Props {
    onComplete: () => void;
}

export const Onboarding: React.FC<Props> = ({ onComplete }) => {
    const [slide, setSlide] = useState(0);

    const slides = [
        {
            title: "System Upgrade",
            subtitle: "Innovating knowledge acquisition.",
            icon: "fas fa-brain",
            desc: "Welcome to Learnty. Step into the neural network of the future."
        },
        {
            title: "Books Decay",
            subtitle: "ERROR: MEMORY_LEAK",
            icon: "fas fa-book-dead",
            desc: "You forget 90% of what you read. We fix the leak."
        },
        {
            title: "School is Bloatware",
            subtitle: "Latency: HIGH",
            icon: "fas fa-anchor",
            desc: "Too slow. Too expensive. Obsolete OS."
        },
        {
            title: "Play to Learn",
            subtitle: "Addiction Grade: A+",
            icon: "fas fa-gamepad",
            desc: "Your brain doesn't forget a high score."
        }
    ];

    return (
        <div className="relative w-full h-[100dvh] flex flex-col items-center justify-center overflow-hidden bg-[#0f172a] text-white">
            <GalaxyBackground />
            
            <div className="z-10 text-center px-6 max-w-lg animate-[fade-in_0.5s]">
                <div className="mb-8 relative inline-block">
                    <div className="absolute inset-0 bg-[#0d9488] blur-xl opacity-20 rounded-full animate-pulse"></div>
                    <i className={`${slides[slide].icon} text-6xl text-[#2dd4bf] relative z-10 drop-shadow-[0_0_15px_rgba(45,212,191,0.5)]`}></i>
                </div>
                
                <div className="inline-block px-3 py-1 mb-6 border border-[#0d9488]/30 bg-[#0d9488]/10 rounded-full">
                    <span className="text-xs font-mono text-[#2dd4bf] tracking-widest uppercase">{slides[slide].subtitle}</span>
                </div>

                <h1 className="text-4xl md:text-5xl font-grotesk font-bold mb-4 leading-tight">
                    {slides[slide].title}
                </h1>
                
                <p className="text-slate-400 text-lg mb-12 leading-relaxed">
                    {slides[slide].desc}
                </p>

                <div className="flex gap-2 justify-center mb-10">
                    {slides.map((_, i) => (
                        <div key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i === slide ? 'w-8 bg-[#2dd4bf]' : 'w-2 bg-slate-700'}`} />
                    ))}
                </div>

                <button 
                    onClick={() => slide < 3 ? setSlide(s => s + 1) : onComplete()}
                    className="w-full py-4 bg-[#0d9488] hover:bg-[#0f766e] text-white font-bold rounded-xl shadow-[0_0_20px_rgba(13,148,136,0.3)] transition-all active:scale-95 flex items-center justify-center gap-2"
                >
                    {slide === 3 ? "Initialize System" : "Next"} <i className="fas fa-arrow-right"></i>
                </button>
            </div>
        </div>
    );
};