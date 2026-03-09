import Link from 'next/link';

export default function IFramesPractice() {
    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex items-center gap-4 border-b border-slate-800 pb-4">
                <Link href="/" className="text-slate-500 hover:text-cyan-400 font-mono transition-colors">
                    ← BACK TO MODULES
                </Link>
                <h1 className="text-2xl font-bold font-mono text-slate-100 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                    iFrames Core
                </h1>
            </div>

            <p className="text-slate-400">
                Practice interacting with elements inside nested and adjacent iFrames. This module tests your framework's ability to switch contexts correctly.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                {/* Frame 1: Simple Form */}
                <div className="glass-panel p-4 rounded-xl border border-slate-700/50 relative">
                    <div className="absolute top-2 left-2 px-2 py-0.5 bg-slate-800 rounded text-[10px] font-mono text-slate-400">
                        id="frame-login"
                    </div>
                    <iframe
                        id="frame-login"
                        name="frame-login"
                        src="/practice/iframes/frame-content-1"
                        className="w-full h-64 border border-slate-800 rounded-lg bg-slate-950 mt-4"
                        title="Login Frame"
                    />
                </div>

                {/* Frame 2: Nested Frames */}
                <div className="glass-panel p-4 rounded-xl border border-slate-700/50 relative">
                    <div className="absolute top-2 left-2 px-2 py-0.5 bg-slate-800 rounded text-[10px] font-mono text-slate-400">
                        id="frame-nested-parent"
                    </div>
                    <iframe
                        id="frame-nested-parent"
                        name="frame-nested-parent"
                        src="/practice/iframes/frame-content-2"
                        className="w-full h-80 border border-slate-800 rounded-lg bg-slate-950 mt-4"
                        title="Nested Parent Frame"
                    />
                </div>

            </div>
        </div>
    );
}
