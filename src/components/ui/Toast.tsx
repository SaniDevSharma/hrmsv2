import { useEffect, useState, useCallback } from 'react';
import { CheckCircle2, XCircle, Info, X } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'info';

export interface ToastMessage {
    id: number;
    type: ToastType;
    title: string;
    description?: string;
}

let _addToast: ((t: Omit<ToastMessage, 'id'>) => void) | null = null;

export function showToast(type: ToastType, title: string, description?: string) {
    _addToast?.({ type, title, description });
}

export function ToastContainer() {
    const [toasts, setToasts] = useState<ToastMessage[]>([]);
    let nextId = 0;

    const addToast = useCallback((t: Omit<ToastMessage, 'id'>) => {
        const id = ++nextId;
        setToasts(prev => [...prev, { ...t, id }]);
        setTimeout(() => setToasts(prev => prev.filter(x => x.id !== id)), 4000);
    }, []);

    useEffect(() => {
        _addToast = addToast;
        return () => { _addToast = null; };
    }, [addToast]);

    if (toasts.length === 0) return null;

    const icons = {
        success: <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />,
        error: <XCircle className="w-5 h-5 text-red-500 shrink-0" />,
        info: <Info className="w-5 h-5 text-indigo-500 shrink-0" />,
    };

    const borders = {
        success: '1px solid rgba(16,185,129,0.3)',
        error: '1px solid rgba(239,68,68,0.3)',
        info: '1px solid rgba(99,102,241,0.3)',
    };

    return (
        <div className="fixed top-5 right-5 z-[200] flex flex-col gap-2 pointer-events-none" style={{ maxWidth: '360px' }}>
            {toasts.map(t => (
                <div
                    key={t.id}
                    className="pointer-events-auto flex items-start gap-3 px-4 py-3.5 rounded-2xl shadow-xl"
                    style={{
                        background: 'rgba(255,255,255,0.92)',
                        backdropFilter: 'blur(20px)',
                        border: borders[t.type],
                        boxShadow: '0 12px 40px rgba(0,0,0,0.12)',
                        animation: 'slideInRight 0.3s ease-out both',
                    }}
                >
                    {icons[t.type]}
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-gray-800">{t.title}</p>
                        {t.description && <p className="text-xs text-gray-400 mt-0.5">{t.description}</p>}
                    </div>
                    <button
                        onClick={() => setToasts(prev => prev.filter(x => x.id !== t.id))}
                        className="text-gray-300 hover:text-gray-600 transition-colors shrink-0 mt-0.5"
                    >
                        <X className="w-3.5 h-3.5" />
                    </button>
                </div>
            ))}
        </div>
    );
}
