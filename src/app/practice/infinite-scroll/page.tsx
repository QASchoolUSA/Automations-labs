'use client';

import Link from 'next/link';
import { useState, useEffect, useRef, useCallback } from 'react';
import { ArrowDownToLine, Loader2, CheckCircle } from 'lucide-react';

type Item = { id: number; title: string; hash: string };

function generateHash(id: number) {
    return Array.from({ length: 16 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
}

export default function InfiniteScrollPractice() {
    const [items, setItems] = useState<Item[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [isSuccess, setIsSuccess] = useState(false);
    const observerTarget = useRef<HTMLDivElement>(null);
    const [loadedCount, setLoadedCount] = useState(0);

    const ITEMS_PER_PAGE = 10;
    const MAX_ITEMS = 60;
    const TARGET_ID = 45;

    const loadMoreItems = useCallback(() => {
        if (isLoading || !hasMore || isSuccess) return;

        setIsLoading(true);

        // Simulate network delay
        setTimeout(() => {
            const newItems: Item[] = [];
            const startId = (page - 1) * ITEMS_PER_PAGE + 1;
            const endId = Math.min(startId + ITEMS_PER_PAGE - 1, MAX_ITEMS);

            for (let i = startId; i <= endId; i++) {
                newItems.push({
                    id: i,
                    title: `Encrypted Payload Block #${i.toString().padStart(3, '0')}`,
                    hash: generateHash(i)
                });
            }

            setItems(prev => [...prev, ...newItems]);
            setLoadedCount(prev => prev + newItems.length);
            setPage(prev => prev + 1);
            setIsLoading(false);

            if (endId >= MAX_ITEMS) {
                setHasMore(false);
            }
        }, 800); // 800ms artificial delay to force automation waits
    }, [page, isLoading, hasMore, isSuccess]);

    // Initial load
    useEffect(() => {
        if (items.length === 0) {
            loadMoreItems();
        }
    }, [items.length, loadMoreItems]);

    // Intersection Observer for Infinite Scroll
    useEffect(() => {
        const observer = new IntersectionObserver(
            entries => {
                if (entries[0].isIntersecting && hasMore && !isLoading && !isSuccess) {
                    loadMoreItems();
                }
            },
            { threshold: 0.1 }
        );

        const currentTarget = observerTarget.current;
        if (currentTarget) {
            observer.observe(currentTarget);
        }

        return () => {
            if (currentTarget) {
                observer.unobserve(currentTarget);
            }
        };
    }, [observerTarget, hasMore, isLoading, loadMoreItems, isSuccess]);

    const handleItemClick = (id: number) => {
        if (id === TARGET_ID) {
            setIsSuccess(true);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8 pb-12">
            <div className="flex items-center gap-4 border-b border-slate-800 pb-4">
                <Link href="/" className="text-slate-500 hover:text-cyan-400 font-mono transition-colors">
                    ← BACK TO MODULES
                </Link>
                <h1 className="text-2xl font-bold font-mono text-slate-100 flex items-center gap-3">
                    <ArrowDownToLine className="text-amber-400" />
                    Infinite Scrolling
                </h1>
            </div>

            <div className="space-y-4">
                <p className="text-slate-400 max-w-3xl leading-relaxed">
                    Virtual DOMs and lazy-loaded lists often only render elements currently visible on the screen.
                    If an automation script searches for an element that hasn't been fetched and mounted yet, it will fail.
                </p>
                <div className="bg-amber-950/20 border border-amber-500/20 p-4 rounded-lg my-4">
                    <h4 className="font-mono text-amber-300 text-sm mb-2">TARGET OBJECTIVE:</h4>
                    <ul className="text-sm text-slate-400 space-y-2 list-disc list-inside">
                        <li>The list below loads 10 items at a time as you scroll down.</li>
                        <li>Automate scrolling down until the API has fetched and mounted Item <code className="text-emerald-400">#045</code>.</li>
                        <li>Click on <code className="text-emerald-400">Encrypted Payload Block #045</code> to succeed.</li>
                    </ul>
                </div>
            </div>

            {isSuccess ? (
                <div className="glass-panel p-12 rounded-xl border border-emerald-500/50 flex flex-col items-center justify-center text-center animate-in zoom-in duration-500 bg-emerald-950/10">
                    <div className="w-20 h-20 rounded-full bg-emerald-900/30 flex items-center justify-center mb-6 border-2 border-emerald-500/50 shadow-[0_0_40px_rgba(16,185,129,0.3)]">
                        <CheckCircle className="w-10 h-10 text-emerald-400" />
                    </div>
                    <h2 className="text-3xl font-mono text-emerald-300 mb-2 tracking-tight">TARGET ACQUIRED</h2>
                    <p className="text-slate-400 font-mono text-sm mb-8">Block #045 successfully located deep within the scroll buffer.</p>

                    <button
                        onClick={() => {
                            setIsSuccess(false);
                            setItems([]);
                            setPage(1);
                            setHasMore(true);
                            setLoadedCount(0);
                        }}
                        className="px-6 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-600 rounded text-slate-200 font-mono text-sm transition-colors"
                    >
                        RESET SCROLL BUFFER
                    </button>
                </div>
            ) : (
                <div className="glass-panel rounded-xl border border-slate-700/50 overflow-hidden flex flex-col">
                    <div className="bg-slate-900 border-b border-slate-800 p-4 flex justify-between items-center z-10 shadow-md">
                        <div className="font-mono text-slate-300">DATA STREAM</div>
                        <div className="font-mono text-xs text-amber-500/80 bg-amber-950/30 px-3 py-1 rounded-full border border-amber-900/50">
                            Loaded: {loadedCount}/{MAX_ITEMS}
                        </div>
                    </div>

                    {/* Highly contained scroll area to force viewport intersections specifically on this element */}
                    <div className="h-[500px] overflow-y-auto p-4 space-y-3 relative bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-opacity-5">
                        {items.map((item, index) => (
                            <div
                                key={item.id}
                                id={`item-${item.id}`}
                                onClick={() => handleItemClick(item.id)}
                                className={`p-4 rounded-lg font-mono text-sm transition-all duration-300 cursor-pointer flex items-center justify-between group flex-col sm:flex-row gap-2 sm:gap-0 ${item.id === TARGET_ID
                                        ? 'bg-amber-950/20 border border-amber-700/50 hover:bg-amber-900/40 hover:border-amber-500'
                                        : 'bg-slate-800/80 border border-slate-700 hover:bg-slate-700/80 hover:border-cyan-500/50'
                                    }`}
                                style={{ animationDelay: `${(index % ITEMS_PER_PAGE) * 50}ms` }}
                            >
                                <div className="flex items-center gap-3 w-full sm:w-auto">
                                    <span className="text-slate-500 bg-slate-950 px-2 py-1 rounded text-xs">{(item.id).toString().padStart(3, '0')}</span>
                                    <span className={item.id === TARGET_ID ? 'text-amber-400' : 'text-slate-300'}>
                                        {item.title}
                                    </span>
                                </div>
                                <div className="text-slate-600 text-xs w-full sm:w-auto text-left sm:text-right group-hover:text-cyan-600/50 transition-colors">
                                    {item.hash}
                                </div>
                            </div>
                        ))}

                        {/* Intersection Observer Target */}
                        {hasMore && (
                            <div ref={observerTarget} className="h-20 flex items-center justify-center pt-4 pb-8">
                                {isLoading ? (
                                    <div className="flex items-center gap-3 text-cyan-500 font-mono text-sm animate-pulse">
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                        FETCHING NEXT CHUNK...
                                    </div>
                                ) : (
                                    <div className="w-2 h-2 rounded-full bg-slate-700"></div> // Invisible marker to trigger observer before actually hitting the absolute bottom
                                )}
                            </div>
                        )}

                        {!hasMore && items.length > 0 && (
                            <div className="text-center py-8 font-mono text-slate-600 text-sm border-t border-slate-800/50 mt-8">
                                // END OF STREAM //
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
