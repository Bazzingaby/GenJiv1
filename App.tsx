import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Globe3D from './components/World/Globe3D';
import Navigation from './components/UI/Navigation';
import Header from './components/UI/Header';
import Loader from './components/UI/Loader';
import RegionPopup from './components/UI/RegionPopup';
import ExploreView from './components/Species/ExploreView';
import TeamView from './components/Views/TeamView';

const AppContent: React.FC = () => {
  const { state } = useApp();

  return (
    <main className="relative w-full h-full overflow-hidden bg-genjiv-dark">
      {/* Starfield Background Layer (Static/CSS) */}
      <div className="starfield" />

      {/* 3D World Layer */}
      <div className="absolute inset-0 z-0 opacity-100 transition-opacity duration-1000">
        <Globe3D />
      </div>

      {/* UI Overlay Layer */}
      <div className="relative z-10 w-full h-full pointer-events-none">
        <Header />
        <Navigation />
        
        {/* Interactive Popups (pointer-events-auto handled inside component) */}
        <div className="pointer-events-auto">
          <RegionPopup />
        </div>
        
        {/* Loading Overlay */}
        {!state.isGlobeLoaded && <Loader />}
        
        {/* Main Content Area - Renders based on active tab */}
        {state.isGlobeLoaded && (
          <>
            {state.activeTab === 'explore' && <ExploreView />}
            {state.activeTab === 'team' && <TeamView />}
            
            {/* Generic Placeholder for other tabs */}
            {state.activeTab !== 'home' && state.activeTab !== 'explore' && state.activeTab !== 'team' && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="bg-genjiv-dark/80 backdrop-blur-md p-6 rounded-2xl border border-genjiv-cyanDim max-w-md m-4 text-center pointer-events-auto transform transition-all duration-500 animate-[fadeIn_0.5s_ease-out]">
                  <h2 className="text-xl text-genjiv-cyan font-bold mb-2 uppercase tracking-wide">
                    {state.activeTab.charAt(0).toUpperCase() + state.activeTab.slice(1)}
                  </h2>
                  <p className="text-gray-300 text-sm">
                    Module initialization sequence active...
                  </p>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;