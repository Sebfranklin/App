import React, { useState, useRef, useEffect } from 'react';
import { processNoteText } from '../services/geminiService';

interface Props {
    onBack: () => void;
}

export const Notes: React.FC<Props> = ({ onBack }) => {
    const [content, setContent] = useState('<h1>Learnty Note</h1><p>Start typing or switch to draw mode...</p>');
    const [mode, setMode] = useState<'type' | 'draw'>('type');
    const [aiMenuOpen, setAiMenuOpen] = useState(false);
    
    // Canvas Refs
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const editorRef = useRef<HTMLDivElement>(null);
    const isDrawing = useRef(false);

    useEffect(() => {
        // Init Canvas
        const canvas = canvasRef.current;
        if(canvas) {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            const ctx = canvas.getContext('2d');
            if(ctx) {
                ctx.strokeStyle = '#0d9488';
                ctx.lineWidth = 3;
                ctx.lineCap = 'round';
            }
        }
    }, []);

    // Sync content to DOM only when it changes externally (AI, history) or initialization
    // and avoid overwriting while user is typing (active element check)
    useEffect(() => {
        if (editorRef.current && editorRef.current.innerHTML !== content) {
            if (document.activeElement !== editorRef.current) {
                editorRef.current.innerHTML = content;
            }
        }
    }, [content]);

    const startDraw = (e: React.MouseEvent | React.TouchEvent) => {
        if(mode !== 'draw') return;
        isDrawing.current = true;
        const ctx = canvasRef.current?.getContext('2d');
        if(!ctx) return;
        ctx.beginPath();
        const { clientX, clientY } = 'touches' in e ? e.touches[0] : e;
        ctx.moveTo(clientX, clientY);
    };

    const draw = (e: React.MouseEvent | React.TouchEvent) => {
        if(!isDrawing.current || mode !== 'draw') return;
        const ctx = canvasRef.current?.getContext('2d');
        if(!ctx) return;
        const { clientX, clientY } = 'touches' in e ? e.touches[0] : e;
        ctx.lineTo(clientX, clientY);
        ctx.stroke();
    };

    const endDraw = () => { isDrawing.current = false; };

    const handleAiAction = async (action: any) => {
        setAiMenuOpen(false);
        const text = editorRef.current?.innerText || "";
        const result = await processNoteText(text, action);
        
        // Insert result
        const html = `<br/><div class="p-3 bg-[#0d9488]/10 border-l-2 border-[#0d9488] my-2 text-slate-200">${result}</div><br/>`;
        document.execCommand('insertHTML', false, html);
        // Sync state after execCommand
        if (editorRef.current) {
            setContent(editorRef.current.innerHTML);
        }
    };

    return (
        <div className="relative w-full h-[100dvh] bg-[#0f172a] flex flex-col overflow-hidden text-white">
            
            {/* Header */}
            <header className="h-16 flex items-center justify-between px-4 bg-slate-900 border-b border-white/10 z-30">
                <div className="flex items-center gap-3">
                    <button onClick={onBack}><i className="fas fa-arrow-left text-slate-400"></i></button>
                    <span className="font-grotesk font-bold">Learnty Ultimate</span>
                </div>
                <div className="flex bg-slate-800 p-1 rounded-lg">
                    <button onClick={() => setMode('type')} className={`px-3 py-1 rounded transition ${mode === 'type' ? 'bg-slate-600 text-white' : 'text-slate-400'}`}><i className="fas fa-font"></i></button>
                    <button onClick={() => setMode('draw')} className={`px-3 py-1 rounded transition ${mode === 'draw' ? 'bg-[#0d9488] text-white' : 'text-slate-400'}`}><i className="fas fa-pen"></i></button>
                </div>
            </header>

            {/* Main Area */}
            <div className="flex-1 relative">
                <canvas 
                    ref={canvasRef}
                    className={`absolute inset-0 z-20 ${mode === 'draw' ? 'pointer-events-auto cursor-crosshair' : 'pointer-events-none'}`}
                    onMouseDown={startDraw} onMouseMove={draw} onMouseUp={endDraw}
                    onTouchStart={startDraw} onTouchMove={draw} onTouchEnd={endDraw}
                />
                <div 
                    ref={editorRef}
                    className={`absolute inset-0 p-8 outline-none z-10 overflow-y-auto ${mode === 'draw' ? 'opacity-50 select-none' : 'opacity-100'}`}
                    contentEditable={mode === 'type'}
                    onInput={e => setContent(e.currentTarget.innerHTML)}
                    suppressContentEditableWarning={true}
                    style={{ lineHeight: 1.8, fontSize: '1.1rem' }}
                />
            </div>

            {/* AI FAB */}
            <div className="absolute bottom-8 right-8 z-40 flex flex-col items-end gap-3">
                {aiMenuOpen && (
                    <div className="flex flex-col gap-2 mb-2 animate-[float_0.2s]">
                        {['Summarize', 'Fix Grammar', 'Expand'].map(act => (
                            <button key={act} onClick={() => handleAiAction(act)} className="px-4 py-2 bg-slate-800 border border-white/10 rounded-lg text-sm hover:bg-[#0d9488]">
                                {act}
                            </button>
                        ))}
                    </div>
                )}
                <button 
                    onClick={() => setAiMenuOpen(!aiMenuOpen)} 
                    className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all ${aiMenuOpen ? 'bg-white text-[#0d9488] rotate-45' : 'bg-[#0d9488] text-white'}`}
                >
                    <i className="fas fa-brain text-xl"></i>
                </button>
            </div>
        </div>
    );
};