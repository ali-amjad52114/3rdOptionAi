import React from 'react';
import { SavedItem, Option, DilemmaContext } from '../types';

interface SavedScreenProps {
  savedItems: SavedItem[];
  onOpenItem: (option: Option, context: DilemmaContext) => void;
  onDelete: (item: SavedItem) => void;
}

const SavedScreen: React.FC<SavedScreenProps> = ({ savedItems, onOpenItem, onDelete }) => {
  return (
    <div className="flex-1 w-full max-w-[1400px] mx-auto px-6 py-12 overflow-y-auto animate-fade-in">
      <div className="flex items-end justify-between mb-10">
        <div>
          <h1 className="text-4xl font-bold text-main mb-2">Saved Strategies</h1>
          <p className="text-muted">Your personal collection of lateral thinking breakthroughs.</p>
        </div>
        <div className="text-sm text-muted font-medium border border-border-base rounded-lg px-3 py-1 bg-surface">
          {savedItems.length} Items
        </div>
      </div>

      {savedItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-64 border-2 border-dashed border-border-base rounded-2xl bg-surface/30">
          <span className="material-symbols-outlined text-6xl text-muted/50 mb-4">bookmark_border</span>
          <p className="text-muted text-lg font-medium">No saved strategies yet.</p>
          <p className="text-muted/70 text-sm mt-2">Generate options and click "Save to Dashboard" to see them here.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedItems.map((item) => (
            <div 
              key={item.id}
              onClick={() => onOpenItem(item.option, item.context)}
              className="group flex flex-col bg-surface rounded-xl border border-border-base overflow-hidden hover:border-primary/50 transition-all hover:shadow-lg cursor-pointer"
            >
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-3">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${
                    item.option.riskLevel === 'Low' ? 'bg-green-500/10 text-green-500 border-green-500/20' :
                    item.option.riskLevel === 'Medium' ? 'bg-orange-500/10 text-orange-500 border-orange-500/20' :
                    'bg-red-500/10 text-red-500 border-red-500/20'
                  }`}>
                    {item.option.riskLevel} Risk
                  </span>
                  <button 
                    onClick={(e) => { e.stopPropagation(); onDelete(item); }}
                    className="text-muted hover:text-red-400 transition-colors p-1"
                  >
                    <span className="material-symbols-outlined text-lg">delete</span>
                  </button>
                </div>
                
                <h3 className="text-xl font-bold text-main mb-2 line-clamp-2">{item.option.title}</h3>
                <p className="text-muted text-sm mb-4 line-clamp-3">{item.option.insight}</p>
                
                <div className="mt-auto pt-4 border-t border-border-base flex items-center justify-between">
                  <span className="text-xs text-muted">Saved {new Date(item.savedAt).toLocaleDateString()}</span>
                  <span className="text-primary text-xs font-bold uppercase flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    View Plan <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SavedScreen;