import React from 'react';

const Loader: React.FC = () => {
  return (
    <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-genjiv-dark bg-opacity-90 transition-opacity duration-500">
      <div className="relative w-24 h-24">
        {/* Outer Ring */}
        <div className="absolute inset-0 border-4 border-genjiv-cyanDim rounded-full"></div>
        {/* Spinning Inner Ring */}
        <div className="absolute inset-0 border-4 border-t-genjiv-cyan border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin"></div>
        {/* Center Pulse */}
        <div className="absolute inset-8 bg-genjiv-cyan rounded-full opacity-20 animate-pulse-slow"></div>
      </div>
      <div className="mt-6 text-genjiv-cyan font-light tracking-widest text-sm uppercase animate-pulse">
        Initializing Biosphere...
      </div>
    </div>
  );
};

export default Loader;
