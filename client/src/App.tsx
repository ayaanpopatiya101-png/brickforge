import { useState } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from './lib/queryClient';
import { Toaster } from '@/components/ui/toaster';
import HomePage from './pages/HomePage';
import GuidePage from './pages/GuidePage';
import FreeBuildPage from './pages/FreeBuildPage';
import AIBuildPage from './pages/AIBuildPage';
import type { FamousBuild } from './lib/guideData';

export type AppView = 'home' | 'guide' | 'freebuild' | 'ai';

export default function App() {
  const [view, setView] = useState<AppView>('home');
  const [activeBuild, setActiveBuild] = useState<FamousBuild | null>(null);
  const [darkMode, setDarkMode] = useState(false);

  const goToGuide = (build: FamousBuild) => {
    setActiveBuild(build);
    setView('guide');
  };

  const goHome = () => setView('home');
  const goFreeBuild = () => setView('freebuild');
  const goAIBuild = () => setView('ai');

  return (
    <QueryClientProvider client={queryClient}>
      <div className={darkMode ? 'dark' : ''} style={{ minHeight: '100vh' }}>
        {view === 'home' && (
          <HomePage
            onSelectBuild={goToGuide}
            onFreeBuild={goFreeBuild}
            onAIBuild={goAIBuild}
            darkMode={darkMode}
            toggleDark={() => setDarkMode(d => !d)}
          />
        )}
        {view === 'guide' && activeBuild && (
          <GuidePage
            build={activeBuild}
            onBack={goHome}
            onFreeBuild={goFreeBuild}
            darkMode={darkMode}
            toggleDark={() => setDarkMode(d => !d)}
          />
        )}
        {view === 'freebuild' && (
          <FreeBuildPage
            onBack={goHome}
            darkMode={darkMode}
            toggleDark={() => setDarkMode(d => !d)}
          />
        )}
        {view === 'ai' && (
          <AIBuildPage
            onBack={goHome}
            darkMode={darkMode}
            toggleDark={() => setDarkMode(d => !d)}
          />
        )}
      </div>
      <Toaster />
    </QueryClientProvider>
  );
}
