import { Clock } from 'lucide-react';
import type { AttendanceRecord } from '../../types';

interface RecentAttendanceListProps {
    records: AttendanceRecord[];
}

export function RecentAttendanceList({ records }: RecentAttendanceListProps) {
    return (
        <div className="glass-card glass-card-hover p-6 flex flex-col h-full">
            <div className="flex items-center gap-2.5 font-semibold text-gray-800 dark:text-white mb-5">
                <span
                    className="p-2 rounded-xl"
                    style={{
                        background: 'rgba(99, 102, 241, 0.08)',
                        color: '#6366f1',
                    }}
                >
                    <Clock className="w-4 h-4" />
                </span>
                Recent Attendance
            </div>

            <div className="flex-1 flex flex-col gap-1">
                {records.map((record) => (
                    <div
                        key={record.id}
                        className="flex justify-between items-center rounded-xl px-3 py-2.5 transition-all duration-200 hover:bg-white/50 dark:hover:bg-white/10 group border-b border-gray-200/40 dark:border-white/10"
                    >
                        <div className="flex items-center gap-3">
                            <img
                                src={record.avatar}
                                alt={record.employeeName}
                                className="w-9 h-9 rounded-xl object-cover transition-shadow duration-200 group-hover:shadow-md"
                                style={{ border: '2px solid rgba(255,255,255,0.6)' }}
                            />
                            <div>
                                <div className="text-sm font-medium flex items-center gap-2 text-gray-800 dark:text-slate-200">
                                    {record.employeeName}
                                    <span
                                        className={`text-[10px] px-2 py-0.5 rounded-lg whitespace-nowrap font-medium ${record.status === 'Arrived Late'
                                            ? 'bg-amber-50 text-amber-600 border border-amber-200/50 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20'
                                            : record.status === 'Punctual'
                                                ? 'bg-emerald-50 text-emerald-600 border border-emerald-200/50 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20'
                                                : 'bg-red-50 text-red-500 border border-red-200/50 dark:bg-red-500/10 dark:text-red-400 dark:border-red-500/20'
                                            }`}
                                    >
                                        {record.status}
                                    </span>
                                </div>
                                <div className="text-xs text-gray-400 dark:text-slate-400">{record.department}</div>
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="text-sm font-medium text-gray-700 dark:text-slate-200">{record.time}</div>
                            <div className="text-xs text-gray-400 dark:text-slate-400">{record.type}</div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-4 flex justify-between items-end pt-3 border-t border-gray-200/40 dark:border-white/10">
                <div className="text-xs text-gray-400 dark:text-slate-400 w-1/2">230+ other attendance records logged today</div>
                <a
                    href="#"
                    className="text-sm font-semibold gradient-text hover:opacity-80 transition-opacity"
                >
                    See All Attendance →
                </a>
            </div>
        </div>
    );
}
