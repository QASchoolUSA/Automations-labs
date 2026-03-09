'use client';
import { useState } from 'react';

export default function FrameOne() {
    const [success, setSuccess] = useState(false);

    return (
        <div className="p-6 bg-slate-900 min-h-screen text-slate-300 font-sans">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded bg-cyan-500"></span>
                Login Portal
            </h2>

            {!success ? (
                <form
                    className="space-y-4"
                    onSubmit={(e) => {
                        e.preventDefault();
                        setSuccess(true);
                    }}
                >
                    <div>
                        <label className="block text-xs font-mono text-slate-500 mb-1" htmlFor="username">USERNAME</label>
                        <input
                            id="username"
                            type="text"
                            required
                            className="w-full bg-slate-950 border border-slate-700 rounded px-3 py-2 text-sm focus:border-cyan-500 focus:outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-mono text-slate-500 mb-1" htmlFor="password">PASSWORD</label>
                        <input
                            id="password"
                            type="password"
                            required
                            className="w-full bg-slate-950 border border-slate-700 rounded px-3 py-2 text-sm focus:border-cyan-500 focus:outline-none"
                        />
                    </div>
                    <button
                        type="submit"
                        id="login-btn"
                        className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-mono text-sm py-2 rounded transition-colors"
                    >
                        AUTHENTICATE
                    </button>
                </form>
            ) : (
                <div id="success-msg" className="p-4 bg-green-900/20 border border-green-500/30 rounded text-green-400 font-mono text-sm">
                    Access Granted.
                </div>
            )}
        </div>
    );
}
