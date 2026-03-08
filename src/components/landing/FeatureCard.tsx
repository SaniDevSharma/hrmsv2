export function FeatureCard({ icon, title, desc }: { icon: string; title: string; desc: string }) {
    return (
        <div
            className="rounded-xl p-3 text-center transition-all hover:scale-[1.03] cursor-default"
            style={{ background: 'rgba(255,255,255,0.25)', border: '1px solid rgba(255,255,255,0.35)' }}
        >
            <div className="text-lg mb-1">{icon}</div>
            <div className="text-xs font-bold text-gray-700 dark:text-slate-200 leading-tight">{title}</div>
            <div className="text-[10px] text-gray-400 dark:text-slate-500 mt-0.5">{desc}</div>
        </div>
    );
}
