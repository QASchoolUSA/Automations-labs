'use client';

import Link from 'next/link';
import { useState } from 'react';
import { MousePointer2, GripHorizontal, CheckCircle } from 'lucide-react';

type Item = { id: string; content: string; status: 'todo' | 'done' };

export default function DragDropPractice() {
    const [items, setItems] = useState<Item[]>([
        { id: 'item-1', content: 'Calibrate Sensor Array', status: 'todo' },
        { id: 'item-2', content: 'Initialize Warp Core', status: 'todo' },
        { id: 'item-3', content: 'DECRYPT_PROTOCOL_7', status: 'todo' }, // The target item
        { id: 'item-4', content: 'Route Auxiliary Power', status: 'todo' },
    ]);
    const [draggedItem, setDraggedItem] = useState<string | null>(null);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleDragStart = (e: React.DragEvent, id: string) => {
        setDraggedItem(id);
        // Essential for Firefox and some automation tools relying on native HTML5 drag data payload
        e.dataTransfer.setData('text/plain', id);
        e.dataTransfer.effectAllowed = 'move';

        // Add a class to the dragging item for pure CSS visual feedback
        const el = e.target as HTMLElement;
        setTimeout(() => el.classList.add('opacity-50', 'ring-2', 'ring-cyan-500'), 0);
    };

    const handleDragEnd = (e: React.DragEvent) => {
        setDraggedItem(null);
        const el = e.target as HTMLElement;
        el.classList.remove('opacity-50', 'ring-2', 'ring-cyan-500');
    };

    const handleDragOver = (e: React.DragEvent) => {
        // Essential: Prevent default to allow dropping
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
    };

    const handleDrop = (e: React.DragEvent, targetStatus: 'todo' | 'done') => {
        e.preventDefault();
        const id = e.dataTransfer.getData('text/plain') || draggedItem;

        if (!id) return;

        setItems(prev => prev.map(item => {
            if (item.id === id) {
                // If it's the target item and we dropped it in DONE
                if (id === 'item-3' && targetStatus === 'done') {
                    setIsSuccess(true);
                }
                return { ...item, status: targetStatus };
            }
            return item;
        }));

        setDraggedItem(null);
    };

    const todos = items.filter(i => i.status === 'todo');
    const dones = items.filter(i => i.status === 'done');

    return (
        <div className="max-w-4xl mx-auto space-y-8 pb-12">
            <div className="flex items-center gap-4 border-b border-slate-800 pb-4">
                <Link href="/" className="text-slate-500 hover:text-cyan-400 font-mono transition-colors">
                    ← BACK TO MODULES
                </Link>
                <h1 className="text-2xl font-bold font-mono text-slate-100 flex items-center gap-3">
                    <MousePointer2 className="text-pink-400" />
                    Drag & Drop
                </h1>
            </div>

            <div className="space-y-4">
                <p className="text-slate-400 max-w-3xl leading-relaxed">
                    Automating drag-and-drop operations is notoriously flaky. Depending on the framework and the frontend implementation (HTML5 Native vs Mouse/Pointer Events vs library like react-dnd), simple `.dragTo()` commands often fail silently.
                </p>

                <div className="bg-pink-950/20 border border-pink-500/20 p-4 rounded-lg my-4">
                    <h4 className="font-mono text-pink-300 text-sm mb-2">TARGET OBJECTIVE:</h4>
                    <ul className="text-sm text-slate-400 space-y-2 list-disc list-inside">
                        <li>Locate the card containing <code className="text-emerald-400">DECRYPT_PROTOCOL_7</code> in the TODO column.</li>
                        <li>Drag it securely into the DONE column.</li>
                        <li>Avoid accidentally dropping it outside the drop zone, which will reset the interaction.</li>
                    </ul>
                </div>
            </div>

            {isSuccess && (
                <div className="bg-emerald-950/30 border border-emerald-500/50 p-6 rounded-xl flex items-center gap-4 animate-in fade-in slide-in-from-top-4 mb-8">
                    <div className="w-12 h-12 rounded-full bg-emerald-900/50 flex items-center justify-center flex-shrink-0">
                        <CheckCircle className="w-6 h-6 text-emerald-400" />
                    </div>
                    <div>
                        <h3 className="font-mono text-lg text-emerald-300 mb-1">PROTOCOL DECRYPTED</h3>
                        <p className="text-slate-400 text-sm">Drag and drop sequence successfully evaluated.</p>
                    </div>
                    <button
                        onClick={() => {
                            setIsSuccess(false);
                            setItems(items.map(i => ({ ...i, status: 'todo' })));
                        }}
                        className="ml-auto px-4 py-2 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-900/30 rounded font-mono text-xs transition-colors"
                    >
                        RESET BOARD
                    </button>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* TODO Column */}
                <div
                    className="glass-panel p-6 rounded-xl border border-slate-700/50 min-h-[400px] flex flex-col"
                    onDragOver={handleDragOver}
                    onDrop={(e) => handleDrop(e, 'todo')}
                    id="column-todo"
                >
                    <h3 className="font-mono text-slate-300 text-lg mb-6 border-b border-slate-700/50 pb-2 flex justify-between">
                        PENDING TASKS <span className="text-slate-500 text-sm">{todos.length}</span>
                    </h3>

                    <div className="flex-1 space-y-4">
                        {todos.map(item => (
                            <div
                                key={item.id}
                                id={item.id}
                                draggable
                                onDragStart={(e) => handleDragStart(e, item.id)}
                                onDragEnd={handleDragEnd}
                                className="bg-slate-800 border border-slate-600 p-4 rounded-lg cursor-grab active:cursor-grabbing hover:border-cyan-500/50 hover:bg-slate-700 transition-colors group flex items-start gap-3"
                            >
                                <GripHorizontal className="text-slate-500 mt-0.5 group-hover:text-cyan-400 transition-colors" size={16} />
                                <span className="font-mono text-sm text-slate-200">{item.content}</span>
                            </div>
                        ))}
                        {todos.length === 0 && (
                            <div className="h-full flex items-center justify-center text-slate-600 font-mono text-sm border-2 border-dashed border-slate-700 rounded-lg">
                                Empty
                            </div>
                        )}
                    </div>
                </div>

                {/* DONE Column */}
                <div
                    className="glass-panel p-6 rounded-xl border border-dashed border-emerald-500/30 min-h-[400px] flex flex-col bg-emerald-950/10"
                    onDragOver={handleDragOver}
                    onDrop={(e) => handleDrop(e, 'done')}
                    id="column-done"
                >
                    <h3 className="font-mono text-emerald-400 text-lg mb-6 border-b border-emerald-900/50 pb-2 flex justify-between">
                        EXECUTED TASKS <span className="text-emerald-700 text-sm">{dones.length}</span>
                    </h3>

                    <div className="flex-1 space-y-4">
                        {dones.map(item => (
                            <div
                                key={item.id}
                                id={item.id}
                                draggable
                                onDragStart={(e) => handleDragStart(e, item.id)}
                                onDragEnd={handleDragEnd}
                                className="bg-emerald-900/20 border border-emerald-700 p-4 rounded-lg cursor-grab active:cursor-grabbing hover:bg-emerald-800/20 transition-colors group flex items-start gap-3"
                            >
                                <GripHorizontal className="text-emerald-700 mt-0.5" size={16} />
                                <span className="font-mono text-sm text-emerald-200 line-through opacity-70">{item.content}</span>
                            </div>
                        ))}
                        {dones.length === 0 && (
                            <div className="h-full flex items-center justify-center text-emerald-900 font-mono text-sm">
                                Drop Items Here
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
