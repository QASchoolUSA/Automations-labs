'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import { Upload, Download, FileAudio, CheckCircle } from 'lucide-react';

export default function UploadDownloadPractice() {
    const [file, setFile] = useState<File | null>(null);
    const [uploadStatus, setUploadStatus] = useState<'idle' | 'uploading' | 'success'>('idle');
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
            setUploadStatus('uploading');

            // Simulate upload delay
            setTimeout(() => {
                setUploadStatus('success');
            }, 2000);
        }
    };

    const handleDownload = () => {
        // Generate a dummy text file on the fly
        const element = document.createElement("a");
        const file = new Blob(["AUTOMATION_TEST_PAYLOAD: TRUE\nTIMESTAMP: " + new Date().toISOString()], { type: 'text/plain' });
        element.href = URL.createObjectURL(file);
        element.download = "autolab-config.txt";
        document.body.appendChild(element); // Required for this to work in FireFox
        element.click();
        document.body.removeChild(element);
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex items-center gap-4 border-b border-slate-800 pb-4">
                <Link href="/" className="text-slate-500 hover:text-cyan-400 font-mono transition-colors">
                    ← BACK TO MODULES
                </Link>
                <h1 className="text-2xl font-bold font-mono text-slate-100 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                    I/O Streams
                </h1>
            </div>

            <p className="text-slate-400">
                Practice intercepting system-level dialogs. Frameworks handle <code>&lt;input type="file"&gt;</code> and standard anchor downloads very differently.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                {/* Upload Stream */}
                <div className="glass-panel p-6 rounded-xl border border-slate-700/50 flex flex-col h-72">
                    <h3 className="text-sm font-mono text-slate-400 mb-6 uppercase tracking-wider flex items-center justify-between">
                        <span>Data Ingestion</span>
                        <Upload className="w-4 h-4 text-cyan-500" />
                    </h3>

                    <div
                        className={`flex-1 flex flex-col items-center justify-center border-2 border-dashed rounded-lg transition-colors ${uploadStatus === 'success'
                            ? 'border-emerald-500/50 bg-emerald-900/10'
                            : 'border-slate-700 bg-slate-900/50 hover:bg-slate-800 hover:border-cyan-500/50 cursor-pointer'
                            }`}
                        onClick={() => {
                            if (uploadStatus !== 'success') fileInputRef.current?.click();
                        }}
                    >
                        <input
                            type="file"
                            id="file-upload"
                            className="hidden"
                            ref={fileInputRef}
                            onChange={handleUpload}
                        />

                        {uploadStatus === 'idle' && (
                            <div className="text-center">
                                <FileAudio className="w-10 h-10 mx-auto text-slate-500 mb-2" />
                                <p className="font-mono text-sm text-slate-400">Click to locate payload or Drag & Drop</p>
                            </div>
                        )}

                        {uploadStatus === 'uploading' && (
                            <div className="flex flex-col items-center gap-3">
                                <div className="w-8 h-8 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
                                <p className="font-mono text-xs text-cyan-400 animate-pulse">ANALYZING ({file?.name})</p>
                            </div>
                        )}

                        {uploadStatus === 'success' && (
                            <div className="flex flex-col items-center gap-2 text-center" id="upload-success">
                                <CheckCircle className="w-10 h-10 text-emerald-400 mx-auto" />
                                <p className="font-mono text-sm text-emerald-400">UPLOAD VERIFIED</p>
                                <p className="text-xs text-slate-500 mt-1 max-w-[200px] truncate">{file?.name}</p>
                                <button
                                    className="mt-4 px-3 py-1 text-xs bg-slate-800 text-slate-300 rounded border border-slate-700"
                                    onClick={(e) => { e.stopPropagation(); setUploadStatus('idle'); setFile(null); }}
                                >
                                    RESET
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* Download Stream */}
                <div className="glass-panel p-6 rounded-xl border border-slate-700/50 flex flex-col h-72">
                    <h3 className="text-sm font-mono text-slate-400 mb-6 uppercase tracking-wider flex items-center justify-between">
                        <span>Data Extraction</span>
                        <Download className="w-4 h-4 text-purple-500" />
                    </h3>

                    <div className="flex-1 flex flex-col items-center justify-center space-y-6">
                        <div className="text-center space-y-2">
                            <p className="text-sm text-slate-300">Target Config File: <span className="font-mono text-purple-400">autolab-config.txt</span></p>
                            <p className="text-xs text-slate-500 font-mono">Size: 42 Bytes | Protocol: HTTP</p>
                        </div>

                        <button
                            id="download-btn"
                            onClick={handleDownload}
                            className="px-6 py-3 bg-purple-900/40 hover:bg-purple-900/60 text-purple-100 font-mono rounded border border-purple-500/30 transition-colors shadow-[0_0_15px_rgba(168,85,247,0.2)] flex items-center gap-2 group"
                        >
                            <Download className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
                            INITIATE EXTRACTION
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
}
