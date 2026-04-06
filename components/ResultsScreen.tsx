import React from 'react';
import { Option } from '../types';
import { analyticsService } from '../services/analyticsService';

interface ResultsScreenProps {
  options: Option[];
  onSelectOption: (option: Option) => void;
  onRegenerate: () => void;
}

const ResultsScreen: React.FC<ResultsScreenProps> = ({ options, onSelectOption, onRegenerate }) => {
  
  const handleOptionClick = (option: Option) => {
    analyticsService.logEvent('action', 'Clicked Option Card', { optionTitle: option.title });
    onSelectOption(option);
  };

  const handleRegenerateClick = () => {
    analyticsService.logEvent('action', 'Clicked Refine & Regenerate');
    onRegenerate();
  };

  return (
    <div className="flex-1 w-full max-w-[1400px] mx-auto px-4 md:px-10 py-8 md:py-12 overflow-y-auto">
      {/* Page Heading & Context */}
      <div className="mb-12 animate-fade-in">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-3 text-primary font-medium text-sm uppercase tracking-wider">
              <span className="material-symbols-outlined text-sm">psychology</span>
              <span>Lateral Thinking Analysis</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black leading-tight tracking-tight mb-4 text-main">
              Instead of <span className="text-muted/40 decoration-slice">A</span> vs. <span className="text-muted/40">B</span>...
            </h1>
            <p className="text-muted text-lg font-normal leading-relaxed">
              We've analyzed your dilemma using lateral thinking principles. Here are alternative paths that break the binary choice, complete with risk assessments and actionable first steps.
            </p>
          </div>
          
          {/* Filter/Sort (Visual only) */}
          <div className="flex gap-2">
            <button 
              onClick={() => analyticsService.logEvent('action', 'Clicked Sort Risk')}
              className="px-4 py-2 rounded-lg bg-surface text-sm font-medium hover:bg-surface-highlight transition-colors text-main border border-border-base shadow-sm"
            >
              Sort by Risk
            </button>
            <button className="px-4 py-2 rounded-lg bg-primary/20 text-primary text-sm font-medium border border-primary/20">Recommended</button>
          </div>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {options.map((option, index) => (
          <div 
            key={option.id}
            onClick={() => handleOptionClick(option)}
            className="group relative flex flex-col bg-surface/60 backdrop-blur-xl rounded-3xl border border-white/20 dark:border-white/5 overflow-hidden hover:border-primary/50 transition-all duration-500 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] hover:shadow-[0_20px_40px_rgba(43,141,238,0.15)] hover:-translate-y-2 cursor-pointer animate-slide-up"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {/* Highlight for first option as recommended */}
            {index === 0 && (
               <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-primary via-purple-500 to-blue-400 opacity-90 group-hover:h-2 transition-all duration-300"></div>
            )}
            
            <div className="p-6 flex flex-col h-full">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl font-bold text-main group-hover:text-primary transition-colors">{option.title}</h3>
                <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${
                  option.riskLevel === 'Low' ? 'bg-green-500/10 text-green-500 border-green-500/20' :
                  option.riskLevel === 'Medium' ? 'bg-orange-500/10 text-orange-500 border-orange-500/20' :
                  'bg-red-500/10 text-red-500 border-red-500/20'
                }`}>
                  {option.riskLevel} Risk
                </span>
              </div>
              
              <div className="mb-6 flex-grow">
                <div className="flex items-center gap-2 mb-2 text-muted/80 text-xs font-bold uppercase tracking-widest">
                  <span className="material-symbols-outlined text-sm">lightbulb</span> Insight
                </div>
                <p className="text-main/80 text-base leading-relaxed">
                  {option.insight}
                </p>
              </div>
              
              <div className="bg-app rounded-xl p-4 mb-6 border border-border-base">
                <div className="flex items-center gap-2 mb-2 text-primary text-xs font-bold uppercase tracking-widest">
                  <span className="material-symbols-outlined text-sm">flag</span> First Step
                </div>
                <p className="text-main text-sm font-medium">
                  {option.firstStep}
                </p>
              </div>
              
              <div className="flex items-center justify-between pt-4 border-t border-border-base mt-auto">
                <span className="text-xs text-muted font-medium">Click for implementation plan</span>
                <div className="flex gap-2">
                  <button 
                    className="p-2 rounded-lg hover:bg-surface-highlight text-muted hover:text-red-400 transition-colors" 
                    onClick={(e) => { e.stopPropagation(); analyticsService.logEvent('action', 'Clicked Thumbs Down'); }}
                  >
                    <span className="material-symbols-outlined text-[20px]">thumb_down</span>
                  </button>
                  <button 
                    className="p-2 rounded-lg hover:bg-surface-highlight text-muted hover:text-primary transition-colors" 
                    onClick={(e) => { e.stopPropagation(); analyticsService.logEvent('action', 'Clicked Thumbs Up'); }}
                  >
                    <span className="material-symbols-outlined text-[20px]">thumb_up</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="mt-16 text-center pb-8">
        <p className="text-muted mb-4">Not satisfied with these options?</p>
        <button 
          onClick={handleRegenerateClick}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-border-base hover:bg-surface hover:border-primary/50 text-muted hover:text-main transition-all"
        >
          <span className="material-symbols-outlined">edit</span>
          <span>Refine Constraints & Regenerate</span>
        </button>
      </div>
    </div>
  );
};

export default ResultsScreen;
