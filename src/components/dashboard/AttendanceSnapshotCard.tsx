import { BarChart3, TrendingDown } from 'lucide-react';
import type { DashboardStats } from '../../types';

interface AttendanceSnapshotCardProps {
    snapshot: DashboardStats['attendanceSnapshot'];
}

export function AttendanceSnapshotCard({ snapshot }: AttendanceSnapshotCardProps) {
    const total = snapshot.checkedIn + snapshot.late + snapshot.absent;
    // 7-day mock trend data
    const trendData = [82, 91, 88, 94, 90, 87, Math.round((snapshot.checkedIn / total) * 100)];
    const max = Math.max(...trendData);
    const min = Math.min(...trendData);
    const range = max - min || 1;

    const points = trendData.map((v, i) => {
        const x = (i / (trendData.length - 1)) * 100;
        const y = 18 - ((v - min) / range) * 14;
        return `${x} ${y}`;
    }).join(', ');

    const todayVsYesterday = trendData[trendData.length - 1] - trendData[trendData.length - 2];

    return (
        <div className="glass-card glass-card-hover p-6 h-full flex flex-col justify-between">
            <div>
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2.5 font-semibold text-gray-800 dark:text-white">
                        <span
                            className="p-2 rounded-xl"
                            style={{
                                background: 'rgba(99, 102, 241, 0.08)',
                                color: '#6366f1',
                            }}
                        >
                            <BarChart3 className="w-4 h-4" />
                        </span>
                        Today's Snapshot
                    </div>
                    <span className={`text-[11px] font-bold flex items-center gap-1 ${todayVsYesterday >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>
                        {todayVsYesterday >= 0 ? '↑' : <TrendingDown className="w-3 h-3" />}
                        {Math.abs(todayVsYesterday)}% vs yesterday
                    </span>
                </div>
                <div className="flex justify-between gap-3 mb-4">
                    {[
                        { value: snapshot.checkedIn, label: 'Checked in', color: '#10b981' },
                        { value: snapshot.late, label: 'Late', color: '#f59e0b' },
                        { value: snapshot.absent, label: 'Absent', color: '#ef4444' },
                    ].map((stat) => (
                        <div
                            key={stat.label}
                            className="flex-1 text-center p-3 rounded-xl transition-all duration-200 hover:scale-[1.03] bg-white/50 dark:bg-slate-800/40 border border-gray-200/50 dark:border-white/10"
                        >
                            <div className="text-2xl font-bold" style={{ color: stat.color }}>{stat.value}</div>
                            <div className="text-[11px] text-gray-400 dark:text-slate-400 mt-1 font-medium">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>
            {/* Dynamic 7-day trend sparkline */}
            <svg className="w-full h-8 mt-3" fill="none" viewBox="0 0 100 20" preserveAspectRatio="none">
                <defs>
                    <linearGradient id="sparkline-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#6366f1" />
                        <stop offset="100%" stopColor="#a855f7" />
                    </linearGradient>
                </defs>
                <polyline
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    stroke="url(#sparkline-grad)"
                    fill="none"
                    points={points}
                    style={{ filter: 'drop-shadow(0 2px 4px rgba(99, 102, 241, 0.3))' }}
                />
                {/* Dot on latest point */}
                {(() => {
                    const lastX = 100;
                    const lastY = 18 - ((trendData[trendData.length - 1] - min) / range) * 14;
                    return <circle cx={lastX} cy={lastY} r="2.5" fill="#6366f1" stroke="white" strokeWidth="1" />;
                })()}
            </svg>
        </div>
    );
}
