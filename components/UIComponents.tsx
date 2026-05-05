// Empty State Component
export function EmptyState({
    icon: Icon,
    title,
    description,
    actionLabel,
    onAction
}: {
    icon: any;
    title: string;
    description: string;
    actionLabel?: string;
    onAction?: () => void;
}) {
    return (
        <div className="text-center py-20">
            <div className="w-20 h-20 rounded-full bg-white/5 mx-auto mb-4 flex items-center justify-center">
                <Icon size={32} className="text-white/20" />
            </div>
            <h3 className="font-bold mb-2 text-white">{title}</h3>
            <p className="text-sm text-white/50 mb-4 max-w-xs mx-auto">{description}</p>
            {actionLabel && onAction && (
                <button
                    onClick={onAction}
                    className="bg-[#FF6B00] text-white px-8 py-3 rounded-2xl font-black text-sm shadow-[0_0_20px_rgba(255,107,0,0.2)] transition-all active:scale-95"
                >
                    {actionLabel}
                </button>
            )}
        </div>
    );
}

// Product Card Skeleton
export function ProductCardSkeleton() {
    return (
        <div className="bg-[#1C1C1E] p-4 rounded-[2rem] flex flex-col gap-4 animate-pulse border border-white/5">
            <div className="aspect-square rounded-2xl bg-white/5" />
            <div className="space-y-2">
                <div className="h-4 bg-white/5 rounded w-3/4" />
                <div className="h-3 bg-white/5 rounded w-1/2" />
            </div>
        </div>
    );
}
