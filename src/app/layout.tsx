import type { Metadata } from 'next';
import { Inter, Roboto_Mono } from 'next/font/google';
import './globals.css';
import Link from 'next/link';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const robotoMono = Roboto_Mono({ subsets: ['latin'], variable: '--font-roboto-mono' });

export const metadata: Metadata = {
  title: 'Automation Practice Lab',
  description: 'A premium Next.js platform for practicing UI and API automation.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${robotoMono.variable} font-sans antialiased text-slate-300`}>
        <div className="flex h-screen overflow-hidden">
          
          {/* Sidebar Navigation */}
          <aside className="w-64 glass-panel border-r border-slate-800 flex flex-col hidden md:flex z-10 relative">
            <div className="p-6 border-b border-slate-800/50 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-500/10" />
              <h1 className="text-xl font-bold font-mono text-white neon-text-cyan relative z-10 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                Autolab.io
              </h1>
              <p className="text-xs text-slate-400 mt-1 font-mono tracking-wider">TEST SUBJECT 0x1</p>
            </div>
            
            <nav className="flex-1 overflow-y-auto p-4 space-y-1">
              <div className="mb-4">
                <h3 className="text-xs uppercase text-slate-500 font-semibold mb-2 ml-2">Core Hub</h3>
                <NavLink href="/">Dashboard</NavLink>
              </div>
              
              <div className="mb-4">
                <h3 className="text-xs uppercase text-slate-500 font-semibold mb-2 ml-2">UI Challenges</h3>
                <NavLink href="/practice/iframes">iFrames Core</NavLink>
                <NavLink href="/practice/tables">Data Grids</NavLink>
                <NavLink href="/practice/buttons">Button Matrices</NavLink>
                <NavLink href="/practice/upload-download">I/O Streams</NavLink>
                <NavLink href="/practice/dialogs">Modals & Dialogs</NavLink>
                <NavLink href="/practice/forms">Complex Forms</NavLink>
                <NavLink href="/practice/editable">Editable Cells</NavLink>
              </div>
              
              <div className="mb-4">
                <h3 className="text-xs uppercase text-slate-500 font-semibold mb-2 ml-2">API Challenges</h3>
                <NavLink href="/practice/api/bookings">Booking Matrix</NavLink>
                <NavLink href="/practice/api/users">User Registry</NavLink>
              </div>
            </nav>
            
            <div className="p-4 border-t border-slate-800 text-xs text-center text-slate-500 font-mono">
              V1.0.0-ALPHA
            </div>
          </aside>

          {/* Main Content Area */}
          <main className="flex-1 flex flex-col overflow-hidden relative">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] pointer-events-none" />
            <header className="h-16 glass border-b border-slate-800 flex items-center px-6 z-10">
              <div className="w-full flex justify-between items-center">
                <div className="max-w-md w-full relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                     <span className="text-slate-500">§</span>
                  </div>
                  <input
                    type="text"
                    disabled
                    id="global-search-disabled"
                    className="block w-full pl-10 pr-3 py-2 border border-slate-700 rounded-md leading-5 bg-slate-900/50 text-slate-300 placeholder-slate-500 focus:outline-none sm:text-sm transition duration-150 ease-in-out font-mono cursor-not-allowed"
                    placeholder="Search modules... [DISABLED]"
                  />
                </div>
                <div className="flex items-center gap-4">
                   <div className="text-xs font-mono px-3 py-1 rounded bg-green-500/10 text-green-400 border border-green-500/20">
                     SYSTEM: ONLINE
                   </div>
                </div>
              </div>
            </header>
            <div className="flex-1 overflow-y-auto p-6 md:p-8 relative z-0">
               {children}
            </div>
          </main>
        </div>
      </body>
    </html>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link 
      href={href}
      className={`block px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 
                 text-slate-400 hover:bg-slate-800 hover:text-white hover:pl-4
                 border border-transparent hover:border-slate-700
                 group relative`}
    >
      <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-0 bg-cyan-400 group-hover:h-full transition-all duration-300 rounded-r-full opacity-0 group-hover:opacity-100"></span>
      {children}
    </Link>
  );
}
