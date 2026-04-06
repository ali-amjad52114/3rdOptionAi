import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import InputScreen from './components/InputScreen';
import ResultsScreen from './components/ResultsScreen';
import ProfileScreen from './components/ProfileScreen';
import SavedScreen from './components/SavedScreen';
import DetailModal from './components/DetailModal';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import { DilemmaContext, Option, HistoryItem, User, SavedItem } from './types';
import { generateOptions } from './services/geminiService';
import { storageService } from './services/storageService';
import { analyticsService } from './services/analyticsService';

type Screen = 'input' | 'results' | 'profile' | 'saved' | 'analytics';

const App: React.FC = () => {
  const [screen, setScreen] = useState<Screen>('input');
  
  // App Data
  const [user, setUser] = useState<User>(storageService.getUser());
  const [history, setHistory] = useState<HistoryItem[]>(storageService.getHistory());
  const [savedItems, setSavedItems] = useState<SavedItem[]>(storageService.getSaved());
  const [theme, setTheme] = useState<'light' | 'dark'>(storageService.getTheme());

  // Current Interaction State
  const [dilemmaContext, setDilemmaContext] = useState<DilemmaContext | null>(null);
  const [options, setOptions] = useState<Option[]>([]);
  const [selectedOption, setSelectedOption] = useState<Option | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  // Initialize checks
  useEffect(() => {
    // Refresh storage based data on mount
    setUser(storageService.getUser());
    setHistory(storageService.getHistory());
    setSavedItems(storageService.getSaved());
    
    // Apply theme
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(theme);
  }, [theme]); 

  // Analytics: Track Screen Changes
  useEffect(() => {
    analyticsService.startPageVisit(screen);
    return () => {
      analyticsService.endPageVisit();
    };
  }, [screen]);

  // Handle new dilemma submission
  const handleDilemmaSubmit = async (context: DilemmaContext) => {
    setDilemmaContext(context);
    setIsGenerating(true);
    
    // Log Analytics
    analyticsService.logEvent('dilemma_submitted', 'Input Screen', { description: context.description });
    analyticsService.logEvent('action', 'Clicked Generate');

    // Call Gemini API
    const generatedOptions = await generateOptions(context);
    setOptions(generatedOptions);
    setIsGenerating(false);
    setScreen('results');

    // Add to history if we have options
    if (generatedOptions.length > 0) {
      const historyItem: HistoryItem = {
        id: Date.now().toString(),
        title: context.description.slice(0, 40) + (context.description.length > 40 ? '...' : ''),
        date: new Date().toISOString(),
        context: context,
        options: generatedOptions
      };
      const updatedHistory = storageService.addToHistory(historyItem);
      setHistory(updatedHistory);
    }
  };

  const handleReset = () => {
    analyticsService.logEvent('action', 'Started New Dilemma');
    setScreen('input');
    setDilemmaContext(null);
    setOptions([]);
    setSelectedOption(null);
  };

  const handleLoadHistory = (item: HistoryItem) => {
    analyticsService.logEvent('action', 'Loaded History Item');
    setDilemmaContext(item.context);
    setOptions(item.options);
    setScreen('results');
  };

  const handleUpdateUser = (updatedUser: User) => {
    storageService.saveUser(updatedUser);
    setUser(updatedUser);
    analyticsService.logEvent('action', 'Updated Profile');
  };

  const handleToggleSave = () => {
    if (!selectedOption || !dilemmaContext) return;

    const newItem: SavedItem = {
      id: Date.now().toString(),
      savedAt: new Date().toISOString(),
      option: selectedOption,
      context: dilemmaContext
    };

    const newSaved = storageService.toggleSaved(newItem);
    setSavedItems(newSaved);
    
    // Check if added or removed
    const isNowSaved = newSaved.some(s => s.option.id === selectedOption.id);
    analyticsService.logEvent('action', isNowSaved ? 'Saved Strategy' : 'Unsaved Strategy');
  };

  const handleDeleteSaved = (item: SavedItem) => {
    const newSaved = storageService.toggleSaved(item);
    setSavedItems(newSaved);
    analyticsService.logEvent('action', 'Deleted Saved Strategy');
  };

  const handleOpenSavedItem = (option: Option, context: DilemmaContext) => {
    setDilemmaContext(context);
    setSelectedOption(option);
    analyticsService.logEvent('action', 'Opened Saved Strategy');
  };

  const handleToggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    storageService.setTheme(newTheme);
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(newTheme);
    analyticsService.logEvent('action', 'Toggled Theme', { theme: newTheme });
  };

  const isCurrentOptionSaved = selectedOption 
    ? storageService.isSaved(selectedOption.id) 
    : false;

  return (
    <div className="flex h-screen w-full overflow-hidden bg-app text-main font-display transition-colors duration-300 relative">
      {/* Premium Ambient Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-primary/20 blur-[120px] mix-blend-multiply dark:mix-blend-screen opacity-50 dark:opacity-20 animate-pulse transition-opacity duration-1000"></div>
        <div className="absolute top-[20%] -right-[10%] w-[40%] h-[60%] rounded-full bg-purple-500/20 blur-[140px] mix-blend-multiply dark:mix-blend-screen opacity-50 dark:opacity-20 animate-pulse transition-opacity duration-1000 delay-1000"></div>
        <div className="absolute -bottom-[20%] left-[20%] w-[60%] h-[50%] rounded-full bg-blue-400/20 blur-[120px] mix-blend-multiply dark:mix-blend-screen opacity-50 dark:opacity-20 animate-pulse transition-opacity duration-1000 delay-700"></div>
      </div>

      {/* Sidebar - Always visible on desktop */}
      <Sidebar 
        user={user}
        history={history}
        theme={theme}
        onNewDilemma={handleReset} 
        onLoadHistory={handleLoadHistory}
        onProfileClick={() => setScreen('profile')}
        onToggleTheme={handleToggleTheme}
        onAnalyticsClick={() => setScreen('analytics')}
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full relative z-10 overflow-hidden">
        
        {/* Mobile Header */}
        <header className="md:hidden flex items-center justify-between p-4 border-b border-border-base bg-app sticky top-0 z-20">
          <div className="flex items-center gap-2 text-main">
            <div className="size-6 text-primary">
              <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path d="M24 45.8096C19.6865 45.8096 15.4698 44.5305 11.8832 42.134C8.29667 39.7376 5.50128 36.3314 3.85056 32.3462C2.19985 28.361 1.76794 23.9758 2.60947 19.7452C3.451 15.5145 5.52816 11.6284 8.57829 8.5783C11.6284 5.52817 15.5145 3.45101 19.7452 2.60948C23.9758 1.76795 28.361 2.19986 32.3462 3.85057C36.3314 5.50129 39.7376 8.29668 42.134 11.8833C44.5305 15.4698 45.8096 19.6865 45.8096 24L24 24L24 45.8096Z" fill="currentColor"></path>
              </svg>
            </div>
            <span className="font-bold">Third Option</span>
          </div>
          <div className="flex gap-2">
             <button className="text-main p-1" onClick={() => setScreen('analytics')}>
               <span className="material-symbols-outlined">bar_chart</span>
            </button>
            <button className="text-main p-1" onClick={() => setScreen('saved')}>
               <span className="material-symbols-outlined">bookmark</span>
            </button>
            <button className="text-main p-1" onClick={() => setScreen('profile')}>
               <span className="material-symbols-outlined">person</span>
            </button>
            <button className="text-main p-1" onClick={handleToggleTheme}>
               <span className="material-symbols-outlined">{theme === 'dark' ? 'dark_mode' : 'light_mode'}</span>
            </button>
          </div>
        </header>

        {/* Desktop Top Navigation (Visible on all screens except input when empty) */}
        {(screen !== 'input' || isGenerating) && (
          <header className="hidden md:flex sticky top-0 z-10 items-center justify-between border-b border-border-base bg-surface/40 backdrop-blur-3xl px-10 py-4 flex-shrink-0 shadow-sm">
             <div className="flex items-center gap-4 cursor-pointer" onClick={() => setScreen('results')}>
               <div className="flex items-center justify-center size-10 rounded-xl bg-gradient-to-br from-primary to-blue-600 text-white shadow-lg shadow-primary/20">
                 <span className="material-symbols-outlined text-2xl">alt_route</span>
               </div>
               <h2 className="text-xl font-bold leading-tight tracking-tight text-main bg-clip-text text-transparent bg-gradient-to-r from-main to-muted">
                 {screen === 'profile' ? 'Profile Settings' : screen === 'saved' ? 'Saved Items' : screen === 'analytics' ? 'Analytics Dashboard' : 'Third Options AI'}
               </h2>
             </div>
             <div className="flex items-center gap-8">
               <div className="flex items-center gap-6">
                 <button 
                   onClick={() => setScreen('results')} 
                   className={`text-sm font-medium transition-colors ${screen === 'results' ? 'text-primary' : 'text-muted hover:text-main'}`}
                   disabled={!dilemmaContext}
                 >
                   Current Results
                 </button>
                 <button 
                    onClick={() => setScreen('saved')} 
                    className={`text-sm font-medium transition-colors ${screen === 'saved' ? 'text-primary' : 'text-muted hover:text-main'}`}
                 >
                   Saved ({savedItems.length})
                 </button>
                 <button 
                   onClick={() => setScreen('profile')} 
                   className={`text-sm font-medium transition-colors ${screen === 'profile' ? 'text-primary' : 'text-muted hover:text-main'}`}
                 >
                   Profile
                 </button>
               </div>
               {screen === 'results' && (
                 <button onClick={handleReset} className="flex items-center justify-center gap-2 overflow-hidden rounded-lg h-10 px-6 bg-primary hover:bg-primary/90 transition-all text-white text-sm font-bold shadow-lg shadow-blue-500/20">
                   <span className="material-symbols-outlined text-[18px]">autorenew</span>
                   <span>New Dilemma</span>
                 </button>
               )}
             </div>
          </header>
        )}

        {/* Content Routing */}
        {screen === 'input' && (
          <InputScreen onSubmit={handleDilemmaSubmit} isLoading={isGenerating} />
        )}
        
        {screen === 'results' && (
          <ResultsScreen 
            options={options} 
            onSelectOption={setSelectedOption} 
            onRegenerate={handleReset}
          />
        )}

        {screen === 'profile' && (
          <ProfileScreen user={user} onSave={handleUpdateUser} />
        )}

        {screen === 'saved' && (
          <SavedScreen 
            savedItems={savedItems} 
            onOpenItem={handleOpenSavedItem} 
            onDelete={handleDeleteSaved} 
          />
        )}

        {screen === 'analytics' && (
          <AnalyticsDashboard />
        )}

      </main>

      {/* Modal Overlay */}
      {selectedOption && dilemmaContext && (
        <DetailModal 
          option={selectedOption} 
          context={dilemmaContext} 
          onClose={() => setSelectedOption(null)} 
          onSave={handleToggleSave}
          isSaved={isCurrentOptionSaved}
        />
      )}
    </div>
  );
};

export default App;
