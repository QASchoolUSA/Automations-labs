'use client';

import Link from 'next/link';
import { ShieldCheck, Copy, Server, FileJson } from 'lucide-react';
import { useState } from 'react';

export default function AuthApiDocumentation() {
    const [copiedKey, setCopiedKey] = useState<string | null>(null);

    const copyToClipboard = (text: string, key: string) => {
        navigator.clipboard.writeText(text);
        setCopiedKey(key);
        setTimeout(() => setCopiedKey(null), 2000);
    };

    return (
        <div className="max-w-5xl mx-auto space-y-12 pb-12">
            <div className="flex items-center gap-4 border-b border-slate-800 pb-4">
                <Link href="/" className="text-slate-500 hover:text-cyan-400 font-mono transition-colors">
                    ← BACK TO MODULES
                </Link>
                <h1 className="text-2xl font-bold font-mono text-slate-100 flex items-center gap-3">
                    <ShieldCheck className="text-emerald-400" />
                    Authentication API
                </h1>
            </div>

            <div className="space-y-4">
                <p className="text-slate-400 max-w-3xl leading-relaxed">
                    All stateful API endpoints (Users, Bookings) require authorization.
                    Use this endpoint to exchange valid credentials for a Bearer token necessary to access the rest of the Matrix.
                </p>

                <div className="flex items-center gap-4 p-4 glass-panel rounded-lg border border-slate-700/50 inline-flex shadow-[0_0_15px_rgba(16,185,129,0.1)]">
                    <Server className="text-slate-500" size={20} />
                    <div>
                        <div className="text-[10px] font-mono text-slate-500 uppercase">Base URL</div>
                        <code className="text-sm font-mono text-emerald-400">http://localhost:3000/api/auth</code>
                    </div>
                    <button
                        onClick={() => copyToClipboard('http://localhost:3000/api/auth', 'base')}
                        className="ml-4 p-2 hover:bg-slate-800 rounded transition duration-200 text-slate-400 hover:text-white"
                    >
                        {copiedKey === 'base' ? <span className="text-xs text-emerald-400 font-mono">COPIED</span> : <Copy size={16} />}
                    </button>
                </div>
            </div>

            <div className="space-y-8">
                <EndpointCard
                    method="POST"
                    path="/api/auth/login"
                    summary="Authenticate test subject"
                    description="Submit known valid credentials to receive an authorization token. Default administrator credentials are: admin / password123."
                    auth="None"
                    requestBody={JSON.stringify({
                        username: "admin",
                        password: "password123"
                    }, null, 2)}
                    responseCode="200 OK"
                    responseBody={JSON.stringify({
                        success: true,
                        message: "Authentication successful",
                        token: "autolab-bearer-token-123"
                    }, null, 2)}
                    onCopy={() => copyToClipboard('POST /api/auth/login', 'post')}
                    copyState={copiedKey === 'post'}
                />
            </div>
        </div>
    );
}

function EndpointCard({ method, path, summary, description, auth, requestBody, responseCode, responseBody, onCopy, copyState }: any) {
    const methodColor = 'bg-blue-900/40 text-blue-400 border-blue-500/30';

    return (
        <div className="glass-panel border border-slate-700/60 rounded-xl overflow-hidden shadow-lg">
            <div className="bg-slate-900/80 p-4 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <span className={`font-mono font-bold text-sm px-3 py-1 rounded border ${methodColor}`}>
                        {method}
                    </span>
                    <span className="font-mono text-slate-300 text-lg">{path}</span>
                </div>
                <button
                    onClick={onCopy}
                    className="p-2 hover:bg-slate-800 rounded transition duration-200 text-slate-500 hover:text-white"
                >
                    {copyState ? <span className="text-xs text-emerald-400 font-mono">COPIED</span> : <Copy size={18} />}
                </button>
            </div>

            <div className="p-6 space-y-6 bg-slate-950/30">
                <div>
                    <h4 className="text-lg font-medium text-slate-200 mb-1">{summary}</h4>
                    <p className="text-sm text-slate-400">{description}</p>
                </div>

                {auth !== "None" && (
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-rose-500/20 bg-rose-900/10 text-rose-200/80 text-xs font-mono">
                        <svg className="w-4 h-4 text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                        {auth}
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {requestBody && (
                        <div className="space-y-2">
                            <div className="flex items-center gap-2 text-xs font-mono text-slate-500 uppercase tracking-widest pl-1">
                                <FileJson size={14} /> Request Payload (JSON)
                            </div>
                            <pre className="bg-[#0d1117] p-4 rounded-lg border border-slate-800 text-slate-300 font-mono text-xs overflow-x-auto selection:bg-emerald-500/30">
                                {requestBody}
                            </pre>
                        </div>
                    )}

                    <div className="space-y-2">
                        <div className="flex items-center gap-2 text-xs font-mono text-slate-500 uppercase tracking-widest pl-1">
                            <FileJson size={14} /> Expected Response <span className="text-emerald-400 bg-emerald-900/20 border border-emerald-500/20 px-2 py-0.5 rounded ml-2">{responseCode}</span>
                        </div>
                        <pre className="bg-[#0d1117] p-4 rounded-lg border border-slate-800 text-slate-300 font-mono text-xs overflow-x-auto selection:bg-emerald-500/30">
                            {responseBody}
                        </pre>
                    </div>
                </div>
            </div>
        </div>
    );
}
