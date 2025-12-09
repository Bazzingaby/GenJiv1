import { NavItem } from './types';

// Using high-quality open source textures for the globe
export const GLOBE_IMAGE_URL = '//unpkg.com/three-globe/example/img/earth-blue-marble.jpg';
export const BUMP_URL = '//unpkg.com/three-globe/example/img/earth-topology.png';
export const CLOUDS_URL = '//unpkg.com/three-globe/example/img/earth-clouds.png';
// Low-res world boundaries for region selection
export const GEOJSON_URL = '//unpkg.com/world-atlas/countries-110m.json';

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'explore', label: 'Explore', icon: 'compass' },
  { id: 'team', label: 'Team', icon: 'users' },
  { id: 'events', label: 'Events', icon: 'calendar' },
  { id: 'profile', label: 'Profile', icon: 'user' },
];

export const COLORS = {
  background: '#0A0A0F',
  ocean: '#1A3A5C',
  land: '#2D4A3E',
  cyan: '#00CED1',
  heatmap: {
    low: '#3B82F6',    // Blue
    medLow: '#06B6D4', // Cyan
    med: '#EAB308',    // Yellow
    medHigh: '#F97316',// Orange
    high: '#EF4444'    // Red
  }
};

export const INITIAL_CAMERA_POSITION = {
  lat: 20,
  lng: 0,
  altitude: 2.5 // Normalized distance (1 is surface)
};

// Biodiversity Hotspots Data
export interface HotspotDef {
  name: string;
  lat: number;
  lng: number;
  density: number; // 0 to 1
  radius: number; // spread in degrees
  biome: string;
}

export const BIODIVERSITY_HOTSPOTS: HotspotDef[] = [
  { name: 'Amazon Basin', lat: -3.46, lng: -62.21, density: 0.95, radius: 15, biome: 'Tropical Rainforest' },
  { name: 'Congo Basin', lat: -0.78, lng: 20.25, density: 0.85, radius: 12, biome: 'Tropical Rainforest' },
  { name: 'Southeast Asia', lat: 2.15, lng: 113.88, density: 0.95, radius: 18, biome: 'Archipelago' },
  { name: 'Madagascar', lat: -18.76, lng: 46.86, density: 0.80, radius: 6, biome: 'Island Jungle' },
  { name: 'Coral Triangle', lat: -5.0, lng: 130.0, density: 0.92, radius: 20, biome: 'Marine Reef' },
  { name: 'Australian Outback', lat: -25.27, lng: 133.77, density: 0.30, radius: 15, biome: 'Desert / Scrub' },
  { name: 'Sahara', lat: 23.41, lng: 25.63, density: 0.15, radius: 25, biome: 'Desert' },
  { name: 'Himalayas', lat: 27.98, lng: 86.92, density: 0.60, radius: 8, biome: 'Montane' },
  { name: 'Eastern NA', lat: 38.0, lng: -80.0, density: 0.55, radius: 12, biome: 'Temperate Forest' },
  { name: 'Western Europe', lat: 48.0, lng: 12.0, density: 0.45, radius: 10, biome: 'Temperate Broadleaf' }
];
