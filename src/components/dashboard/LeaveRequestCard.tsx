import { Calendar } from 'lucide-react';
import type { DashboardStats } from '../../types';

interface LeaveRequestCardProps {
    requests: DashboardStats['leaveRequests'];
}

export function LeaveRequestCard({ requests }: LeaveRequestCardProps) {
    const percentage = Math.round((requests.pending / requests.total) * 100);

    return (
        <div className="glass-card glass-card-hover p-6 flex-1 flex flex-col justify-between h-full">
            <div>
                <div className="flex items-center gap-2.5 font-semibold text-gray-800 dark:text-white mb-2">
                    <span
                        className="p-2 rounded-xl"
                        style={{
                            background: 'rgba(99, 102, 241, 0.08)',
                            color: '#6366f1',
                        }}
                    >
                        <Calendar className="w-4 h-4" />
                    </span>
                    Leave Request
                </div>
                <p className="text-xs text-gray-400 dark:text-slate-400 mb-4 ml-0.5">Track pending, approved, and rejected leave requests in real time.</p>
            </div>
            <div>
                <div className="flex items-end justify-between mb-3">
                    <div
                        className="text-5xl font-extrabold tracking-tight gradient-text"
                    >
                        {requests.pending}
                    </div>
                    <a
                        href="#"
                        className="text-sm font-semibold gradient-text hover:opacity-80 transition-opacity"
                    >
                        View All →
                    </a>
                </div>
                <div className="w-full h-2 rounded-full overflow-hidden bg-gray-200/50 dark:bg-slate-700/50">
                    <div
                        className="h-2 rounded-full transition-all duration-700"
                        style={{
                            width: `${percentage}%`,
                            background: 'linear-gradient(90deg, #6366f1, #a855f7)',
                            boxShadow: '0 0 12px rgba(99, 102, 241, 0.4)',
                        }}
                    />
                </div>
            </div>
        </div>
    );
}
