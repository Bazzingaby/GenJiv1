export type TabId = 'home' | 'explore' | 'team' | 'events' | 'profile';

export interface NavItem {
  id: TabId;
  label: string;
  icon: string;
}

export interface Coordinate {
  lat: number;
  lng: number;
  altitude?: number;
}

export interface BiodiversityMetrics {
  shannonIndex: number; // H value
  speciesCount: number;
  dominantGroups: string[];
  biome: string;
}

export interface SelectedRegion {
  name: string;
  center: Coordinate;
  metrics: BiodiversityMetrics;
}

export interface AppState {
  activeTab: TabId;
  isGlobeLoaded: boolean;
  isMenuOpen: boolean;
  selectedRegion: SelectedRegion | null;
  // Cache for generated images
  generatedImages: Record<string, string>; 
}

export enum ActionType {
  SET_TAB = 'SET_TAB',
  SET_GLOBE_LOADED = 'SET_GLOBE_LOADED',
  TOGGLE_MENU = 'TOGGLE_MENU',
  SET_SELECTED_REGION = 'SET_SELECTED_REGION',
  UPDATE_SPECIES_IMAGE = 'UPDATE_SPECIES_IMAGE'
}

export type AppAction =
  | { type: ActionType.SET_TAB; payload: TabId }
  | { type: ActionType.SET_GLOBE_LOADED; payload: boolean }
  | { type: ActionType.TOGGLE_MENU }
  | { type: ActionType.SET_SELECTED_REGION; payload: SelectedRegion | null }
  | { type: ActionType.UPDATE_SPECIES_IMAGE; payload: { speciesId: string; imageUrl: string } };

// --- SPECIES DATABASE TYPES ---

export type Kingdom = "Animalia";
export type TrophicLevel = 1 | 2 | 3 | 4 | 5;
export type ConservationStatus = "DD" | "LC" | "NT" | "VU" | "EN" | "CR" | "EW" | "EX";
export type PopulationTrend = "increasing" | "stable" | "decreasing" | "unknown";
export type DietType = "autotroph" | "herbivore" | "carnivore" | "omnivore" | "detritivore" | "piscivore" | "insectivore";

export interface GeoRegion {
  name: string;
  centroid: [number, number]; // [lat, lon]
}

export interface Ability {
  name: string;
  description: string;
}

export interface Species {
  id: string; // GBIF taxonKey or slug
  scientificName: string;
  commonName: string;
  kingdom: Kingdom;
  phylum: string;
  class: string;
  order: string;
  family: string;
  genus: string;
  
  // Ecology
  trophicLevel: TrophicLevel;
  dietType: DietType;
  habitatTypes: ("terrestrial" | "freshwater" | "marine" | "aerial")[];
  biomes: string[];
  
  // Conservation
  conservationStatus: ConservationStatus;
  populationTrend: PopulationTrend;
  populationEstimate: number | null;
  
  // Biogeography
  nativeRegions: GeoRegion[];
  endemicTo: string | null;
  
  // Game/App properties
  rarityTier: 1 | 2 | 3 | 4 | 5;
  strengths: string[]; // Simplified to strings for now
  weaknesses: string[];
  spiritForm: boolean;
  description: string;
  imageUrl?: string; // Optional URL override
  generatedImage?: string; // Base64 from Gemini
}