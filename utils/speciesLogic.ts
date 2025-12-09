import { ConservationStatus, TrophicLevel } from '../types';

export const getConservationColor = (status: ConservationStatus): string => {
  switch (status) {
    case 'LC': return '#10B981'; // Green
    case 'NT': return '#84CC16'; // Light Green
    case 'VU': return '#EAB308'; // Yellow
    case 'EN': return '#F97316'; // Orange
    case 'CR': return '#EF4444'; // Red
    case 'EW': 
    case 'EX': return '#A855F7'; // Purple (Spirit)
    case 'DD': return '#9CA3AF'; // Gray
    default: return '#9CA3AF'; // Gray
  }
};

export const getConservationLabel = (status: ConservationStatus): string => {
  const labels: Record<ConservationStatus, string> = {
    DD: 'Data Deficient',
    LC: 'Least Concern',
    NT: 'Near Threatened',
    VU: 'Vulnerable',
    EN: 'Endangered',
    CR: 'Critically Endangered',
    EW: 'Extinct in Wild',
    EX: 'Extinct'
  };
  return labels[status];
};

export const calculateRarity = (
  status: ConservationStatus, 
  population: number | null, 
  isEndemic: boolean
): 1 | 2 | 3 | 4 | 5 => {
  let tier = 1;
  
  // Base tier on conservation status
  if (['LC', 'DD'].includes(status)) tier = 1;
  else if (['NT', 'VU'].includes(status)) tier = 2;
  else if (['EN'].includes(status)) tier = 3;
  else if (['CR'].includes(status)) tier = 4;
  else if (['EW', 'EX'].includes(status)) tier = 5;
  
  // Population modifiers
  if (population !== null && population < 5000 && tier < 4) {
    tier += 1;
  }
  
  // Endemism bonus
  if (isEndemic && tier < 5) {
    tier += 1;
  }
  
  return tier as 1 | 2 | 3 | 4 | 5;
};

export const getRarityLabel = (tier: number): string => {
  switch (tier) {
    case 1: return 'Common';
    case 2: return 'Uncommon';
    case 3: return 'Rare';
    case 4: return 'Epic';
    case 5: return 'Legendary';
    default: return 'Common';
  }
};