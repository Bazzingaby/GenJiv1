import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { AppState, AppAction, ActionType } from '../types';

const initialState: AppState = {
  activeTab: 'home',
  isGlobeLoaded: false,
  isMenuOpen: false,
  selectedRegion: null,
  generatedImages: {},
};

const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case ActionType.SET_TAB:
      return { ...state, activeTab: action.payload };
    case ActionType.SET_GLOBE_LOADED:
      return { ...state, isGlobeLoaded: action.payload };
    case ActionType.TOGGLE_MENU:
      return { ...state, isMenuOpen: !state.isMenuOpen };
    case ActionType.SET_SELECTED_REGION:
      return { ...state, selectedRegion: action.payload };
    case ActionType.UPDATE_SPECIES_IMAGE:
      return {
        ...state,
        generatedImages: {
          ...state.generatedImages,
          [action.payload.speciesId]: action.payload.imageUrl
        }
      };
    default:
      return state;
  }
};

interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
