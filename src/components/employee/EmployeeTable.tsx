import { useState, useRef, useEffect } from 'react';
import { Pencil, Trash2, AlertTriangle, Search } from 'lucide-react';
import type { Employee } from '../../types';

interface EmployeeTableProps {
    employees: Employee[];
    onAddClick?: () => void;
    onEditClick?: (employee: Employee) => void;
    onDeleteClick?: (employeeId: string) => void;
}

function DeleteConfirmPopover({
    employeeName,
    onConfirm,
    onCancel,
}: {
    employeeName: string;
    onConfirm: () => void;
    onCancel: () => void;
}) {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) onCancel();
        };
        const timer = setTimeout(() => document.addEventListener('mousedown', handler), 50);
        return () => { clearTimeout(timer); document.removeEventListener('mousedown', handler); };
    }, [onCancel]);

    return (
        <div
            ref={ref}
            className="absolute right-0 top-full mt-2 z-50 w-64 p-4 rounded-2xl shadow-2xl"
            style={{
                background: 'rgba(255,255,255,0.97)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(239,68,68,0.2)',
                boxShadow: '0 16px 40px rgba(239,68,68,0.12), 0 4px 16px rgba(0,0,0,0.06)',
                animation: 'scaleIn 0.18s ease-out both',
            }}
        >
            <div className="flex items-start gap-3 mb-3">
                <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: 'rgba(239,68,68,0.10)', border: '1px solid rgba(239,68,68,0.2)' }}
                >
                    <AlertTriangle className="w-4 h-4 text-red-500" />
                </div>
                <div>
                    <p className="text-sm font-semibold text-gray-800">Delete Employee?</p>
                    <p className="text-xs text-gray-400 mt-0.5 leading-relaxed">
                        <span className="font-medium text-gray-600">{employeeName}</span> will be permanently removed.
                    </p>
                </div>
            </div>
            <div className="flex gap-2">
                <button
                    onClick={onCancel}
                    className="flex-1 py-2 rounded-xl text-xs font-semibold text-gray-500 hover:text-gray-800 hover:bg-gray-100/60 transition-all duration-200 border border-gray-200/60"
                >
                    Cancel
                </button>
                <button
                    onClick={onConfirm}
                    className="flex-1 py-2 rounded-xl text-xs font-semibold text-white transition-all duration-200"
                    style={{
                        background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                        boxShadow: '0 4px 12px rgba(239,68,68,0.3)',
                    }}
                >
                    Yes, Delete
                </button>
            </div>
        </div>
    );
}

export function EmployeeTable({ employees, onAddClick, onEditClick, onDeleteClick }: EmployeeTableProps) {
    const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState('');

    const handleDeleteConfirm = (id: string) => {
        onDeleteClick?.(id);
        setDeleteTargetId(null);
    };

    const q = searchQuery.toLowerCase().trim();
    const filtered = q
        ? employees.filter(e =>
            e.name.toLowerCase().includes(q) ||
            e.role.toLowerCase().includes(q) ||
            e.department.toLowerCase().includes(q) ||
            e.id.toLowerCase().includes(q)
        )
        : employees;

    return (
        <div className="glass-card p-6">
            <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
                <div className="flex items-center gap-2.5 font-bold text-lg text-gray-800 dark:text-white">
                    <span
                        className="p-2 rounded-xl text-sm"
                        style={{ background: 'rgba(99, 102, 241, 0.08)' }}
                    >
                        👤
                    </span>
                    Employee Directory
                    {q && (
                        <span className="text-xs font-semibold px-2.5 py-1 rounded-lg ml-1" style={{ background: 'rgba(99,102,241,0.10)', border: '1px solid rgba(99,102,241,0.18)', color: '#6366f1' }}>
                            {filtered.length} result{filtered.length !== 1 ? 's' : ''}
                        </span>
                    )}
                </div>
                <div className="flex items-center gap-3">
                    {/* Search */}
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 dark:text-slate-500" />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={e => setSearchQuery(e.target.value)}
                            placeholder="Search employees…"
                            className="pl-9 pr-3 py-2 rounded-xl text-sm outline-none transition-all duration-200 w-48 text-gray-800 dark:text-white placeholder-gray-300 dark:placeholder-slate-500"
                            style={{
                                background: 'rgba(99,102,241,0.05)',
                                border: '1px solid rgba(99,102,241,0.15)',
                            }}
                            onFocus={e => { e.currentTarget.style.border = '1.5px solid rgba(99,102,241,0.5)'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(99,102,241,0.08)'; }}
                            onBlur={e => { e.currentTarget.style.border = '1px solid rgba(99,102,241,0.15)'; e.currentTarget.style.boxShadow = 'none'; }}
                        />
                    </div>
                    <button
                        onClick={onAddClick}
                        className="text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-all duration-300 whitespace-nowrap hover:scale-[1.02] active:scale-[0.98]"
                        style={{
                            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                            boxShadow: '0 4px 16px rgba(99, 102, 241, 0.3)',
                        }}
                    >
                        + Add New Employee
                    </button>
                    <a
                        href="#"
                        className="text-sm font-semibold gradient-text hover:opacity-80 transition-opacity whitespace-nowrap"
                    >
                        View All →
                    </a>
                </div>
            </div>

            <div className="flex gap-2 mb-6 pb-2 overflow-x-auto custom-scrollbar">
                {['Employee List', 'Leave Request', 'Todays Attendance'].map((tab, idx) => (
                    <button
                        key={tab}
                        className={`text-xs px-4 py-2 rounded-xl font-medium whitespace-nowrap transition-all duration-200 ${idx === 0
                            ? 'text-white'
                            : 'text-gray-500 hover:text-gray-800 hover:bg-white/50 dark:text-slate-400 dark:hover:text-white dark:hover:bg-white/10'
                            }`}
                        style={idx === 0 ? {
                            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                            boxShadow: '0 2px 10px rgba(99, 102, 241, 0.25)',
                        } : {}}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            <div className="overflow-x-auto custom-scrollbar">
                <table className="w-full min-w-[960px] text-left">
                    <thead>
                        <tr className="text-[11px] text-gray-400 dark:text-slate-400 uppercase tracking-wider border-b border-gray-200/50 dark:border-white/10">
                            <th className="pb-3 font-semibold">Name</th>
                            <th className="pb-3 font-semibold">Role</th>
                            <th className="pb-3 font-semibold">Productivity</th>
                            <th className="pb-3 font-semibold">Joined Date</th>
                            <th className="pb-3 font-semibold">Type</th>
                            <th className="pb-3 font-semibold">Phone</th>
                            <th className="pb-3 font-semibold text-center min-w-[100px]">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="text-sm text-gray-800 dark:text-slate-200">
                        {filtered.map((emp) => (
                            <tr
                                key={emp.id}
                                className="transition-all duration-200 group rounded-xl hover:bg-white/50 dark:hover:bg-white/10 border-b border-gray-100/50 dark:border-white/5 last:border-none"
                            >
                                <td className="py-4">
                                    <div className="flex items-center gap-3">
                                        <img
                                            src={emp.avatar}
                                            alt={emp.name}
                                            className="w-10 h-10 rounded-xl object-cover transition-shadow duration-200 group-hover:shadow-md"
                                            style={{ border: '2px solid rgba(255,255,255,0.6)' }}
                                        />
                                        <div>
                                            <div className="font-medium flex items-center gap-2">
                                                {emp.name}
                                                <span className={`text-[10px] px-2 py-0.5 rounded-lg whitespace-nowrap font-medium ${emp.status === 'Effective' ? 'bg-emerald-50 text-emerald-600 border border-emerald-200/50 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20' :
                                                    emp.status === 'Absent' ? 'bg-red-50 text-red-500 border border-red-200/50 dark:bg-red-500/10 dark:text-red-400 dark:border-red-500/20' :
                                                        'bg-teal-50 text-teal-600 border border-teal-200/50 dark:bg-teal-500/10 dark:text-teal-400 dark:border-teal-500/20'
                                                    }`}>
                                                    {emp.status}
                                                </span>
                                            </div>
                                            <div className="text-xs text-gray-400 dark:text-slate-400">{emp.id}</div>
                                        </div>
                                    </div>
                                </td>
                                <td>
                                    <div className="font-medium">{emp.role}</div>
                                    <div className="text-xs text-gray-400 dark:text-slate-400">{emp.department}</div>
                                </td>
                                <td>
                                    <div className="flex items-center gap-2">
                                        <span className="font-bold gradient-text">{emp.productivityScore}%</span>
                                        <div
                                            className="hidden group-hover:flex w-20 h-1.5 rounded-full overflow-hidden"
                                            style={{ background: 'rgba(99,102,241,0.12)' }}
                                        >
                                            <div
                                                className="h-full rounded-full transition-all duration-500"
                                                style={{
                                                    width: `${emp.productivityScore}%`,
                                                    background: 'linear-gradient(90deg, #6366f1, #8b5cf6)',
                                                }}
                                            />
                                        </div>
                                    </div>
                                </td>
                                <td className="text-gray-500 dark:text-slate-400">{emp.joinedDate}</td>
                                <td>
                                    <span className="text-xs px-3 py-1.5 rounded-xl whitespace-nowrap font-medium text-gray-600 dark:text-slate-300 bg-white/50 dark:bg-slate-800/50 border border-gray-200/50 dark:border-white/10">
                                        {emp.employmentType}
                                    </span>
                                </td>
                                <td className="text-gray-500 dark:text-slate-400 tracking-wide">{emp.phoneNumber}</td>

                                {/* ── Actions Column ── */}
                                <td className="text-center">
                                    <div className="relative flex items-center justify-center gap-1.5">
                                        {/* Edit Button */}
                                        <button
                                            onClick={() => onEditClick?.(emp)}
                                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0"
                                            style={{
                                                background: 'rgba(99,102,241,0.10)',
                                                border: '1px solid rgba(99,102,241,0.20)',
                                                color: '#6366f1',
                                            }}
                                            onMouseEnter={e => {
                                                (e.currentTarget as HTMLButtonElement).style.background = 'rgba(99,102,241,0.18)';
                                                (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 4px 12px rgba(99,102,241,0.2)';
                                            }}
                                            onMouseLeave={e => {
                                                (e.currentTarget as HTMLButtonElement).style.background = 'rgba(99,102,241,0.10)';
                                                (e.currentTarget as HTMLButtonElement).style.boxShadow = 'none';
                                            }}
                                            title="Edit employee"
                                        >
                                            <Pencil className="w-3 h-3" />
                                            Edit
                                        </button>

                                        {/* Delete Button */}
                                        <div className="relative">
                                            <button
                                                onClick={() => setDeleteTargetId(id => id === emp.id ? null : emp.id)}
                                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0"
                                                style={{
                                                    background: 'rgba(239,68,68,0.09)',
                                                    border: '1px solid rgba(239,68,68,0.18)',
                                                    color: '#ef4444',
                                                }}
                                                onMouseEnter={e => {
                                                    (e.currentTarget as HTMLButtonElement).style.background = 'rgba(239,68,68,0.16)';
                                                    (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 4px 12px rgba(239,68,68,0.18)';
                                                }}
                                                onMouseLeave={e => {
                                                    (e.currentTarget as HTMLButtonElement).style.background = 'rgba(239,68,68,0.09)';
                                                    (e.currentTarget as HTMLButtonElement).style.boxShadow = 'none';
                                                }}
                                                title="Delete employee"
                                            >
                                                <Trash2 className="w-3 h-3" />
                                                Delete
                                            </button>

                                            {/* Delete confirmation popover */}
                                            {deleteTargetId === emp.id && (
                                                <DeleteConfirmPopover
                                                    employeeName={emp.name}
                                                    onConfirm={() => handleDeleteConfirm(emp.id)}
                                                    onCancel={() => setDeleteTargetId(null)}
                                                />
                                            )}
                                        </div>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {/* Empty state */}
                {filtered.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-16 gap-3">
                        <div
                            className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl"
                            style={{ background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.12)' }}
                        >
                            👥
                        </div>
                        <p className="text-sm font-semibold text-gray-500 dark:text-slate-400">No employees found</p>
                        <p className="text-xs text-gray-400 dark:text-slate-500">Click "+ Add New Employee" to get started</p>
                    </div>
                )}
            </div>
        </div>
    );
}
