'use client';
import { useState } from 'react';

export default function FrameThreeChild() {
    const [clicked, setClicked] = useState(false);

    return (
        <div className="p-4 flex flex-col items-center justify-center h-full text-slate-300 font-sans relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/20 to-transparent"></div>

            {!clicked ? (
                <button
                    onClick={() => setClicked(true)}
                    id="inner-button"
                    className="relative z-10 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-mono text-sm rounded transition-all shadow-[0_0_15px_rgba(37,99,235,0.5)]"
                >
                    INITIATE SEQUENCE
                </button>
            ) : (
                <div id="sequence-started" className="relative z-10 text-blue-400 font-mono text-sm animate-pulse flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    SEQUENCE ACTIVE
                </div>
            )}
        </div>
    );
}
