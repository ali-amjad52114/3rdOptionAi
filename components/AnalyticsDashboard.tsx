import React, { useEffect, useState } from 'react';
import { analyticsService } from '../services/analyticsService';

const AnalyticsDashboard: React.FC = () => {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    // Load stats on mount
    const data = analyticsService.getStats();
    setStats(data);
  }, []);

  if (!stats) return null;

  return (
    <div className="flex-1 w-full max-w-[1400px] mx-auto px-6 py-12 overflow-y-auto animate-fade-in">
      <div className="flex items-end justify-between mb-10">
        <div>
          <h1 className="text-4xl font-bold text-main mb-2">User Analytics</h1>
          <p className="text-muted">Tracking user behavior, time on page, and interaction hot-spots.</p>
        </div>
        <button 
          onClick={() => {
            if(window.confirm('Clear all analytics data?')) {
              analyticsService.clearAnalytics();
              setStats(analyticsService.getStats());
            }
          }}
          className="text-xs text-red-400 hover:text-red-300 border border-red-500/30 bg-red-500/10 px-4 py-2 rounded-lg"
        >
          Clear Data
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Time on Page */}
        <div className="bg-surface border border-border-base rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-6">
            <span className="material-symbols-outlined text-primary">timer</span>
            <h3 className="text-xl font-bold text-main">Avg. Time on Page</h3>
          </div>
          
          <div className="space-y-4">
            {stats.averageTimePerPage.length === 0 ? (
              <p className="text-muted italic">No page visits recorded yet.</p>
            ) : (
              stats.averageTimePerPage.map((p: any) => (
                <div key={p.page} className="flex flex-col gap-1">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium text-main capitalize">{p.page} Screen</span>
                    <span className="text-muted">{p.avgTimeSeconds}s avg ({p.visits} visits)</span>
                  </div>
                  <div className="w-full bg-app h-2 rounded-full overflow-hidden">
                    <div 
                      className="bg-primary h-full rounded-full" 
                      style={{ width: `${Math.min(100, (parseFloat(p.avgTimeSeconds) / 60) * 100)}%` }} // Scale to 60s
                    ></div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Interaction Heatmap (List style) */}
        <div className="bg-surface border border-border-base rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-6">
            <span className="material-symbols-outlined text-orange-500">touch_app</span>
            <h3 className="text-xl font-bold text-main">Top Interactions</h3>
          </div>
          
          <div className="space-y-3">
             {Object.keys(stats.interactions).length === 0 ? (
               <p className="text-muted italic">No interactions recorded yet.</p>
             ) : (
               Object.entries(stats.interactions)
                 .sort(([,a], [,b]) => (b as number) - (a as number))
                 .map(([label, count]) => (
                   <div key={label} className="flex items-center justify-between p-3 bg-app rounded-lg border border-border-base">
                     <span className="text-main font-medium">{label}</span>
                     <span className="bg-surface-highlight text-primary px-2 py-1 rounded text-xs font-bold">{count as number} clicks</span>
                   </div>
                 ))
             )}
          </div>
        </div>
      </div>

      {/* Recent Dilemmas */}
      <div className="bg-surface border border-border-base rounded-2xl p-6">
        <div className="flex items-center gap-2 mb-6">
          <span className="material-symbols-outlined text-green-500">psychology</span>
          <h3 className="text-xl font-bold text-main">User Dilemmas Log</h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border-base text-muted text-xs uppercase tracking-wider">
                <th className="pb-3 pl-2">Time</th>
                <th className="pb-3">Dilemma Description</th>
              </tr>
            </thead>
            <tbody>
              {stats.dilemmas.length === 0 ? (
                <tr>
                  <td colSpan={2} className="py-8 text-center text-muted italic">No dilemmas submitted yet.</td>
                </tr>
              ) : (
                stats.dilemmas.map((d: any, i: number) => (
                  <tr key={i} className="border-b border-border-base/50 last:border-0 hover:bg-app transition-colors">
                    <td className="py-3 pl-2 text-muted text-sm font-mono whitespace-nowrap w-40">
                      {new Date(d.timestamp).toLocaleString()}
                    </td>
                    <td className="py-3 text-main text-sm">
                      "{d.description}"
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
