'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AlertTriangle, CheckCircle } from 'lucide-react';

export default function FormsPractice() {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        protocol: '',
        sector: '',
        overrideCode: '',
        termsAgreed: false
    });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);

    const validateStep1 = () => {
        const newErrors: Record<string, string> = {};
        if (!formData.protocol) newErrors.protocol = "Protocol identifier required.";
        if (!formData.sector) newErrors.sector = "Target sector must be selected.";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const validateStep2 = () => {
        const newErrors: Record<string, string> = {};
        if (formData.overrideCode.length < 5) newErrors.overrideCode = "Code must be at least 5 alphanumeric characters.";
        if (!formData.termsAgreed) newErrors.termsAgreed = "You must acknowledge the risks.";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const nextStep = () => {
        if (step === 1 && validateStep1()) {
            setStep(2);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validateStep2()) {
            setIsSubmitting(true);
            // Simulate network request
            setTimeout(() => {
                setIsSubmitting(false);
                setSuccess(true);
            }, 2500);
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
                    Complex Forms
                </h1>
            </div>

            <p className="text-slate-400">
                Practice multi-step validations, custom dropdowns (non-native selects), and asynchronous submissions.
            </p>

            <div className="glass-panel p-8 rounded-xl border border-slate-700/50 relative">
                {/* Decorative Grid Background */}
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.02] pointer-events-none rounded-xl overflow-hidden" />

                {!success ? (
                    <div className="relative z-10">

                        {/* Progress Bar */}
                        <div className="flex items-center justify-between mb-8 relative">
                            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-0.5 bg-slate-800 -z-10"></div>
                            <div
                                className="absolute left-0 top-1/2 -translate-y-1/2 h-0.5 bg-cyan-500 transition-all duration-500 -z-10"
                                style={{ width: step === 1 ? '0%' : '100%' }}
                            ></div>
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-mono text-sm shadow-[0_0_10px_rgba(6,182,212,0.5)] bg-slate-950 border-2 border-cyan-500 text-cyan-400`}>
                                1
                            </div>
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-mono text-sm transition-colors duration-500 ${step === 2 ? 'bg-slate-950 border-2 border-cyan-500 text-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.5)]' : 'bg-slate-900 border-2 border-slate-700 text-slate-500'}`}>
                                2
                            </div>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">

                            {/* STEP 1 */}
                            <div className={step === 1 ? 'block animate-in fade-in slide-in-from-right-4' : 'hidden'}>
                                <h2 className="text-lg font-mono text-white mb-6 border-b border-slate-800 pb-2">Phase 1: Configuration</h2>

                                <div className="space-y-5 pb-32">
                                    <div>
                                        <label htmlFor="protocol" className="block text-xs font-mono text-slate-400 mb-1">ROUTING PROTOCOL</label>
                                        <input
                                            id="protocol"
                                            value={formData.protocol}
                                            onChange={e => setFormData({ ...formData, protocol: e.target.value })}
                                            className={`w-full bg-slate-900 border ${errors.protocol ? 'border-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.2)]' : 'border-slate-700'} rounded p-3 text-sm focus:outline-none focus:border-cyan-500 font-mono`}
                                            placeholder="e.g. OMEGA-7"
                                        />
                                        {errors.protocol && <p className="text-[10px] font-mono text-rose-400 mt-1 flex items-center gap-1"><AlertTriangle size={12} /> {errors.protocol}</p>}
                                    </div>

                                    {/* Custom "Select" (often breaks simple automation scripts that look for natively <select>) */}
                                    <div>
                                        <label className="block text-xs font-mono text-slate-400 mb-1">TARGET SECTOR</label>
                                        <div className="relative group cursor-pointer" id="sector-dropdown-container">
                                            <input
                                                type="hidden"
                                                name="sector"
                                                id="sector-hidden-input"
                                                value={formData.sector}
                                            />
                                            <div className={`w-full bg-slate-900 border ${errors.sector ? 'border-rose-500' : 'border-slate-700'} rounded p-3 text-sm font-mono text-slate-300 flex justify-between items-center`}>
                                                <span id="sector-display">{formData.sector || 'Select Sector...'}</span>
                                                <span className="text-slate-500 text-[10px]">▼</span>
                                            </div>

                                            {/* Custom Dropdown Options */}
                                            <div className="absolute top-full left-0 w-full mt-1 bg-slate-800 border border-cyan-500/30 rounded shadow-xl hidden group-hover:block z-20">
                                                {['ALPHA-QUADRANT', 'BETA-ZONE', 'GAMMA-STATION'].map(sec => (
                                                    <div
                                                        key={sec}
                                                        className="p-3 text-sm font-mono text-slate-300 border-b border-slate-700/50 hover:bg-cyan-900/40 hover:text-cyan-100 transition-colors last:border-b-0"
                                                        onClick={() => setFormData({ ...formData, sector: sec })}
                                                        data-value={sec}
                                                    >
                                                        {sec}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                        {errors.sector && <p className="text-[10px] font-mono text-rose-400 mt-1 flex items-center gap-1"><AlertTriangle size={12} /> {errors.sector}</p>}
                                    </div>

                                    <div className="pt-4 flex justify-end">
                                        <button
                                            type="button"
                                            onClick={nextStep}
                                            id="btn-next-step"
                                            className="px-6 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-600 rounded text-slate-200 font-mono text-sm transition-colors relative z-0"
                                        >
                                            PROCEED TO OVERRIDE →
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* STEP 2 */}
                            <div className={step === 2 ? 'block animate-in fade-in slide-in-from-right-4' : 'hidden'}>
                                <h2 className="text-lg font-mono text-white mb-6 border-b border-slate-800 pb-2">Phase 2: Authorization</h2>

                                <div className="space-y-5">
                                    <div>
                                        <label htmlFor="overrideCode" className="block text-xs font-mono text-slate-400 mb-1">SECURITY OVERRIDE</label>
                                        <input
                                            id="overrideCode"
                                            type="password"
                                            value={formData.overrideCode}
                                            onChange={e => setFormData({ ...formData, overrideCode: e.target.value })}
                                            className={`w-full bg-slate-900 border ${errors.overrideCode ? 'border-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.2)]' : 'border-slate-700'} rounded p-3 text-sm focus:outline-none focus:border-cyan-500 tracking-widest font-mono`}
                                            placeholder="*****"
                                        />
                                        {errors.overrideCode && <p className="text-[10px] font-mono text-rose-400 mt-1 flex items-center gap-1"><AlertTriangle size={12} /> {errors.overrideCode}</p>}
                                    </div>

                                    {/* Custom Checkbox */}
                                    <div className="flex items-start gap-3 mt-4 p-4 border border-slate-800 bg-slate-900/50 rounded">
                                        <div className="relative flex items-start">
                                            <input
                                                type="checkbox"
                                                id="terms"
                                                checked={formData.termsAgreed}
                                                onChange={e => setFormData({ ...formData, termsAgreed: e.target.checked })}
                                                className="h-4 w-4 rounded border-slate-600 bg-slate-900 text-cyan-600 focus:ring-cyan-600 focus:ring-offset-slate-900"
                                            />
                                        </div>
                                        <div className="min-w-0 flex-1 text-sm">
                                            <label htmlFor="terms" className="font-mono text-xs text-slate-400 cursor-pointer">
                                                I acknowledge the kinetic risks associated with initiating orbital changes via automated scripts.
                                            </label>
                                        </div>
                                    </div>
                                    {errors.termsAgreed && <p className="text-[10px] font-mono text-rose-400 flex items-center gap-1"><AlertTriangle size={12} /> {errors.termsAgreed}</p>}

                                    <div className="pt-4 flex justify-between items-center">
                                        <button
                                            type="button"
                                            onClick={() => setStep(1)}
                                            id="btn-prev-step"
                                            className="text-slate-500 hover:text-slate-300 font-mono text-xs transition-colors"
                                        >
                                            ← RECONFIGURE
                                        </button>

                                        <button
                                            type="submit"
                                            id="btn-submit-form"
                                            disabled={isSubmitting}
                                            className="px-6 py-2 bg-cyan-600 hover:bg-cyan-500 text-white font-mono text-sm rounded shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all flex items-center justify-center min-w-[160px] disabled:opacity-70 disabled:cursor-not-allowed"
                                        >
                                            {isSubmitting ? (
                                                <div className="flex items-center gap-2">
                                                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                                    TRANSMITTING
                                                </div>
                                            ) : 'EXECUTE PROTOCOL'}
                                        </button>
                                    </div>
                                </div>
                            </div>

                        </form>
                    </div>
                ) : (
                    // Success Screen
                    <div className="relative z-10 flex flex-col items-center justify-center p-12 text-center" id="form-success-message">
                        <div className="w-16 h-16 rounded-full bg-emerald-900/30 flex items-center justify-center mb-6 border border-emerald-500/50 shadow-[0_0_30px_rgba(16,185,129,0.2)]">
                            <CheckCircle className="w-8 h-8 text-emerald-400" />
                        </div>
                        <h2 className="text-2xl font-mono text-white mb-2 tracking-tight">TRANSMISSION OK</h2>
                        <p className="text-slate-400 font-mono text-sm mb-8">Payload successfully received by central command.</p>

                        <button
                            onClick={() => {
                                setSuccess(false);
                                setStep(1);
                                setFormData({ protocol: '', sector: '', overrideCode: '', termsAgreed: false });
                            }}
                            id="btn-reset-form"
                            className="text-cyan-500 hover:text-cyan-400 hover:underline font-mono text-xs transition-colors"
                        >
                            INITIALIZE NEW SEQUENCE
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
