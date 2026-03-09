'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function ButtonsPractice() {
    const [clickedStandard, setClickedStandard] = useState(false);
    const [clickedDouble, setClickedDouble] = useState(false);
    const [clickedBlocked, setClickedBlocked] = useState(false);

    // Delayed Button State
    const [delayedStatus, setDelayedStatus] = useState<'idle' | 'waiting' | 'ready' | 'clicked'>('idle');

    const startDelay = () => {
        setDelayedStatus('waiting');
        setTimeout(() => {
            setDelayedStatus('ready');
        }, 3000); // 3 seconds delay before it becomes clickable
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex items-center gap-4 border-b border-slate-800 pb-4">
                <Link href="/" className="text-slate-500 hover:text-cyan-400 font-mono transition-colors">
                    ← BACK TO MODULES
                </Link>
                <h1 className="text-2xl font-bold font-mono text-slate-100 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                    Button Matrices
                </h1>
            </div>

            <p className="text-slate-400">
                Tests various interaction models. Some scripts fail when elements are obscured, require specific event dispatching, or appear asynchronously.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Standard Click */}
                <div className="glass-panel p-6 rounded-xl border border-slate-700/50 flex flex-col items-center justify-center h-48">
                    <h3 className="text-sm font-mono text-slate-400 mb-4 uppercase tracking-wider">01. Standard Click</h3>
                    {!clickedStandard ? (
                        <button
                            id="btn-standard"
                            onClick={() => setClickedStandard(true)}
                            className="px-6 py-2 bg-slate-800 hover:bg-slate-700 text-white font-mono rounded border border-slate-600 transition-colors"
                        >
                            EXECUTE
                        </button>
                    ) : (
                        <div id="msg-standard" className="text-emerald-400 font-mono text-sm animate-pulse">SUCCESS</div>
                    )}
                </div>

                {/* Double Click */}
                <div className="glass-panel p-6 rounded-xl border border-slate-700/50 flex flex-col items-center justify-center h-48">
                    <h3 className="text-sm font-mono text-slate-400 mb-4 uppercase tracking-wider">02. Double Click Action</h3>
                    {!clickedDouble ? (
                        <button
                            id="btn-double"
                            onDoubleClick={() => setClickedDouble(true)}
                            className="px-6 py-2 bg-cyan-900/40 hover:bg-cyan-900/60 text-cyan-100 font-mono rounded border border-cyan-500/30 transition-colors"
                        >
                            REQUIRE DBL_CLK
                        </button>
                    ) : (
                        <div id="msg-double" className="text-emerald-400 font-mono text-sm animate-pulse">SUCCESS</div>
                    )}
                </div>

                {/* Blocked Element */}
                <div className="glass-panel p-6 rounded-xl border border-slate-700/50 flex flex-col items-center justify-center h-48 relative overflow-hidden">
                    <h3 className="text-sm font-mono text-slate-400 mb-4 uppercase tracking-wider z-10">03. Obscured Element</h3>

                    <div className="relative group">
                        {/* The Invisible Blocker overlay on top of the button */}
                        <div
                            className="absolute inset-0 z-20 cursor-not-allowed bg-transparent"
                            title="Invisible blocking layer"
                            onClick={() => console.log('Intercepted by blocker!')}
                        ></div>

                        <button
                            id="btn-blocked"
                            onClick={() => setClickedBlocked(true)}
                            className="px-6 py-2 bg-rose-900/40 text-rose-100 font-mono rounded border border-rose-500/30 relative z-10 opacity-70"
                        >
                            {clickedBlocked ? 'HACKED' : 'BLOCKED'}
                        </button>
                    </div>

                    <p className="text-[10px] text-slate-500 font-mono mt-4 text-center max-w-[200px]">
                        Scripts using standard UI clicks will fail due to a transparent div overlay (z-index trap). Requires forced execution.
                    </p>
                </div>

                {/* Delayed Interactive */}
                <div className="glass-panel p-6 rounded-xl border border-slate-700/50 flex flex-col items-center justify-center h-48">
                    <h3 className="text-sm font-mono text-slate-400 mb-4 uppercase tracking-wider">04. Asynchronous State</h3>

                    {delayedStatus === 'idle' && (
                        <button
                            onClick={startDelay}
                            className="px-4 py-1.5 text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 font-mono rounded border border-slate-600 transition-colors"
                        >
                            START SERVER PROCESS
                        </button>
                    )}

                    {delayedStatus === 'waiting' && (
                        <div className="flex items-center gap-2 text-amber-500 font-mono text-xs animate-pulse">
                            <div className="w-3 h-3 border-2 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
                            PROCESSING [3s]...
                        </div>
                    )}

                    {delayedStatus === 'ready' && (
                        <button
                            id="btn-delayed"
                            onClick={() => setDelayedStatus('clicked')}
                            className="px-6 py-2 bg-purple-900/40 hover:bg-purple-900/60 text-purple-100 font-mono rounded border border-purple-500/30 transition-colors shadow-[0_0_15px_rgba(168,85,247,0.3)]"
                        >
                            FINALIZE
                        </button>
                    )}

                    {delayedStatus === 'clicked' && (
                        <div id="msg-delayed" className="text-emerald-400 font-mono text-sm animate-pulse">SUCCESS</div>
                    )}
                </div>

            </div>
        </div>
    );
}
