import type { DashboardStats } from '../../types';

interface DepartmentChartProps {
    data: DashboardStats['departmentBreakdown'];
}

export function DepartmentChart({ data }: DepartmentChartProps) {
    const max = Math.max(...data.map(d => d.count));
    const total = data.reduce((s, d) => s + d.count, 0);

    const colors = [
        'linear-gradient(90deg, #6366f1, #818cf8)',
        'linear-gradient(90deg, #8b5cf6, #a78bfa)',
        'linear-gradient(90deg, #06b6d4, #22d3ee)',
        'linear-gradient(90deg, #10b981, #34d399)',
        'linear-gradient(90deg, #f59e0b, #fbbf24)',
        'linear-gradient(90deg, #f43f5e, #fb7185)',
        'linear-gradient(90deg, #ec4899, #f472b6)',
        'linear-gradient(90deg, #64748b, #94a3b8)',
    ];

    return (
        <div className="glass-card glass-card-hover p-6 h-full">
            <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2.5 font-semibold text-gray-800 dark:text-white">
                    <span
                        className="p-2 rounded-xl"
                        style={{
                            background: 'rgba(99, 102, 241, 0.08)',
                            color: '#6366f1',
                        }}
                    >
                        📊
                    </span>
                    Department Breakdown
                </div>
                <span className="text-[11px] font-bold text-gray-400 dark:text-slate-500 tabular-nums">{total} total</span>
            </div>

            <div className="space-y-3">
                {data.map((d, i) => {
                    const pct = Math.round((d.count / max) * 100);
                    return (
                        <div key={d.department} style={{ animation: `fadeInUp 0.3s ease-out ${i * 50}ms both` }}>
                            <div className="flex items-center justify-between mb-1">
                                <span className="text-xs font-medium text-gray-600 dark:text-slate-300">{d.department}</span>
                                <span className="text-xs font-bold tabular-nums text-gray-500 dark:text-slate-400">{d.count}</span>
                            </div>
                            <div className="w-full h-2 rounded-full overflow-hidden bg-gray-200/40 dark:bg-slate-700/40">
                                <div
                                    className="h-full rounded-full transition-all duration-700"
                                    style={{
                                        width: `${pct}%`,
                                        background: colors[i % colors.length],
                                        boxShadow: `0 0 8px rgba(99,102,241,0.15)`,
                                    }}
                                />
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
