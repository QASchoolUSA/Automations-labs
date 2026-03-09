'use client';

import Link from 'next/link';
import { useState, useRef, useEffect } from 'react';
import { MousePointerClick, CheckCircle, AlertTriangle } from 'lucide-react';

export default function HoverPractice() {
    const [isHovered, setIsHovered] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const timeoutRef = useRef<NodeJS.Timeout | null>(null);

    // If the mouse leaves before clicking, log an error state to simulate StaleElementExceptions
    const handleMouseLeave = () => {
        // Add a tiny delay to allow moving to the tooltip itself
        timeoutRef.current = setTimeout(() => {
            setIsHovered(false);
            if (!isSuccess) {
                setError("StaleElementReference: The element was removed from the DOM before interaction completed.");
                setTimeout(() => setError(null), 3000);
            }
        }, 100);
    };

    const handleMouseEnter = () => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }
        setIsHovered(true);
        setError(null);
    };

    // Clean up timeout
    useEffect(() => {
        return () => {
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
        };
    }, []);

    return (
        <div className="max-w-4xl mx-auto space-y-8 pb-12">
            <div className="flex items-center gap-4 border-b border-slate-800 pb-4">
                <Link href="/" className="text-slate-500 hover:text-cyan-400 font-mono transition-colors">
                    ← BACK TO MODULES
                </Link>
                <h1 className="text-2xl font-bold font-mono text-slate-100 flex items-center gap-3">
                    <MousePointerClick className="text-violet-400" />
                    Hover & Ephemeral Forms
                </h1>
            </div>

            <div className="space-y-4">
                <p className="text-slate-400 max-w-3xl leading-relaxed">
                    Ephemeral DOM elements only exist while a specific state (like CSS `:hover` or JS `mousenter`) is active.
                    If the automation script moves the mouse or loses focus, the element is instantly destroyed.
                </p>
                <div className="bg-violet-950/20 border border-violet-500/20 p-4 rounded-lg my-4">
                    <h4 className="font-mono text-violet-300 text-sm mb-2">TARGET OBJECTIVE:</h4>
                    <ul className="text-sm text-slate-400 space-y-2 list-disc list-inside">
                        <li>Trigger the hover state on the trigger element.</li>
                        <li>Without losing the hover state, locate the <code className="text-cyan-400">{'<button>'}</code> that appears in the DOM.</li>
                        <li>Click the <code className="text-emerald-400 whitespace-nowrap">EXECUTE MACRO</code> button.</li>
                    </ul>
                </div>
            </div>

            {error && (
                <div className="bg-rose-950/30 border border-rose-500/50 p-4 rounded-xl flex items-center gap-3 animate-in fade-in slide-in-from-top-4">
                    <AlertTriangle className="text-rose-400 w-5 h-5 flex-shrink-0" />
                    <span className="font-mono text-sm text-rose-300">{error}</span>
                </div>
            )}

            {!isSuccess ? (
                <div className="glass-panel p-24 rounded-xl border border-slate-700/50 flex flex-col items-center justify-center min-h-[400px] relative">

                    {/* The Trigger Element */}
                    <div
                        onMouseEnter={handleMouseEnter}
                        onMouseLeave={handleMouseLeave}
                        id="hover-trigger"
                        className={`px-8 py-4 border-2 border-dashed rounded-lg font-mono text-sm transition-colors cursor-help relative ${isHovered
                            ? 'border-violet-500 bg-violet-900/20 text-violet-300 shadow-[0_0_15px_rgba(139,92,246,0.2)]'
                            : 'border-slate-600 bg-slate-800/50 text-slate-400 hover:border-slate-500'
                            }`}
                    >
                        [ HOVER TO REVEAL MACRO CONTROLS ]

                        {/* The Ephemeral Element - Only rendered when hovered */}
                        {isHovered && (
                            <div
                                className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-64 p-4 bg-slate-900 border border-violet-500/50 rounded-lg shadow-2xl z-20 animate-in fade-in slide-in-from-top-2"
                                onMouseEnter={handleMouseEnter}
                                onMouseLeave={handleMouseLeave}
                            >
                                <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-slate-900 border-t border-l border-violet-500/50 rotate-45"></div>

                                <div className="relative z-10 space-y-3">
                                    <p className="font-mono text-[10px] text-slate-400 leading-tight">
                                        WARNING: Control disappears immediately upon cursor exit.
                                    </p>
                                    <button
                                        id="macro-execute-btn"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setIsSuccess(true);
                                        }}
                                        className="w-full py-2 bg-violet-600 hover:bg-violet-500 text-white font-mono text-xs rounded transition-colors"
                                    >
                                        EXECUTE MACRO
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                </div>
            ) : (
                <div className="glass-panel p-12 rounded-xl border border-emerald-500/50 flex flex-col items-center justify-center text-center animate-in zoom-in duration-500 bg-emerald-950/10 min-h-[400px]">
                    <div className="w-20 h-20 rounded-full bg-emerald-900/30 flex items-center justify-center mb-6 border-2 border-emerald-500/50 shadow-[0_0_40px_rgba(16,185,129,0.3)]">
                        <CheckCircle className="w-10 h-10 text-emerald-400" />
                    </div>
                    <h2 className="text-3xl font-mono text-emerald-300 mb-2 tracking-tight">MACRO EXECUTED</h2>
                    <p className="text-slate-400 font-mono text-sm mb-8">Successfully interacted with the ephemeral element without losing context.</p>

                    <button
                        onClick={() => {
                            setIsSuccess(false);
                            setIsHovered(false);
                            setError(null);
                        }}
                        className="px-6 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-600 rounded text-slate-200 font-mono text-sm transition-colors"
                    >
                        RESET SIMULATION
                    </button>
                </div>
            )}
        </div>
    );
}
