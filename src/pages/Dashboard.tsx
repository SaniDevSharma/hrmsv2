import { useEffect, useState } from 'react';
import { api } from '../services/apiService';
import type { DashboardStats } from '../types';
import { Users, Briefcase, Calendar, Building2 } from 'lucide-react';

function getGreeting() {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
}

export function Dashboard() {
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [loading, setLoading] = useState(true);

    // Modal states

    useEffect(() => {
        Promise.all([
            api.getDashboardStats(),
            api.getAttendance(),
            api.getEmployees(),
        ]).then(([statsData]) => {
            setStats(statsData);
            setLoading(false);
        });
    }, []);

    if (loading || !stats) {
        return (
            <div className="flex justify-center items-center h-[60vh]">
                <div className="flex flex-col items-center gap-3">
                    <div
                        className="w-10 h-10 rounded-xl animate-spin"
                        style={{
                            background: 'linear-gradient(135deg, #6366f1, #a78bfa)',
                            opacity: 0.7,
                        }}
                    />
                    <span className="text-sm text-gray-400 dark:text-slate-400 font-medium">Loading dashboard…</span>
                </div>
            </div>
        );
    }

    const today = new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        day: 'numeric',
        month: 'short',
    });

    const miniStats = [
        { icon: <Users className="w-4 h-4" />, value: stats.activeToday, label: 'Active Today', color: '#10b981' },
        { icon: <Briefcase className="w-4 h-4" />, value: stats.openPositions, label: 'Open Positions', color: '#f59e0b' },
        { icon: <Calendar className="w-4 h-4" />, value: stats.leaveRequests.pending, label: 'Pending Leaves', color: '#6366f1' },
        { icon: <Building2 className="w-4 h-4" />, value: stats.departmentBreakdown.length, label: 'Departments', color: '#ec4899' },
    ];



    return (
        <div>
            {/* Greeting Header */}
            <div className="mb-6" style={{ animation: 'fadeInUp 0.4s ease-out both' }}>
                <h1 className="text-2xl md:text-3xl font-bold gradient-text dark:text-white dark:!bg-none dark:!text-fill-color-initial">
                    {getGreeting()}, Admin
                </h1>
                <p className="text-sm text-gray-400 dark:text-slate-400 mt-1 font-medium">{today} · Here's your HR overview</p>
            </div>

            {/* Mini Stat Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6" style={{ animation: 'fadeInUp 0.4s ease-out 0.05s both' }}>
                {miniStats.map((s, i) => (
                    <div
                        key={s.label}
                        className="glass-card glass-card-hover p-4 flex items-center gap-3"
                        style={{ animation: `fadeInUp 0.35s ease-out ${0.05 + i * 0.06}s both` }}
                    >
                        <div
                            className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                            style={{ background: `${s.color}15`, color: s.color }}
                        >
                            {s.icon}
                        </div>
                        <div>
                            <div className="text-xl font-extrabold text-gray-800 dark:text-white tabular-nums">{s.value}</div>
                            <div className="text-[11px] text-gray-400 dark:text-slate-400 font-medium">{s.label}</div>
                        </div>
                    </div>
                ))}
            </div>

            <div
                className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-6"
                style={{ gridAutoRows: 'minmax(0, auto)' }}>



            </div>



        </div>
    );
}
