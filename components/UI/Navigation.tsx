import React from 'react';
import { Home, Compass, Users, Calendar, User } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ActionType, TabId } from '../../types';
import { NAV_ITEMS } from '../../constants';

const iconMap: Record<string, React.ElementType> = {
  home: Home,
  compass: Compass,
  users: Users,
  calendar: Calendar,
  user: User,
};

const Navigation: React.FC = () => {
  const { state, dispatch } = useApp();

  const handleTabChange = (tabId: TabId) => {
    dispatch({ type: ActionType.SET_TAB, payload: tabId });
  };

  return (
    <nav className="fixed bottom-0 left-0 w-full z-40 pb-6 pt-4 px-4 bg-gradient-to-t from-genjiv-dark via-genjiv-dark/90 to-transparent pointer-events-none">
      <div className="max-w-md mx-auto pointer-events-auto">
        <div className="flex justify-between items-center bg-genjiv-dark/60 backdrop-blur-lg rounded-2xl border border-genjiv-cyanDim px-2 py-2 shadow-lg shadow-genjiv-cyan/5">
          {NAV_ITEMS.map((item) => {
            const Icon = iconMap[item.icon];
            const isActive = state.activeTab === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => handleTabChange(item.id)}
                className={`
                  relative flex flex-col items-center justify-center p-3 rounded-xl transition-all duration-300 w-16
                  ${isActive ? 'text-genjiv-cyan' : 'text-gray-400 hover:text-white'}
                `}
              >
                {/* Active Indicator Glow */}
                {isActive && (
                  <div className="absolute inset-0 bg-genjiv-cyan/10 rounded-xl blur-sm" />
                )}
                
                <Icon 
                  size={24} 
                  strokeWidth={isActive ? 2.5 : 1.5}
                  className={`relative z-10 transition-transform duration-300 ${isActive ? 'scale-110' : ''}`} 
                />
                
                <span className={`
                  text-[10px] mt-1 font-medium tracking-wide transition-opacity duration-300 relative z-10
                  ${isActive ? 'opacity-100' : 'opacity-0 hidden sm:block'}
                `}>
                  {item.label}
                </span>
                
                {/* Dot indicator for active state */}
                {isActive && (
                  <span className="absolute -bottom-1 w-1 h-1 bg-genjiv-cyan rounded-full shadow-[0_0_8px_#00CED1]"></span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
