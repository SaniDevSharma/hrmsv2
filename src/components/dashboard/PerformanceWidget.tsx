import { useState } from 'react';
import type { DashboardStats } from '../../types';

interface PerformanceWidgetProps {
    performers: DashboardStats['topPerformers'];
}

export function PerformanceWidget({ performers }: PerformanceWidgetProps) {
    const [tab, setTab] = useState<'top' | 'attention'>('top');
    const sorted = [...performers].sort((a, b) => tab === 'top' ? b.score - a.score : a.score - b.score);
    const display = sorted.slice(0, 5);

    return (
        <div className="glass-card glass-card-hover p-5">
            <div className="flex gap-2 mb-4 text-xs font-semibold">
                <button
                    onClick={() => setTab('top')}
                    className={`px-3.5 py-1.5 rounded-xl transition-all duration-200 ${tab === 'top' ? 'text-white' : 'text-gray-500 dark:text-slate-400'}`}
                    style={tab === 'top'
                        ? { background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', boxShadow: '0 2px 10px rgba(99, 102, 241, 0.3)' }
                        : { background: 'rgba(156, 163, 175, 0.1)', border: '1px solid rgba(209,213,219,0.3)' }
                    }
                >
                    Top Performance
                </button>
                <button
                    onClick={() => setTab('attention')}
                    className={`px-3.5 py-1.5 rounded-xl transition-all duration-200 ${tab === 'attention' ? 'text-white' : 'text-gray-500 dark:text-slate-400 hover:bg-white/60 dark:hover:bg-white/10'}`}
                    style={tab === 'attention'
                        ? { background: 'linear-gradient(135deg, #f59e0b, #f97316)', boxShadow: '0 2px 10px rgba(245,158,11,0.3)' }
                        : { background: 'rgba(156, 163, 175, 0.1)', border: '1px solid rgba(209,213,219,0.3)' }
                    }
                >
                    Needs Attention
                </button>
            </div>

            {display.map((performer, idx) => {
                const barColor = tab === 'top'
                    ? 'linear-gradient(90deg, #6366f1, #a78bfa)'
                    : performer.score < 90
                        ? 'linear-gradient(90deg, #ef4444, #f97316)'
                        : 'linear-gradient(90deg, #f59e0b, #fbbf24)';
                return (
                    <div
                        key={performer.id}
                        className="flex items-center gap-3 py-2.5 group"
                        style={{
                            borderBottom: idx < display.length - 1 ? '1px solid rgba(229, 231, 235, 0.3)' : 'none',
                            animation: `fadeInUp 0.3s ease-out ${idx * 60}ms both`,
                        }}
                    >
                        <img
                            src={performer.avatar}
                            alt={performer.name}
                            className="w-8 h-8 rounded-xl object-cover transition-shadow duration-300 group-hover:shadow-md shrink-0"
                            style={{ border: '2px solid rgba(255,255,255,0.6)' }}
                        />
                        <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-center mb-1">
                                <span className="text-sm font-medium text-gray-800 dark:text-slate-200 truncate">{performer.name}</span>
                                <span className="text-sm font-bold tabular-nums ml-2 shrink-0">
                                    <span className="gradient-text">{performer.score}%</span>
                                </span>
                            </div>
                            {/* Progress bar */}
                            <div className="w-full h-1.5 rounded-full overflow-hidden bg-gray-200/40 dark:bg-slate-700/40">
                                <div
                                    className="h-full rounded-full transition-all duration-700"
                                    style={{
                                        width: `${performer.score}%`,
                                        background: barColor,
                                        boxShadow: `0 0 8px rgba(99,102,241,0.2)`,
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
