'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function DialogsPractice() {
    const [modalOpen, setModalOpen] = useState(false);
    const [modalResult, setModalResult] = useState<string | null>(null);

    // Native Dialog Handlers
    const handleAlert = () => alert("CRITICAL SYSTEM ALERT: Synchronization failed.");
    const handleConfirm = () => {
        const res = confirm("Do you wish to purge the temporary cache?");
        document.getElementById('native-result')!.innerText = `Confirm result: ${res}`;
    };
    const handlePrompt = () => {
        const res = prompt("Enter override code:");
        document.getElementById('native-result')!.innerText = `Prompt result: ${res || 'null'}`;
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8 relative">
            <div className="flex items-center gap-4 border-b border-slate-800 pb-4">
                <Link href="/" className="text-slate-500 hover:text-cyan-400 font-mono transition-colors">
                    ← BACK TO MODULES
                </Link>
                <h1 className="text-2xl font-bold font-mono text-slate-100 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                    Modals & Dialogs
                </h1>
            </div>

            <p className="text-slate-400">
                Handle browser-native dialogs (which halt JS execution) versus custom framework modals (which require focus management and z-index handling).
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                {/* Native Browser Dialogs */}
                <div className="glass-panel p-6 rounded-xl border border-slate-700/50 flex flex-col space-y-4">
                    <h3 className="text-sm font-mono text-slate-400 uppercase tracking-wider mb-2">Native execution blocks</h3>

                    <button onClick={handleAlert} id="btn-alert" className="px-4 py-2 bg-slate-800 hover:bg-slate-700 font-mono text-sm border border-slate-600 rounded transition text-left text-slate-200">
                        Trigger window.alert()
                    </button>

                    <button onClick={handleConfirm} id="btn-confirm" className="px-4 py-2 bg-slate-800 hover:bg-slate-700 font-mono text-sm border border-slate-600 rounded transition text-left text-slate-200">
                        Trigger window.confirm()
                    </button>

                    <button onClick={handlePrompt} id="btn-prompt" className="px-4 py-2 bg-slate-800 hover:bg-slate-700 font-mono text-sm border border-slate-600 rounded transition text-left text-slate-200">
                        Trigger window.prompt()
                    </button>

                    <div className="h-10 mt-4 flex items-center">
                        <span id="native-result" className="font-mono text-xs text-emerald-400">Waiting for native interaction...</span>
                    </div>
                </div>

                {/* Custom React Modal Trigger */}
                <div className="glass-panel p-6 rounded-xl border border-slate-700/50 flex flex-col items-center justify-center space-y-4">
                    <h3 className="text-sm font-mono text-slate-400 uppercase tracking-wider mb-2 text-center">React Portal Architecture</h3>

                    <button
                        id="btn-custom-modal"
                        onClick={() => setModalOpen(true)}
                        className="px-6 py-3 bg-cyan-900/40 hover:bg-cyan-900/60 text-cyan-100 font-mono rounded border border-cyan-500/30 transition-shadow shadow-[0_0_15px_rgba(6,182,212,0.2)] hover:shadow-[0_0_20px_rgba(6,182,212,0.4)]"
                    >
                        OPEN CUSTOM OVERLAY
                    </button>

                    <div className="h-10 mt-4 flex items-center">
                        {modalResult && <span id="custom-modal-result" className="font-mono text-sm text-cyan-400 animate-pulse">{modalResult}</span>}
                    </div>
                </div>

            </div>

            {/* Custom Modal Overlay */}
            {modalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm -m-6 p-6">
                    <div className="glass-panel w-full max-w-md p-6 rounded-xl border border-slate-700 shadow-2xl relative shadow-cyan-900/20" role="dialog" aria-modal="true">
                        <div className="absolute top-4 right-4 text-slate-500 font-mono text-[10px]">z-index: 50</div>
                        <h2 className="text-xl font-bold font-mono text-white mb-4 flex items-center gap-2">
                            <span className="w-2 h-2 bg-rose-500 rounded-full"></span>
                            Authorization Required
                        </h2>
                        <p className="text-slate-400 text-sm mb-6">
                            Please confirm the escalation of privileges to proceed with the requested system operation.
                        </p>

                        <div className="space-y-4">
                            <div>
                                <label htmlFor="auth-code" className="block text-xs font-mono text-slate-500 mb-1">AUTHORIZATION CODE</label>
                                <input
                                    id="auth-code"
                                    type="text"
                                    autoFocus
                                    placeholder="Enter code..."
                                    className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-sm focus:border-cyan-500 focus:outline-none"
                                />
                            </div>

                            <div className="flex gap-3 pt-2">
                                <button
                                    id="modal-cancel-btn"
                                    onClick={() => { setModalResult("AUTH_CANCELLED"); setModalOpen(false); }}
                                    className="flex-1 px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded text-slate-300 font-mono text-sm transition-colors"
                                >
                                    ABORT
                                </button>
                                <button
                                    id="modal-submit-btn"
                                    onClick={() => { setModalResult("AUTH_SUCCESS"); setModalOpen(false); }}
                                    className="flex-1 px-4 py-2 bg-cyan-600 hover:bg-cyan-500 border border-cyan-500 rounded text-white font-mono text-sm transition-colors"
                                >
                                    AUTHORIZE
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}
