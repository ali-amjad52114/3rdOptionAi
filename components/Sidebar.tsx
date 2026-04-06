import React from 'react';
import { HistoryItem, User } from '../types';

interface SidebarProps {
  user: User;
  history: HistoryItem[];
  theme: 'light' | 'dark';
  onNewDilemma: () => void;
  onLoadHistory: (item: HistoryItem) => void;
  onProfileClick: () => void;
  onToggleTheme: () => void;
  onAnalyticsClick: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  user, 
  history,
  theme,
  onNewDilemma, 
  onLoadHistory,
  onProfileClick,
  onToggleTheme,
  onAnalyticsClick
}) => {
  return (
    <aside className="hidden md:flex flex-col w-72 h-full border-r border-border-base bg-app p-6 flex-shrink-0 transition-colors duration-300">
      <div className="flex items-center gap-3 text-main mb-10 cursor-pointer" onClick={onNewDilemma}>
        <div className="size-8 text-primary">
          <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
            <path d="M24 45.8096C19.6865 45.8096 15.4698 44.5305 11.8832 42.134C8.29667 39.7376 5.50128 36.3314 3.85056 32.3462C2.19985 28.361 1.76794 23.9758 2.60947 19.7452C3.451 15.5145 5.52816 11.6284 8.57829 8.5783C11.6284 5.52817 15.5145 3.45101 19.7452 2.60948C23.9758 1.76795 28.361 2.19986 32.3462 3.85057C36.3314 5.50129 39.7376 8.29668 42.134 11.8833C44.5305 15.4698 45.8096 19.6865 45.8096 24L24 24L24 45.8096Z" fill="currentColor"></path>
          </svg>
        </div>
        <h2 className="text-xl font-bold tracking-tight">Third Option AI</h2>
      </div>

      <div className="flex flex-col gap-6 flex-1 overflow-y-auto pr-2 custom-scrollbar">
        <div>
          <h3 className="text-muted text-xs font-bold uppercase tracking-wider mb-4">History</h3>
          <div className="flex flex-col gap-2">
            {/* New Dilemma Button */}
            <div 
              onClick={onNewDilemma}
              className="flex items-center gap-3 px-3 py-2 rounded-lg bg-surface border border-border-base/50 cursor-pointer transition-all hover:bg-surface-highlight hover:border-primary/30 shadow-sm"
            >
              <span className="material-symbols-outlined text-primary text-[20px]">edit_note</span>
              <div className="flex flex-col">
                <p className="text-main text-sm font-medium leading-none mb-1">New Dilemma</p>
                <p className="text-muted text-xs">Start fresh</p>
              </div>
            </div>

            {/* History Items */}
            {history.length === 0 ? (
              <div className="px-3 py-4 text-center">
                 <p className="text-muted text-xs italic">No history yet.</p>
              </div>
            ) : (
              history.map((item) => (
                <div 
                  key={item.id}
                  onClick={() => onLoadHistory(item)}
                  className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-surface cursor-pointer transition-colors group"
                >
                  <span className="material-symbols-outlined text-muted group-hover:text-main text-[20px] transition-colors">history</span>
                  <div className="flex flex-col overflow-hidden">
                    <p className="text-muted-foreground text-sm font-medium leading-none mb-1 group-hover:text-main truncate w-full">
                      {item.title}
                    </p>
                    <p className="text-muted text-xs truncate">
                      {new Date(item.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Footer Area with Theme Toggle and Profile */}
      <div className="flex flex-col gap-4 pt-6 border-t border-border-base">
        
        {/* Analytics Button (Admin View) */}
        <div 
          onClick={onAnalyticsClick}
          className="flex items-center gap-3 px-2 py-2 cursor-pointer rounded-lg hover:bg-surface transition-colors group"
        >
          <span className="material-symbols-outlined text-muted group-hover:text-primary text-[20px]">bar_chart</span>
          <span className="text-sm font-medium text-muted group-hover:text-main">
            View Analytics
          </span>
        </div>

        {/* Theme Toggle */}
        <div 
          onClick={onToggleTheme}
          className="flex items-center justify-between px-2 py-2 cursor-pointer rounded-lg hover:bg-surface transition-colors group"
        >
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-muted group-hover:text-main text-[20px]">
              {theme === 'dark' ? 'dark_mode' : 'light_mode'}
            </span>
            <span className="text-sm font-medium text-muted group-hover:text-main">
              {theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
            </span>
          </div>
          
          <div className={`w-10 h-5 rounded-full relative transition-colors ${theme === 'dark' ? 'bg-primary' : 'bg-slate-300'}`}>
            <div className={`absolute top-1 w-3 h-3 rounded-full bg-white transition-transform duration-300 ${theme === 'dark' ? 'left-6' : 'left-1'}`}></div>
          </div>
        </div>

        {/* Profile */}
        <div 
          onClick={onProfileClick}
          className="flex items-center gap-3 cursor-pointer hover:bg-surface p-2 rounded-lg transition-colors"
        >
          <div className="size-8 rounded-full bg-cover bg-center border border-border-base" style={{ backgroundImage: `url('${user.avatar}')` }}></div>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-main">{user.name}</span>
            <span className="text-xs text-muted">{user.plan}</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
