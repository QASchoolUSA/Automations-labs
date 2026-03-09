export default function FrameTwoParent() {
    return (
        <div className="p-6 bg-slate-900 border-2 border-dashed border-purple-500/30 rounded-lg min-h-screen">
            <h2 className="text-white font-mono mb-4">Level 1: System Access</h2>
            <p className="text-sm text-slate-400 mb-4">You are inside the parent frame. The target button is in the next level down.</p>

            <div className="bg-slate-950 p-2 rounded-lg border border-slate-800">
                <div className="text-[10px] text-slate-500 font-mono mb-1">id="frame-nested-child"</div>
                <iframe
                    id="frame-nested-child"
                    src="/practice/iframes/frame-content-3"
                    className="w-full h-40 border border-slate-700 rounded bg-slate-900"
                    title="Nested Child Frame"
                />
            </div>
        </div>
    );
}
