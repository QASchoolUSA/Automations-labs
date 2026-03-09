import Link from 'next/link';

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto space-y-12">
      <section className="relative">
        <div className="absolute -top-10 -left-10 w-40 h-40 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="glass-panel rounded-2xl p-8 md:p-12 relative overflow-hidden border-cyan-500/30">
          <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center justify-between">
            <div className="flex-1 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass border border-cyan-500/30 text-xs font-mono text-cyan-400 mb-2 shadow-[0_0_10px_rgba(6,182,212,0.2)]">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                ENVIRONMENT INSTANTIATED
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                <span className="neon-text-cyan">Automation</span> <span className="text-slate-400 font-light">Laboratory</span>
              </h1>
              <p className="text-lg text-slate-400 max-w-2xl leading-relaxed">
                Welcome to the ultimate proving ground. A state-of-the-art environment engineered to test the absolute limits of automated scripts—from robust end-to-end flows to the most fragile edge cases.
              </p>

              <div className="flex gap-4 pt-4">
                <Link href="/practice/iframes" className="glass px-6 py-3 rounded-lg font-mono text-sm hover:bg-cyan-950/50 hover:border-cyan-500/50 transition-all text-cyan-50">
                  INITIATE PROTOCOLS
                </Link>
              </div>
            </div>

            {/* Decorative Tech Graphic */}
            <div className="w-full md:w-auto flex justify-center">
              <div className="relative w-48 h-48">
                <div className="absolute inset-0 border-2 border-dashed border-cyan-500/20 rounded-full animate-[spin_20s_linear_infinite]"></div>
                <div className="absolute inset-4 border-2 border-cyan-500/40 rounded-full shadow-[0_0_15px_rgba(6,182,212,0.3)]"></div>
                <div className="absolute inset-10 border border-purple-500/30 rounded-full animate-[spin_10s_linear_infinite_reverse]"></div>
                <div className="absolute inset-0 flex items-center justify-center font-mono text-2xl font-bold text-slate-100 neon-text-cyan">
                  100%
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-xl font-mono text-slate-200 uppercase tracking-widest border-b border-slate-800 pb-2">
          Diagnostic Modules
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <ModuleCard
            title="iFrames Core"
            href="/practice/iframes"
            description="Deeply nested and side-by-side frames. Master context switching and cross-frame element resolution."
            color="border-cyan-500/50"
            glow="group-hover:shadow-[0_0_20px_rgba(6,182,212,0.2)]"
          />
          <ModuleCard
            title="Data Grids"
            href="/practice/tables"
            description="Massive, dynamically populating tables requiring complex locators, sorting logic, and state validation."
            color="border-purple-500/50"
            glow="group-hover:shadow-[0_0_20px_rgba(168,85,247,0.2)]"
          />
          <ModuleCard
            title="Button Matrices"
            href="/practice/buttons"
            description="Intercepted clicks, invisible overlays, and elements that react only after erratic backend delays."
            color="border-rose-500/50"
            glow="group-hover:shadow-[0_0_20px_rgba(244,63,94,0.2)]"
          />
          <ModuleCard
            title="I/O Streams"
            href="/practice/upload-download"
            description="Drag-and-drop zones, shadowed inputs, and asynchronous download interceptions."
            color="border-emerald-500/50"
            glow="group-hover:shadow-[0_0_20px_rgba(16,185,129,0.2)]"
          />
          <ModuleCard
            title="Modals & Dialogs"
            href="/practice/dialogs"
            description="Browser native alerts and complex React-based focus traps that challenge script synchronicity."
            color="border-amber-500/50"
            glow="group-hover:shadow-[0_0_20px_rgba(245,158,11,0.2)]"
          />
          <ModuleCard
            title="Complex Forms"
            href="/practice/forms"
            description="Brittle validation, chaotic dropdowns, masking, and multi-step wizard orchestrations."
            color="border-blue-500/50"
            glow="group-hover:shadow-[0_0_20px_rgba(59,130,246,0.2)]"
          />
          <ModuleCard
            title="Shadow DOM Piercing"
            href="/practice/shadow-dom"
            description="Enclosed custom web components. Standard locators will bounce off. You must pierce the root."
            color="border-zinc-500/50"
            glow="group-hover:shadow-[0_0_20px_rgba(113,113,122,0.2)]"
          />
          <ModuleCard
            title="Drag & Drop"
            href="/practice/drag-drop"
            description="HTML5 drag events vs continuous mouse coordinate synthesized drag operations."
            color="border-pink-500/50"
            glow="group-hover:shadow-[0_0_20px_rgba(236,72,153,0.2)]"
          />
          <ModuleCard
            title="Infinite Scrolling"
            href="/practice/infinite-scroll"
            description="Virtual DOM lazy loading. Scroll intersections trigger XHR fetching of missing elements."
            color="border-amber-500/50"
            glow="group-hover:shadow-[0_0_20px_rgba(245,158,11,0.2)]"
          />
          <ModuleCard
            title="Hover & Tooltips"
            href="/practice/hover"
            description="Ephemeral DOM elements that disappear instantly on mouse leave. Stale element reference city."
            color="border-violet-500/50"
            glow="group-hover:shadow-[0_0_20px_rgba(139,92,246,0.2)]"
          />
          <ModuleCard
            title="HTML5 Canvas"
            href="/practice/canvas"
            description="Black box drawing. Dispatch raw X/Y coordinate mouse events to construct a valid signature."
            color="border-rose-500/50"
            glow="group-hover:shadow-[0_0_20px_rgba(244,63,94,0.2)]"
          />
        </div>
      </section>

      <section className="space-y-6 pb-12">
        <h2 className="text-xl font-mono text-slate-200 uppercase tracking-widest border-b border-slate-800 pb-2">
          API Interfaces (CRUD)
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ModuleCard
            title="Authentication API"
            href="/practice/api/auth"
            description="Acquire bearer tokens necessary for interacting with the protected endpoints in this Matrix."
            color="border-emerald-500/50"
            glow="group-hover:shadow-[0_0_20px_rgba(16,185,129,0.2)]"
          />
          <ModuleCard
            title="Booking Matrix API"
            href="/practice/api/bookings"
            description="Swagger-style documentation. Understand endpoint relations, complex payload structures, and foreign key requirements."
            color="border-indigo-500/50"
            glow="group-hover:shadow-[0_0_20px_rgba(99,102,241,0.2)]"
          />
          <ModuleCard
            title="User Registry API"
            href="/practice/api/users"
            description="Complete CRUD API documentation for the User entity database. Required blueprint for the Booking matrix."
            color="border-indigo-500/50"
            glow="group-hover:shadow-[0_0_20px_rgba(99,102,241,0.2)]"
          />
        </div>
      </section>
    </div>
  );
}

function ModuleCard({ title, href, description, color, glow }: { title: string, href: string, description: string, color: string, glow: string }) {
  return (
    <Link href={href} className={`block group rounded-xl glass-panel p-6 border-l-4 ${color} transition-all duration-300 hover:-translate-y-1 ${glow}`}>
      <div className="flex justify-between items-start mb-4">
        <h3 className="font-mono text-lg text-slate-100 group-hover:text-white transition-colors">{title}</h3>
        <span className="text-slate-600 group-hover:text-cyan-400 transition-colors font-mono">→</span>
      </div>
      <p className="text-sm text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors">
        {description}
      </p>
    </Link>
  );
}
