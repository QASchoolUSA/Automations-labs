'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { generateFakeData } from './utils'; // We'll create a quick util for this

// Types
type RowData = {
    id: string;
    name: string;
    email: string;
    role: string;
    status: 'Active' | 'Inactive' | 'Pending';
    lastLogin: string;
};

export default function TablesPractice() {
    const [data, setData] = useState<RowData[]>([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const rowsPerPage = 10;

    // Sorting state
    const [sortCol, setSortCol] = useState<keyof RowData | null>(null);
    const [sortDesc, setSortDesc] = useState(false);

    // Filtering
    const [filterText, setFilterText] = useState('');

    // Simulate slow network request
    useEffect(() => {
        setLoading(true);
        const fakeData = generateFakeData(55); // 55 total records
        const timer = setTimeout(() => {
            setData(fakeData);
            setLoading(false);
        }, 1500); // 1.5s delay to practice explicit waits
        return () => clearTimeout(timer);
    }, []);

    // Handle Sort
    const handleSort = (col: keyof RowData) => {
        if (sortCol === col) {
            setSortDesc(!sortDesc);
        } else {
            setSortCol(col);
            setSortDesc(false);
        }
    };

    // Prepare display data
    let displayData = [...data];

    // Filtering
    if (filterText) {
        const lower = filterText.toLowerCase();
        displayData = displayData.filter(row =>
            row.name.toLowerCase().includes(lower) ||
            row.email.toLowerCase().includes(lower) ||
            row.role.toLowerCase().includes(lower)
        );
    }

    // Sorting
    if (sortCol) {
        displayData.sort((a, b) => {
            const aVal = a[sortCol];
            const bVal = b[sortCol];
            if (aVal < bVal) return sortDesc ? 1 : -1;
            if (aVal > bVal) return sortDesc ? -1 : 1;
            return 0;
        });
    }

    // Pagination
    const totalPages = Math.ceil(displayData.length / rowsPerPage);
    const paginatedData = displayData.slice((page - 1) * rowsPerPage, page * rowsPerPage);

    return (
        <div className="max-w-6xl mx-auto space-y-6">
            <div className="flex items-center gap-4 border-b border-slate-800 pb-4">
                <Link href="/" className="text-slate-500 hover:text-cyan-400 font-mono transition-colors">
                    ← BACK TO MODULES
                </Link>
                <h1 className="text-2xl font-bold font-mono text-slate-100 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                    Data Grids
                </h1>
            </div>

            <p className="text-slate-400 max-w-3xl">
                Practice interacting with complex, dynamic tables. This module features simulated network delays, complex nested locators, sorting logic, and pagination.
            </p>

            <div className="glass-panel p-6 rounded-xl border border-slate-700/50">

                <div className="flex justify-between items-end mb-4 gap-4">
                    <div className="w-64">
                        <label className="block text-xs font-mono text-slate-500 mb-1" htmlFor="search-input">FILTER RECORDS</label>
                        <input
                            id="search-input"
                            type="text"
                            placeholder="Search name, email..."
                            value={filterText}
                            onChange={(e) => { setFilterText(e.target.value); setPage(1); }}
                            className="w-full bg-slate-950 border border-slate-700 rounded px-3 py-2 text-sm focus:border-cyan-500 focus:outline-none placeholder-slate-600 shadow-inner"
                        />
                    </div>
                    <button
                        id="reset-btn"
                        onClick={() => { setFilterText(''); setSortCol(null); setPage(1); }}
                        className="px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded text-slate-300 font-mono text-sm transition-colors"
                    >
                        RESET VIEW
                    </button>
                </div>

                {/* The Table */}
                <div className="overflow-x-auto rounded-lg border border-slate-800">
                    <table id="data-table" className="w-full text-left text-sm text-slate-300 font-sans">
                        <thead className="bg-slate-900/80 text-xs uppercase font-mono text-slate-400 border-b border-slate-800">
                            <tr>
                                {['id', 'name', 'email', 'role', 'status', 'lastLogin'].map((col) => (
                                    <th
                                        key={col}
                                        className="px-4 py-3 cursor-pointer hover:bg-slate-800 hover:text-cyan-400 transition-colors"
                                        onClick={() => handleSort(col as keyof RowData)}
                                        data-sort={sortCol === col ? (sortDesc ? 'desc' : 'asc') : 'none'}
                                    >
                                        <div className="flex items-center gap-1">
                                            {col}
                                            {sortCol === col && (
                                                <span className="text-cyan-500 text-lg leading-none select-none">
                                                    {sortDesc ? '↓' : '↑'}
                                                </span>
                                            )}
                                        </div>
                                    </th>
                                ))}
                                <th className="px-4 py-3 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/50 bg-slate-900/30">
                            {loading ? (
                                <tr>
                                    <td colSpan={7} className="px-4 py-8 text-center text-slate-500 font-mono animate-pulse">
                                        [ FETCHING RECORDS... ]
                                    </td>
                                </tr>
                            ) : paginatedData.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="px-4 py-8 text-center text-slate-500 font-mono">
                                        NO_RECORDS_FOUND
                                    </td>
                                </tr>
                            ) : (
                                paginatedData.map((row) => (
                                    <tr key={row.id} className="hover:bg-slate-800/50 transition-colors group">
                                        <td className="px-4 py-3 font-mono text-xs text-slate-500">{row.id.split('-')[0]}</td>
                                        <td className="px-4 py-3 font-medium text-slate-200">{row.name}</td>
                                        <td className="px-4 py-3 text-slate-400">{row.email}</td>
                                        <td className="px-4 py-3 text-slate-400">{row.role}</td>
                                        <td className="px-4 py-3">
                                            <span className={`px-2 py-1 text-[10px] uppercase font-mono rounded-full border ${row.status === 'Active' ? 'bg-emerald-900/20 text-emerald-400 border-emerald-500/30' :
                                                    row.status === 'Inactive' ? 'bg-rose-900/20 text-rose-400 border-rose-500/30' :
                                                        'bg-amber-900/20 text-amber-400 border-amber-500/30'
                                                }`}>
                                                {row.status}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 text-slate-500 font-mono text-xs">{row.lastLogin}</td>
                                        <td className="px-4 py-3 text-right">
                                            <button
                                                className="text-cyan-500 hover:text-cyan-400 hover:underline font-mono text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                                                onClick={() => alert(`Action executed on record ${row.id}`)}
                                            >
                                                EXECUTE
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="flex items-center justify-between mt-4">
                    <div className="text-xs font-mono text-slate-500">
                        SHOWING {paginatedData.length > 0 ? ((page - 1) * rowsPerPage) + 1 : 0} TO {Math.min(page * rowsPerPage, displayData.length)} OF {displayData.length} RECORDS
                    </div>
                    <div className="flex items-center gap-2">
                        <button
                            id="prev-page"
                            disabled={page === 1 || loading}
                            onClick={() => setPage(page - 1)}
                            className="px-3 py-1 bg-slate-800 hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed border border-slate-700 rounded text-slate-300 font-mono text-sm transition-colors"
                        >
                            PREV
                        </button>
                        <span className="font-mono text-sm text-cyan-400 px-2">{page} / {Math.max(1, totalPages)}</span>
                        <button
                            id="next-page"
                            disabled={page >= totalPages || loading}
                            onClick={() => setPage(page + 1)}
                            className="px-3 py-1 bg-slate-800 hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed border border-slate-700 rounded text-slate-300 font-mono text-sm transition-colors"
                        >
                            NEXT
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
}
