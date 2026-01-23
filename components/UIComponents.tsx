// Skeleton Loader Component
export function ServiceCardSkeleton() {
    return (
        <div className="bg-[#1C1C1E] p-4 rounded-3xl flex items-center gap-4 animate-pulse">
            <div className="w-12 h-12 rounded-2xl bg-white/10" />
            <div className="flex-1 space-y-2">
                <div className="h-4 bg-white/10 rounded w-3/4" />
                <div className="h-3 bg-white/10 rounded w-1/2" />
            </div>
            <div className="w-16 h-8 bg-white/10 rounded-full" />
        </div>
    );
}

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
                    className="bg-white text-black px-6 py-3 rounded-full font-bold hover:bg-white/90 transition-colors"
                >
                    {actionLabel}
                </button>
            )}
        </div>
    );
}

// Offline Indicator Component
export function OfflineIndicator({ isOnline }: { isOnline: boolean }) {
    if (isOnline) return null;

    return (
        <div className="fixed top-0 left-0 right-0 bg-amber-500 text-black text-center py-2 text-xs font-bold z-50 animate-pulse">
            Нет подключения к интернету
        </div>
    );
}
