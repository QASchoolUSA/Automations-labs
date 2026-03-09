'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Settings, CheckCircle } from 'lucide-react';

export default function ShadowDomPractice() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [isSuccess, setIsSuccess] = useState(false);

    useEffect(() => {
        // Define the custom element if it hasn't been defined yet
        if (typeof window !== 'undefined' && !customElements.get('auto-lab-component')) {
            class AutoLabComponent extends HTMLElement {
                constructor() {
                    super();
                    // Attach an OPEN shadow root so it CAN be pierced by tools like Playwright
                    const shadow = this.attachShadow({ mode: 'open' });

                    const wrapper = document.createElement('div');
                    wrapper.setAttribute('class', 'shadow-wrapper');
                    wrapper.innerHTML = `
                        <style>
                            .shadow-wrapper {
                                padding: 2rem;
                                background: linear-gradient(145deg, #0f172a, #1e293b);
                                border-radius: 0.75rem;
                                border: 1px solid rgba(6, 182, 212, 0.3);
                                color: #f1f5f9;
                                font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
                                box-shadow: inset 0 0 20px rgba(0,0,0,0.5);
                            }
                            h3 {
                                margin-top: 0;
                                color: #06b6d4;
                                font-size: 1.125rem;
                                border-bottom: 1px solid rgba(6, 182, 212, 0.2);
                                padding-bottom: 0.5rem;
                            }
                            p {
                                font-size: 0.875rem;
                                color: #94a3b8;
                                margin-bottom: 1.5rem;
                                line-height: 1.6;
                            }
                            .input-group {
                                margin-bottom: 1rem;
                            }
                            label {
                                display: block;
                                font-size: 0.75rem;
                                margin-bottom: 0.5rem;
                                color: #64748b;
                                text-transform: uppercase;
                                letter-spacing: 0.05em;
                            }
                            input {
                                width: 100%;
                                background: #0b0f19;
                                border: 1px solid #334155;
                                border-radius: 0.25rem;
                                padding: 0.75rem;
                                color: #e2e8f0;
                                font-family: inherit;
                                outline: none;
                                transition: border-color 0.2s;
                                box-sizing: border-box;
                            }
                            input:focus {
                                border-color: #06b6d4;
                            }
                            button {
                                background: #06b6d4;
                                color: #020617;
                                border: none;
                                padding: 0.75rem 1.5rem;
                                border-radius: 0.25rem;
                                font-family: inherit;
                                font-weight: bold;
                                cursor: pointer;
                                transition: background 0.2s, transform 0.1s;
                                margin-top: 0.5rem;
                            }
                            button:hover {
                                background: #22d3ee;
                            }
                            button:active {
                                transform: scale(0.98);
                            }
                            .error {
                                color: #f43f5e;
                                font-size: 0.75rem;
                                margin-top: 0.5rem;
                                display: none;
                            }
                        </style>
                        
                        <h3>SECURE COMPONENT ROOT</h3>
                        <p>This entire widget exists within a Shadow DOM boundary. Standard CSS selectors and XPath will not penetrate it from the main document.</p>
                        
                        <div class="input-group">
                            <label for="generate-token">Security Token</label>
                            <input type="text" id="generate-token" placeholder="Enter 'let-me-in'" />
                            <div class="error" id="token-error">Invalid token sequence</div>
                        </div>
                        
                        <button id="shadow-btn">VALIDATE & EXECUTE</button>
                    `;

                    // Add event listener to the button inside the shadow DOM
                    const btn = wrapper.querySelector('#shadow-btn');
                    const input = wrapper.querySelector('#generate-token') as HTMLInputElement;
                    const errorMsg = wrapper.querySelector('#token-error') as HTMLDivElement;

                    btn?.addEventListener('click', () => {
                        if (input.value === 'let-me-in') {
                            errorMsg.style.display = 'none';
                            // Dispatch a custom event OUT of the shadow DOM
                            this.dispatchEvent(new CustomEvent('shadowSuccess', {
                                bubbles: true,
                                composed: true // Required to cross the shadow boundary
                            }));
                        } else {
                            errorMsg.style.display = 'block';
                            input.style.borderColor = '#f43f5e';
                        }
                    });

                    shadow.appendChild(wrapper);
                }
            }

            customElements.define('auto-lab-component', AutoLabComponent);
        }

        // Listen for the custom event crossing the shadow boundary
        const handleSuccess = () => {
            setIsSuccess(true);
        };

        const container = containerRef.current;
        if (container) {
            container.addEventListener('shadowSuccess', handleSuccess);
        }

        return () => {
            if (container) {
                container.removeEventListener('shadowSuccess', handleSuccess);
            }
        };
    }, []);

    return (
        <div className="max-w-4xl mx-auto space-y-8 pb-12">
            <div className="flex items-center gap-4 border-b border-slate-800 pb-4">
                <Link href="/" className="text-slate-500 hover:text-cyan-400 font-mono transition-colors">
                    ← BACK TO MODULES
                </Link>
                <h1 className="text-2xl font-bold font-mono text-slate-100 flex items-center gap-3">
                    <Settings className="text-indigo-400" />
                    Shadow DOM Piercing
                </h1>
            </div>

            <div className="space-y-4">
                <p className="text-slate-400 max-w-3xl leading-relaxed">
                    Modern web applications frequently use Web Components to encapsulate styling and logic.
                    These components hide their HTML inside a <code className="bg-slate-900 px-1 rounded text-cyan-400 font-mono">#shadow-root</code>.
                </p>
                <p className="text-slate-400 max-w-3xl leading-relaxed">
                    Standard selectors like <code className="bg-slate-900 px-1 rounded text-purple-400 font-mono">document.querySelector</code> or top-level Playwright locators will not find elements inside a Shadow DOM.
                    Your automation tool must support piercing the shadow root.
                </p>

                <div className="bg-indigo-950/20 border border-indigo-500/20 p-4 rounded-lg my-4">
                    <h4 className="font-mono text-indigo-300 text-sm mb-2">TARGET OBJECTIVE:</h4>
                    <ul className="text-sm text-slate-400 space-y-2 list-disc list-inside">
                        <li>Locate the input field hidden inside the <code className="text-cyan-400">{'<auto-lab-component>'}</code></li>
                        <li>Type exactly <code className="text-emerald-400">let-me-in</code></li>
                        <li>Click the "VALIDATE & EXECUTE" button also inside the shadow boundary</li>
                    </ul>
                </div>
            </div>

            <div className="glass-panel p-8 rounded-xl border border-slate-700/50 relative overflow-hidden flex flex-col items-center justify-center min-h-[400px]">
                {/* Decorative Tech Background */}
                <div className="absolute inset-0 border-[0.5px] border-slate-800" style={{ backgroundImage: 'linear-gradient(to right, #1e293b 1px, transparent 1px), linear-gradient(to bottom, #1e293b 1px, transparent 1px)', backgroundSize: '40px 40px', opacity: 0.2 }}></div>

                {!isSuccess ? (
                    <div className="w-full max-w-md relative z-10" ref={containerRef}>
                        {/* The custom element will be appended here by a totally separate ref if we need it, or we can just render a div that has the dangerously set inner HTML. Wait, dangerouslySetInnerHTML takes an object `__html`. Let's just suppress the ts-ignore or properly type it. */}
                        {/* To avoid TypeScript complaining about custom elements, we render it via string injection */}
                        <div dangerouslySetInnerHTML={{ __html: '<auto-lab-component></auto-lab-component>' }} />
                    </div>
                ) : (
                    <div className="relative z-10 flex flex-col items-center justify-center text-center animate-in zoom-in duration-500">
                        <div className="w-20 h-20 rounded-full bg-emerald-900/30 flex items-center justify-center mb-6 border-2 border-emerald-500/50 shadow-[0_0_40px_rgba(16,185,129,0.3)]">
                            <CheckCircle className="w-10 h-10 text-emerald-400" />
                        </div>
                        <h2 className="text-3xl font-mono text-emerald-300 mb-2 tracking-tight">SHADOW ROOT PIERCED</h2>
                        <p className="text-slate-400 font-mono text-sm mb-8">Custom event successfully composed and bubbled out of the component.</p>

                        <button
                            onClick={() => setIsSuccess(false)}
                            className="text-slate-500 hover:text-cyan-400 font-mono text-xs hover:underline transition-colors"
                        >
                            RESET COMPONENT
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
