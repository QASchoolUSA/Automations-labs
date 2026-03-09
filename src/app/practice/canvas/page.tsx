'use client';

import Link from 'next/link';
import { useState, useRef, useEffect } from 'react';
import { PenTool, CheckCircle, RefreshCw } from 'lucide-react';

export default function CanvasPractice() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isDrawing, setIsDrawing] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    // We'll track the bounding box of the drawing to see if they drew a basic shape
    const [minX, setMinX] = useState(Infinity);
    const [maxX, setMaxX] = useState(-Infinity);
    const [minY, setMinY] = useState(Infinity);
    const [maxY, setMaxY] = useState(-Infinity);
    const [points, setPoints] = useState(0);

    // Set up canvas context
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        ctx.strokeStyle = '#06b6d4'; // Cyan
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

    }, []);

    const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        ctx.beginPath();
        ctx.moveTo(x, y);
        setIsDrawing(true);
        setPoints(1);
    };

    const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
        if (!isDrawing) return;

        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        ctx.lineTo(x, y);
        ctx.stroke();

        // Track extremities
        setMinX(prev => Math.min(prev, x));
        setMaxX(prev => Math.max(prev, x));
        setMinY(prev => Math.min(prev, y));
        setMaxY(prev => Math.max(prev, y));
        setPoints(p => p + 1);
    };

    const stopDrawing = () => {
        if (isDrawing) {
            setIsDrawing(false);

            // Validation Logic: Did they draw a decent sized signature?
            const width = maxX - minX;
            const height = maxY - minY;

            // To pass, the drawing must span at least 150px wide and 50px tall, and consist of at least 20 raw mousemove events
            if (width > 150 && height > 50 && points > 20) {
                setIsSuccess(true);
            }
        }
    };

    const clearCanvas = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Reset tracking
        setMinX(Infinity);
        setMaxX(-Infinity);
        setMinY(Infinity);
        setMaxY(-Infinity);
        setPoints(0);
        setIsSuccess(false);
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8 pb-12">
            <div className="flex items-center gap-4 border-b border-slate-800 pb-4">
                <Link href="/" className="text-slate-500 hover:text-cyan-400 font-mono transition-colors">
                    ← BACK TO MODULES
                </Link>
                <h1 className="text-2xl font-bold font-mono text-slate-100 flex items-center gap-3">
                    <PenTool className="text-rose-400" />
                    HTML5 Canvas & Mouse Events
                </h1>
            </div>

            <div className="space-y-4">
                <p className="text-slate-400 max-w-3xl leading-relaxed">
                    A <code className="bg-slate-900 px-1 rounded text-cyan-400 font-mono">{'<canvas>'}</code> element is a black box to traditional DOM locators.
                    You cannot find specific lines or text inside it using CSS selectors. To interact with it, automation scripts must synthesize raw mouse events (x/y coordinates).
                </p>
                <div className="bg-rose-950/20 border border-rose-500/20 p-4 rounded-lg my-4">
                    <h4 className="font-mono text-rose-300 text-sm mb-2">TARGET OBJECTIVE:</h4>
                    <ul className="text-sm text-slate-400 space-y-2 list-disc list-inside">
                        <li>Locate the canvas element.</li>
                        <li>Dispatch a `mousedown` event inside the canvas.</li>
                        <li>Dispatch a series of `mousemove` events to draw a "signature" (must be at least 150px wide and 50px tall).</li>
                        <li>Dispatch a `mouseup` event to submit the drawing for validation.</li>
                    </ul>
                </div>
            </div>

            {isSuccess && (
                <div className="bg-emerald-950/30 border border-emerald-500/50 p-6 rounded-xl flex items-center gap-4 animate-in fade-in slide-in-from-top-4 mb-8">
                    <div className="w-12 h-12 rounded-full bg-emerald-900/50 flex items-center justify-center flex-shrink-0">
                        <CheckCircle className="w-6 h-6 text-emerald-400" />
                    </div>
                    <div>
                        <h3 className="font-mono text-lg text-emerald-300 mb-1">BIOMETRICS ACCEPTED</h3>
                        <p className="text-slate-400 text-sm">Valid signature dimensions detected via continuous stroke.</p>
                    </div>
                </div>
            )}

            <div className="glass-panel p-8 rounded-xl border border-slate-700/50 flex flex-col items-center">
                <div className="w-full flex justify-between items-center mb-4">
                    <h3 className="font-mono text-slate-300">AUTHORIZATION PAD</h3>
                    <button
                        onClick={clearCanvas}
                        className="flex items-center gap-2 text-slate-500 hover:text-cyan-400 font-mono text-xs transition-colors"
                    >
                        <RefreshCw size={14} />
                        CLEAR
                    </button>
                </div>

                <div className="bg-slate-900 border-2 border-slate-700 rounded-lg p-2 shadow-inner w-full max-w-2xl relative">
                    <canvas
                        ref={canvasRef}
                        id="signature-pad"
                        width={600}
                        height={250}
                        className="bg-slate-[850] w-full h-[250px] cursor-crosshair rounded touch-none"
                        onMouseDown={startDrawing}
                        onMouseMove={draw}
                        onMouseUp={stopDrawing}
                        onMouseLeave={stopDrawing}
                    />

                    {/* Decorative crosshairs */}
                    <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-slate-600/50 pointer-events-none"></div>
                    <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-slate-600/50 pointer-events-none"></div>
                    <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-slate-600/50 pointer-events-none"></div>
                    <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-slate-600/50 pointer-events-none"></div>

                    {/* Signature line marker */}
                    <div className="absolute bottom-12 left-10 right-10 h-px bg-slate-700/50 pointer-events-none border-b border-dashed border-slate-800"></div>
                    <div className="absolute bottom-6 left-10 font-mono text-[10px] text-slate-600 pointer-events-none">SIGN HERE //</div>
                </div>

                <div className="w-full max-w-2xl mt-4 flex justify-between font-mono text-[10px] text-slate-500">
                    <div>STROKES DETECTED: {points}</div>
                    <div className="flex gap-4">
                        <span>W: {maxX !== -Infinity ? Math.round(maxX - minX) : 0}px</span>
                        <span>H: {maxY !== -Infinity ? Math.round(maxY - minY) : 0}px</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
