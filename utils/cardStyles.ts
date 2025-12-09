import { Species } from '../types';

export interface ElementTheme {
  type: string;
  color: string;
  bgGradient: string;
  icon: string;
  borderColor: string;
  textColor: string;
}

// Map Biomes/Habitats to "Elemental Types"
export const getElementTheme = (species: Species): ElementTheme => {
  const { biomes, habitatTypes, spiritForm } = species;
  
  if (spiritForm) {
    return {
      type: 'SPIRIT',
      color: '#A855F7',
      bgGradient: 'from-purple-900 via-indigo-900 to-purple-900',
      icon: '👻',
      borderColor: 'border-purple-500',
      textColor: 'text-purple-200'
    };
  }

  const primaryBiome = biomes[0]?.toLowerCase() || '';
  const habitats = habitatTypes.map(h => h.toLowerCase());

  if (habitats.includes('marine') || primaryBiome.includes('ocean') || primaryBiome.includes('reef')) {
    return {
      type: 'WATER',
      color: '#3B82F6',
      bgGradient: 'from-blue-900 via-cyan-900 to-blue-900',
      icon: '💧',
      borderColor: 'border-blue-400',
      textColor: 'text-blue-100'
    };
  }

  if (primaryBiome.includes('rainforest') || primaryBiome.includes('jungle')) {
    return {
      type: 'GRASS',
      color: '#22C55E',
      bgGradient: 'from-green-900 via-emerald-900 to-green-900',
      icon: '🌿',
      borderColor: 'border-green-500',
      textColor: 'text-green-100'
    };
  }

  if (primaryBiome.includes('desert') || primaryBiome.includes('savanna')) {
    return {
      type: 'GROUND',
      color: '#EAB308',
      bgGradient: 'from-yellow-900 via-orange-900 to-amber-900',
      icon: '🏜️',
      borderColor: 'border-yellow-600',
      textColor: 'text-yellow-100'
    };
  }

  if (primaryBiome.includes('tundra') || primaryBiome.includes('ice')) {
    return {
      type: 'ICE',
      color: '#67E8F9',
      bgGradient: 'from-cyan-900 via-sky-900 to-blue-900',
      icon: '❄️',
      borderColor: 'border-cyan-300',
      textColor: 'text-cyan-100'
    };
  }

  if (habitats.includes('aerial')) {
    return {
      type: 'FLYING',
      color: '#A78BFA',
      bgGradient: 'from-violet-900 via-slate-800 to-indigo-900',
      icon: '🦅',
      borderColor: 'border-violet-400',
      textColor: 'text-violet-100'
    };
  }

  // Default
  return {
    type: 'NORMAL',
    color: '#9CA3AF',
    bgGradient: 'from-gray-800 via-slate-800 to-gray-900',
    icon: '⚪',
    borderColor: 'border-gray-500',
    textColor: 'text-gray-200'
  };
};

export const getRarityStars = (tier: number) => {
  return "⭐".repeat(tier);
};
