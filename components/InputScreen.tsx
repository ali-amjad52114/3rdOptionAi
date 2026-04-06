import React, { useState } from 'react';
import { DilemmaContext } from '../types';

interface InputScreenProps {
  onSubmit: (context: DilemmaContext) => void;
  isLoading: boolean;
}

const InputScreen: React.FC<InputScreenProps> = ({ onSubmit, isLoading }) => {
  const [description, setDescription] = useState('');
  const [budget, setBudget] = useState('');
  const [timeframe, setTimeframe] = useState('');
  const [location, setLocation] = useState('');

  const handleSubmit = () => {
    if (!description.trim()) return;
    onSubmit({ description, budget, timeframe, location });
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-4 md:p-10 w-full max-w-5xl mx-auto h-full overflow-y-auto">
      {/* Hero Section */}
      <div className="w-full max-w-3xl mb-8 md:mb-12 text-center md:text-left space-y-3 animate-fade-in">
        <h1 className="text-5xl md:text-7xl font-black tracking-tight text-main leading-tight drop-shadow-sm transition-all">
          Escape the <br className="md:hidden" /><span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-blue-500 to-purple-500 animate-gradient-x">Binary Trap.</span>
        </h1>
        <p className="text-muted text-lg md:text-xl font-normal max-w-xl mx-auto md:mx-0">
          Don't settle for A or B. Describe your dilemma below and let AI find option C.
        </p>
      </div>

      {/* Main Input Area */}
      <div className="w-full max-w-3xl flex flex-col gap-6 animate-slide-up">
        {/* Text Area Container */}
        <div className="relative group rounded-2xl bg-surface/60 backdrop-blur-2xl border border-white/20 dark:border-white/5 focus-within:ring-2 focus-within:ring-primary/50 focus-within:border-primary transition-all shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)]">
          <textarea
            className="w-full h-48 md:h-64 bg-transparent border-none text-main text-lg p-6 resize-none focus:ring-0 placeholder:text-muted/60"
            placeholder="Describe your situation here...&#10;&#10;Example: I want to quit my job to travel, but I'm afraid of running out of money and leaving a gap on my resume. Everyone says I have to choose one or the other."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          ></textarea>
          
          {/* Toolbar inside Textarea */}
          <div className="absolute bottom-4 right-4 flex items-center gap-2">
            <button aria-label="Use voice input" className="flex items-center justify-center p-3 rounded-full bg-app hover:bg-surface-highlight text-muted hover:text-main transition-all group/mic border border-border-base">
              <span className="material-symbols-outlined group-hover/mic:scale-110 transition-transform">mic</span>
            </button>
          </div>
        </div>

        {/* Constraints Accordion */}
        <div className="w-full">
          <details className="group border border-white/20 dark:border-white/5 bg-surface/60 backdrop-blur-2xl rounded-2xl overflow-hidden transition-all duration-300 open:pb-4 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)]">
            <summary className="flex cursor-pointer items-center justify-between p-4 select-none hover:bg-surface-highlight transition-colors">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">tune</span>
                <span className="text-main font-medium">Add Context & Constraints</span>
              </div>
              <span className="material-symbols-outlined text-muted group-open:rotate-180 transition-transform">expand_more</span>
            </summary>
            <div className="px-4 pt-2 grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Budget Input */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-muted ml-1">Budget Limit</label>
                <div className="relative flex items-center">
                  <span className="absolute left-3 text-muted material-symbols-outlined text-[18px]">attach_money</span>
                  <input 
                    type="text" 
                    className="w-full bg-app border border-border-base rounded-lg py-2.5 pl-9 pr-3 text-sm text-main placeholder:text-muted/60 focus:border-primary focus:ring-1 focus:ring-primary" 
                    placeholder="e.g. $5,000"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                  />
                </div>
              </div>
              
              {/* Timeframe Input */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-muted ml-1">Timeframe</label>
                <div className="relative flex items-center">
                  <span className="absolute left-3 text-muted material-symbols-outlined text-[18px]">calendar_today</span>
                  <input 
                    type="text" 
                    className="w-full bg-app border border-border-base rounded-lg py-2.5 pl-9 pr-3 text-sm text-main placeholder:text-muted/60 focus:border-primary focus:ring-1 focus:ring-primary" 
                    placeholder="e.g. 6 months"
                    value={timeframe}
                    onChange={(e) => setTimeframe(e.target.value)}
                  />
                </div>
              </div>
              
              {/* Location Input */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-muted ml-1">Location</label>
                <div className="relative flex items-center">
                  <span className="absolute left-3 text-muted material-symbols-outlined text-[18px]">location_on</span>
                  <input 
                    type="text" 
                    className="w-full bg-app border border-border-base rounded-lg py-2.5 pl-9 pr-3 text-sm text-main placeholder:text-muted/60 focus:border-primary focus:ring-1 focus:ring-primary" 
                    placeholder="e.g. Remote / Europe"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </div>
              </div>
            </div>
          </details>
        </div>

        {/* Action Button */}
        <button 
          onClick={handleSubmit}
          disabled={isLoading || !description.trim()}
          className="group w-full md:w-auto md:self-end mt-6 bg-gradient-to-r from-primary to-blue-600 hover:from-blue-500 hover:to-indigo-500 disabled:from-blue-500/20 disabled:to-blue-500/20 disabled:text-white/40 disabled:cursor-not-allowed text-white font-bold py-4 px-10 rounded-2xl flex items-center justify-center gap-3 transition-all duration-300 shadow-[0_0_20px_rgba(43,140,238,0.4)] disabled:shadow-none hover:shadow-[0_0_30px_rgba(43,140,238,0.6)] hover:-translate-y-1 transform active:scale-95"
        >
          {isLoading ? (
             <span className="material-symbols-outlined animate-spin">refresh</span>
          ) : (
            <span className="material-symbols-outlined animate-pulse">auto_awesome</span>
          )}
          <span className="text-lg">{isLoading ? 'Generating...' : 'Generate Third Options'}</span>
        </button>
      </div>
      
      {/* Footer decoration */}
      <div className="hidden md:block absolute bottom-0 right-0 p-6 pointer-events-none opacity-20">
        <div className="size-64 bg-primary blur-[120px] rounded-full"></div>
      </div>
    </div>
  );
};

export default InputScreen;