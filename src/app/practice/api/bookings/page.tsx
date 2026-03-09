'use client';

import Link from 'next/link';
import { BookOpen, Copy, Server, FileJson } from 'lucide-react';
import { useState } from 'react';

export default function BookingsApiDocumentation() {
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
                    <BookOpen className="text-cyan-400" />
                    Booking Matrix API Documentation
                </h1>
            </div>

            <div className="space-y-4">
                <p className="text-slate-400 max-w-3xl leading-relaxed">
                    The Booking Matrix API provides relational data endpoints. Bookings are strictly tied to User entities.
                    All operations require a valid <code className="text-slate-300 font-mono bg-slate-900 px-1 rounded">userId</code> foreign key reference.
                </p>

                <div className="flex items-center gap-4 p-4 glass-panel rounded-lg border border-slate-700/50 inline-flex shadow-[0_0_15px_rgba(6,182,212,0.1)]">
                    <Server className="text-slate-500" size={20} />
                    <div>
                        <div className="text-[10px] font-mono text-slate-500 uppercase">Base URL</div>
                        <code className="text-sm font-mono text-cyan-400">http://localhost:3000/api/bookings</code>
                    </div>
                    <button
                        onClick={() => copyToClipboard('http://localhost:3000/api/bookings', 'base')}
                        className="ml-4 p-2 hover:bg-slate-800 rounded transition duration-200 text-slate-400 hover:text-white"
                    >
                        {copiedKey === 'base' ? <span className="text-xs text-emerald-400 font-mono">COPIED</span> : <Copy size={16} />}
                    </button>
                </div>
            </div>

            <div className="space-y-8">

                <EndpointCard
                    method="GET"
                    path="/api/bookings"
                    summary="Retrieve and filter matrix bookings"
                    description="Returns all bookings. Supports URL query parameters for filtering: `?firstname=[string]&lastname=[string]`."
                    auth="Bearer Token Required: `autolab-bearer-token-123`"
                    responseCode="200 OK"
                    responseBody={JSON.stringify({
                        data: [
                            {
                                id: "uuid-string",
                                userId: "uuid-from-users",
                                date: "2024-12-01",
                                status: "Confirmed",
                                notes: "VIP request",
                                createdAt: "2024-01-01T00:00:00.000Z",
                                firstName: "Subject",
                                lastName: "Zero",
                                email: "sub0@autolab.io"
                            }
                        ]
                    }, null, 2)}
                    onCopy={() => copyToClipboard('GET /api/bookings', 'get-all')}
                    copyState={copiedKey === 'get-all'}
                />

                <EndpointCard
                    method="POST"
                    path="/api/bookings"
                    summary="Allocate a new matrix booking"
                    description="Creates a new booking tied to a specific user. Fails with 400 Bad Request if the `userId` does not exist in the Users database."
                    auth="Bearer Token Required: `autolab-bearer-token-123`"
                    requestBody={JSON.stringify({
                        userId: "string (valid user UUID)",
                        date: "string (YYYY-MM-DD)",
                        status: "string (Pending | Confirmed | Cancelled)",
                        notes: "string (optional)"
                    }, null, 2)}
                    responseCode="201 Created"
                    responseBody={JSON.stringify({
                        id: "uuid-generated",
                        userId: "string",
                        date: "string",
                        status: "string",
                        notes: "string"
                    }, null, 2)}
                    onCopy={() => copyToClipboard('POST /api/bookings', 'post')}
                    copyState={copiedKey === 'post'}
                />

                <EndpointCard
                    method="GET"
                    path="/api/bookings/[id]"
                    summary="Retrieve specific booking by ID"
                    description="Fetch a single booking entity along with its joined User data."
                    auth="Bearer Token Required: `autolab-bearer-token-123`"
                    responseCode="200 OK"
                    responseBody={JSON.stringify({ data: { id: "uuid", userId: "...", date: "...", status: "...", firstName: "..." } }, null, 2)}
                    onCopy={() => copyToClipboard('GET /api/bookings/[id]', 'get-id')}
                    copyState={copiedKey === 'get-id'}
                />

                <EndpointCard
                    method="PUT"
                    path="/api/bookings/[id]"
                    summary="Modify booking state"
                    description="Update the date, status, or notes of an existing booking. You cannot change the `userId` after creation."
                    auth="Bearer Token Required: `autolab-bearer-token-123`"
                    requestBody={JSON.stringify({ date: "optional", status: "optional text", notes: "optional" }, null, 2)}
                    responseCode="200 OK"
                    responseBody={JSON.stringify({ id: "uuid", date: "updated", status: "updated", notes: "updated" }, null, 2)}
                    onCopy={() => copyToClipboard('PUT /api/bookings/[id]', 'put-id')}
                    copyState={copiedKey === 'put-id'}
                />

                <EndpointCard
                    method="DELETE"
                    path="/api/bookings/[id]"
                    summary="Purge matrix booking"
                    description="Hard deletes a booking record from the database."
                    auth="Bearer Token Required: `autolab-bearer-token-123`"
                    responseCode="204 No Content"
                    onCopy={() => copyToClipboard('DELETE /api/bookings/[id]', 'del-id')}
                    copyState={copiedKey === 'del-id'}
                />

            </div>
        </div>
    );
}

// Helper Component for consistent endpoint rendering
function EndpointCard({ method, path, summary, description, auth, requestBody, responseCode, responseBody, onCopy, copyState }: any) {
    const methodColor =
        method === 'GET' ? 'bg-emerald-900/40 text-emerald-400 border-emerald-500/30' :
            method === 'POST' ? 'bg-cyan-900/40 text-cyan-400 border-cyan-500/30' :
                method === 'PUT' ? 'bg-amber-900/40 text-amber-400 border-amber-500/30' :
                    'bg-rose-900/40 text-rose-400 border-rose-500/30';

    return (
        <div className="glass-panel border border-slate-700/60 rounded-xl overflow-hidden shadow-lg">
            {/* Header */}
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

            {/* Body */}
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

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {requestBody && (
                        <div className="space-y-2">
                            <div className="flex items-center gap-2 text-xs font-mono text-slate-500 uppercase tracking-widest pl-1">
                                <FileJson size={14} /> Request Payload (JSON)
                            </div>
                            <pre className="bg-[#0d1117] p-4 rounded-lg border border-slate-800 text-slate-300 font-mono text-xs overflow-x-auto selection:bg-cyan-500/30">
                                {requestBody}
                            </pre>
                        </div>
                    )}

                    <div className={`space-y-2 ${!requestBody ? 'lg:col-span-2' : ''}`}>
                        <div className="flex items-center gap-2 text-xs font-mono text-slate-500 uppercase tracking-widest pl-1">
                            <FileJson size={14} /> Expected Response <span className="text-emerald-400 bg-emerald-900/20 border border-emerald-500/20 px-2 py-0.5 rounded ml-2">{responseCode}</span>
                        </div>
                        {responseBody ? (
                            <pre className="bg-[#0d1117] p-4 rounded-lg border border-slate-800 text-slate-300 font-mono text-xs overflow-x-auto selection:bg-cyan-500/30">
                                {responseBody}
                            </pre>
                        ) : (
                            <div className="bg-[#0d1117] p-4 rounded-lg border border-slate-800 text-slate-500 font-mono text-xs italic text-center">
                                Empty body returned
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
