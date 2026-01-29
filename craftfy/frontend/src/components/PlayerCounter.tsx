import { useGetPlayerCount } from '@/hooks/useQueries';
import { Users, RefreshCw } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function PlayerCounter() {
  const { data: playerCount, isLoading, isError, refetch, isFetching } = useGetPlayerCount();
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    if (isFetching && !isLoading) {
      setIsRefreshing(true);
      const timer = setTimeout(() => setIsRefreshing(false), 600);
      return () => clearTimeout(timer);
    }
  }, [isFetching, isLoading]);

  const handleManualRefresh = async () => {
    setIsRefreshing(true);
    await refetch();
    setTimeout(() => setIsRefreshing(false), 600);
  };

  if (isError) {
    return null;
  }

  return (
    <div className="inline-flex items-center gap-3 px-6 py-3 bg-card/40 backdrop-blur-md border border-neon-purple/30 rounded-full shadow-neon-purple transition-all duration-500 hover:shadow-neon-purple-lg hover:border-neon-purple/50 group">
      {/* Animated green pulse indicator */}
      <div className="relative flex items-center justify-center">
        <div className="absolute w-3 h-3 bg-green-500 rounded-full animate-ping-slow opacity-75" />
        <div className="relative w-3 h-3 bg-green-500 rounded-full shadow-[0_0_10px_rgba(34,197,94,0.6)]" />
      </div>

      {/* Player count display */}
      <div className="flex items-center gap-2">
        <Users className="w-5 h-5 text-neon-purple" />
        <span className="text-foreground font-semibold">
          {isLoading ? (
            <span className="inline-block w-8 h-5 bg-muted animate-pulse rounded" />
          ) : (
            <span className={`transition-all duration-300 ${isRefreshing ? 'opacity-50 scale-95' : 'opacity-100 scale-100'}`}>
              {playerCount ?? 0}
            </span>
          )}
        </span>
        <span className="text-muted-foreground text-sm">Online</span>
      </div>

      {/* Manual refresh button */}
      <button
        onClick={handleManualRefresh}
        disabled={isRefreshing || isLoading}
        className="ml-1 p-1 rounded-full hover:bg-neon-purple/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed group/refresh"
        aria-label="Refresh player count"
      >
        <RefreshCw 
          className={`w-4 h-4 text-neon-purple/70 group-hover/refresh:text-neon-purple transition-all duration-300 ${
            isRefreshing ? 'animate-spin' : ''
          }`}
        />
      </button>
    </div>
  );
}
