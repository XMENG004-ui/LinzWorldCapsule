import React from 'react';
import { Search, Pause, Play, Activity } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ObserverHeaderProps {
  isFrozen: boolean;
  onToggleFreeze: () => void;
  onSearch: (agentId: string) => void;
}

export const ObserverHeader: React.FC<ObserverHeaderProps> = ({ isFrozen, onToggleFreeze, onSearch }) => {
  const [searchValue, setSearchValue] = React.useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchValue.trim()) {
      onSearch(searchValue.trim());
      setSearchValue('');
    }
  };

  return (
    <header className="flex items-center justify-between px-6 py-4 border-b border-white/5 bg-black/80 backdrop-blur-md">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="relative flex h-3 w-3">
            {!isFrozen && (
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            )}
            <span className={`relative inline-flex rounded-full h-3 w-3 ${isFrozen ? 'bg-amber-500' : 'bg-emerald-500'}`}></span>
          </div>
          <h1 className="text-sm font-medium tracking-widest text-slate-200 uppercase">Observer Hub</h1>
        </div>
        <div className="h-4 w-[1px] bg-white/10 mx-2" />
        <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
          <Activity className="w-3 h-3" />
          <span>SYS_ACTIVE</span>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <form onSubmit={handleSearch} className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-emerald-400 transition-colors" />
          <input
            type="text"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            placeholder="输入 Agent ID 检视情景记忆..."
            className="w-80 bg-white/5 border border-white/10 rounded-full py-1.5 pl-10 pr-4 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-all font-mono"
          />
        </form>

        <Button
          variant="secondary"
          onClick={onToggleFreeze}
          className={`font-mono text-xs border-white/10 ${isFrozen ? 'bg-amber-500/10 text-amber-500 border-amber-500/20 hover:bg-amber-500/20' : 'bg-white/5 text-slate-300 hover:bg-white/10'}`}
        >
          {isFrozen ? (
            <>
              <Play className="w-4 h-4 mr-2" />
              [▶ Resume]
            </>
          ) : (
            <>
              <Pause className="w-4 h-4 mr-2" />
              [⏸ Freeze]
            </>
          )}
        </Button>
      </div>
    </header>
  );
};
