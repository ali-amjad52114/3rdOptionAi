import React, { useEffect, useState } from 'react';
import { Option, DetailedPlan, DilemmaContext } from '../types';
import { generateDetailedPlan } from '../services/geminiService';

interface DetailModalProps {
  option: Option;
  context: DilemmaContext;
  onClose: () => void;
  onSave: () => void;
  isSaved: boolean;
}

const DetailModal: React.FC<DetailModalProps> = ({ option, context, onClose, onSave, isSaved }) => {
  const [plan, setPlan] = useState<DetailedPlan | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const fetchPlan = async () => {
      setLoading(true);
      const data = await generateDetailedPlan(option, context);
      if (isMounted) {
        setPlan(data);
        setLoading(false);
      }
    };
    fetchPlan();
    return () => { isMounted = false; };
  }, [option, context]);

  return (
    <div className="fixed inset-0 z-50 flex h-full w-full items-center justify-center bg-black/60 backdrop-blur-sm p-4 md:p-8 animate-fade-in">
      {/* Modal Content */}
      <div className="flex flex-col w-full max-w-[1100px] max-h-[95vh] bg-surface rounded-2xl shadow-2xl overflow-hidden border border-border-base">
        
        {/* Modal Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center px-8 py-6 border-b border-border-base bg-surface flex-shrink-0">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-500 text-xs font-bold uppercase tracking-wider">
                <span className="material-symbols-outlined text-[14px]">bolt</span>
                Feasibility: {plan?.feasibilityScore ?? '...'}%
              </span>
              <span className="text-muted text-sm font-medium">Strategy #{option.id.slice(-4)}</span>
            </div>
            <h2 className="text-main text-2xl md:text-3xl font-bold leading-tight tracking-tight">{option.title}</h2>
            <p className="text-muted text-sm md:text-base font-normal max-w-2xl">{loading ? "Analyzing implementation details..." : plan?.description}</p>
          </div>
          <div className="flex gap-3 mt-4 md:mt-0">
            <button className="flex items-center justify-center w-10 h-10 rounded-full bg-app hover:bg-surface-highlight text-main transition-colors border border-border-base/50">
              <span className="material-symbols-outlined">ios_share</span>
            </button>
            <button onClick={onClose} className="flex items-center justify-center w-10 h-10 rounded-full bg-app hover:bg-surface-highlight text-main transition-colors border border-border-base/50">
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto custom-scrollbar bg-app/50">
          {loading ? (
            <div className="flex items-center justify-center h-64">
              <div className="flex flex-col items-center gap-4">
                 <span className="material-symbols-outlined text-4xl text-primary animate-spin">refresh</span>
                 <p className="text-muted">Drafting roadmap...</p>
              </div>
            </div>
          ) : (
            <div className="p-8 flex flex-col gap-10">
              {/* Visualize Path (Horizontal Timeline) */}
              <section>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-main text-xl font-bold flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">timeline</span>
                    Visualize Path
                  </h3>
                  <span className="text-xs text-muted bg-surface border border-border-base px-2 py-1 rounded">Estimated: 3-4 Months</span>
                </div>
                <div className="relative">
                  {/* Connecting Line */}
                  <div className="absolute top-1/2 left-0 w-full h-1 bg-border-base -translate-y-1/2 z-0 rounded-full"></div>
                  <div className="absolute top-1/2 left-0 w-1/3 h-1 bg-gradient-to-r from-primary to-primary/50 -translate-y-1/2 z-0 rounded-full"></div>
                  
                  <div className="relative z-10 grid grid-cols-3 gap-4">
                    {plan?.phases.map((phase, idx) => (
                      <div key={idx} className="group flex flex-col items-center cursor-pointer">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center border-4 border-surface shadow-lg transition-transform group-hover:scale-110 ${idx === 0 ? 'bg-primary shadow-primary/20 text-white' : 'bg-surface-highlight border-border-base text-main'}`}>
                          <span className="material-symbols-outlined">{phase.icon || 'circle'}</span>
                        </div>
                        <div className="mt-4 text-center">
                          <p className="text-main font-bold text-lg">{phase.name}</p>
                          <p className="text-muted text-sm">{phase.duration}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Main Content Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* LEFT COLUMN: Roadmap (7 cols) */}
                <div className="lg:col-span-7 flex flex-col gap-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-main text-xl font-bold flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary">list_alt</span>
                      Implementation Roadmap
                    </h3>
                    <button className="text-xs text-primary hover:text-main transition-colors font-medium">Expand All</button>
                  </div>
                  <div className="flex flex-col gap-3">
                    {plan?.roadmap.map((step, idx) => (
                      <label key={idx} className="flex group cursor-pointer bg-surface hover:bg-surface-highlight p-4 rounded-lg border border-border-base transition-all">
                        <div className="flex items-start gap-4 w-full">
                          <div className="relative flex items-center justify-center mt-1">
                            <input type="checkbox" className="peer h-5 w-5 rounded border-border-base bg-transparent text-primary focus:ring-0 focus:ring-offset-0 cursor-pointer" defaultChecked={idx === 0} />
                          </div>
                          <div className="flex flex-col flex-1">
                            <span className="text-main text-base font-medium group-hover:text-primary transition-colors">{step.task}</span>
                            <span className="text-muted text-sm mt-1">{step.description}</span>
                          </div>
                          <span className="text-muted text-xs font-mono bg-app px-2 py-1 rounded min-w-[60px] text-center border border-border-base">{step.week}</span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* RIGHT COLUMN: Metrics & Obstacles (5 cols) */}
                <div className="lg:col-span-5 flex flex-col gap-8">
                  {/* Success Metrics */}
                  <div>
                    <h3 className="text-main text-xl font-bold flex items-center gap-2 mb-4">
                      <span className="material-symbols-outlined text-primary">monitoring</span>
                      Success Metrics
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                      {plan?.metrics.costReduction && (
                        <div className="bg-surface p-4 rounded-lg border border-border-base flex flex-col">
                          <span className="text-muted text-xs font-medium uppercase tracking-wider">Cost Reduction</span>
                          <div className="flex items-end gap-2 mt-2">
                            <span className="text-3xl font-bold text-main">{plan.metrics.costReduction}%</span>
                            <span className="material-symbols-outlined text-green-500 text-xl mb-1">arrow_downward</span>
                          </div>
                          <div className="w-full bg-app h-1 mt-3 rounded-full overflow-hidden">
                            <div className="bg-green-500 h-full" style={{ width: `${plan.metrics.costReduction}%` }}></div>
                          </div>
                        </div>
                      )}
                      
                      {plan?.metrics.growth && (
                        <div className="bg-surface p-4 rounded-lg border border-border-base flex flex-col">
                          <span className="text-muted text-xs font-medium uppercase tracking-wider">Growth</span>
                          <div className="flex items-end gap-2 mt-2">
                            <span className="text-3xl font-bold text-main">{plan.metrics.growth}x</span>
                            <span className="material-symbols-outlined text-primary text-xl mb-1">arrow_upward</span>
                          </div>
                          <div className="w-full bg-app h-1 mt-3 rounded-full overflow-hidden">
                            <div className="bg-primary h-full" style={{ width: '70%' }}></div>
                          </div>
                        </div>
                      )}

                       {plan?.metrics.happiness && (
                        <div className="bg-surface p-4 rounded-lg border border-border-base flex flex-col">
                          <span className="text-muted text-xs font-medium uppercase tracking-wider">Satisfaction</span>
                          <div className="flex items-end gap-2 mt-2">
                            <span className="text-3xl font-bold text-main">{plan.metrics.happiness}%</span>
                            <span className="material-symbols-outlined text-yellow-500 text-xl mb-1">sentiment_satisfied</span>
                          </div>
                          <div className="w-full bg-app h-1 mt-3 rounded-full overflow-hidden">
                            <div className="bg-yellow-500 h-full" style={{ width: `${plan.metrics.happiness}%` }}></div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Obstacles & Solutions */}
                  <div>
                    <h3 className="text-main text-xl font-bold flex items-center gap-2 mb-4">
                      <span className="material-symbols-outlined text-primary">warning</span>
                      Obstacles & Solutions
                    </h3>
                    <div className="flex flex-col gap-4">
                      {plan?.risks.map((risk, idx) => (
                        <div key={idx} className="bg-surface rounded-lg border border-border-base overflow-hidden">
                          <div className={`flex items-center gap-3 p-3 border-b border-border-base/50 ${risk.level === 'High' ? 'bg-red-500/10' : 'bg-orange-500/10'}`}>
                            <span className={`material-symbols-outlined text-sm ${risk.level === 'High' ? 'text-red-400' : 'text-orange-400'}`}>{risk.level === 'High' ? 'error' : 'warning'}</span>
                            <p className={`text-sm font-semibold ${risk.level === 'High' ? 'text-red-500' : 'text-orange-500'}`}>{risk.name}</p>
                          </div>
                          <div className="flex items-start gap-3 p-3 bg-green-500/5">
                            <span className="material-symbols-outlined text-green-500 text-sm mt-0.5">check_circle</span>
                            <p className="text-muted text-sm">{risk.mitigation}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Action Bar */}
        <div className="px-8 py-5 border-t border-border-base bg-surface flex flex-col md:flex-row justify-between items-center gap-4 flex-shrink-0">
          <div className="flex items-center gap-2 text-muted text-sm">
            <span className="material-symbols-outlined text-lg">info</span>
            <span>AI generated plan. Last updated just now.</span>
          </div>
          <div className="flex gap-3 w-full md:w-auto">
            <button className="flex-1 md:flex-none px-5 py-2.5 rounded-lg border border-border-base text-main hover:bg-app transition-colors font-medium flex items-center justify-center gap-2">
              <span className="material-symbols-outlined text-lg">refresh</span>
              Regenerate
            </button>
            <button 
              onClick={onSave}
              className={`flex-1 md:flex-none px-6 py-2.5 rounded-lg font-bold transition-all shadow-lg flex items-center justify-center gap-2 ${
                isSaved 
                ? 'bg-green-600 hover:bg-green-700 text-white shadow-green-500/20' 
                : 'bg-primary hover:bg-blue-600 text-white shadow-blue-500/20'
              }`}
            >
              <span className="material-symbols-outlined text-lg">{isSaved ? 'check' : 'bookmark'}</span>
              {isSaved ? 'Saved' : 'Save to Dashboard'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailModal;