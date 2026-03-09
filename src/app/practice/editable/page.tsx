'use client';

import { useState } from 'react';
import Link from 'next/link';

type CellData = { id: number; key: string; value: string; isEditing: boolean };

export default function EditablePractice() {
    const [cells, setCells] = useState<CellData[]>([
        { id: 1, key: 'SYSTEM_NAME', value: 'Autolab-Core-V1', isEditing: false },
        { id: 2, key: 'MAX_RETRIES', value: '5', isEditing: false },
        { id: 3, key: 'TIMEOUT_MS', value: '30000', isEditing: false },
        { id: 4, key: 'LOG_LEVEL', value: 'DEBUG', isEditing: false },
    ]);

    const handleDoubleClick = (id: number) => {
        setCells(cells.map(c => c.id === id ? { ...c, isEditing: true } : c));
    };

    const handleBlur = (id: number, newValue: string) => {
        setCells(cells.map(c => c.id === id ? { ...c, value: newValue, isEditing: false } : c));
    };

    const handleKeyDown = (e: React.KeyboardEvent, id: number, newValue: string) => {
        if (e.key === 'Enter') {
            handleBlur(id, newValue);
        }
        if (e.key === 'Escape') {
            // Revert editing state without saving
            setCells(cells.map(c => c.id === id ? { ...c, isEditing: false } : c));
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex items-center gap-4 border-b border-slate-800 pb-4">
                <Link href="/" className="text-slate-500 hover:text-cyan-400 font-mono transition-colors">
                    ← BACK TO MODULES
                </Link>
                <h1 className="text-2xl font-bold font-mono text-slate-100 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                    Editable Cells
                </h1>
            </div>

            <p className="text-slate-400">
                Practice identifying elements that require physical double-click events (`dblclick`) to transform into input fields.
            </p>

            <div className="glass-panel p-8 rounded-xl border border-slate-700/50">
                <h3 className="text-sm font-mono text-slate-400 mb-6 uppercase tracking-wider flex items-center justify-between">
                    <span>Environment Config</span>
                    <span className="text-xs bg-slate-800 px-2 py-1 rounded text-slate-500">Live Editing Enabled</span>
                </h3>

                <div className="space-y-2 font-mono">
                    {cells.map(cell => (
                        <div
                            key={cell.id}
                            className="flex items-center border border-slate-800 bg-slate-900/50 rounded-md overflow-hidden hover:border-slate-600 transition-colors group"
                            id={`config-row-${cell.id}`}
                        >
                            <div className="w-1/3 p-3 bg-slate-900 border-r border-slate-800 text-slate-500 text-sm">
                                {cell.key}
                            </div>

                            <div className="flex-1 p-0 relative">
                                {/* The tricky part: text is normally just a span until double clicked */}
                                {!cell.isEditing ? (
                                    <div
                                        className="w-full h-full p-3 text-cyan-400 text-sm cursor-pointer hover:bg-slate-800/50 transition-colors flex items-center justify-between editable-cell-read"
                                        onDoubleClick={() => handleDoubleClick(cell.id)}
                                        data-cell-id={cell.id}
                                    >
                                        <span>{cell.value}</span>
                                        <span className="text-[10px] text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity uppercase px-2 bg-slate-950 rounded">Dbl-Click to Edit</span>
                                    </div>
                                ) : (
                                    <input
                                        autoFocus
                                        defaultValue={cell.value}
                                        className="w-full h-full p-3 bg-cyan-950/30 text-cyan-300 text-sm border-none focus:outline-none focus:ring-1 focus:ring-cyan-500 editable-cell-write"
                                        onBlur={(e) => handleBlur(cell.id, e.target.value)}
                                        onKeyDown={(e) => handleKeyDown(e, cell.id, (e.target as HTMLInputElement).value)}
                                    />
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
