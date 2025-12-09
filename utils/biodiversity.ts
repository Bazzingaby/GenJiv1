import { BIODIVERSITY_HOTSPOTS, HotspotDef } from '../constants';

export interface HeatmapPoint {
  lat: number;
  lng: number;
  weight: number;
}

// Gaussian Random Number Generator (Box-Muller transform)
function gaussianRandom(mean: number, stdev: number): number {
  const u = 1 - Math.random();
  const v = Math.random();
  const z = Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
  return z * stdev + mean;
}

// Generate density points based on hotspots
export const generateBiodiversityHeatmap = (pointsPerHotspot: number = 100): HeatmapPoint[] => {
  const points: HeatmapPoint[] = [];

  BIODIVERSITY_HOTSPOTS.forEach((hotspot) => {
    // Generate fewer points for low density areas, more for high
    const count = Math.floor(pointsPerHotspot * hotspot.density);
    
    for (let i = 0; i < count; i++) {
      // Gaussian distribution around the center
      const lat = gaussianRandom(hotspot.lat, hotspot.radius / 3);
      const lng = gaussianRandom(hotspot.lng, hotspot.radius / 3);
      
      // Ensure lat is within -90 to 90
      if (lat > -90 && lat < 90) {
        points.push({
          lat,
          lng,
          weight: Math.random() * hotspot.density // Variance in individual point weight
        });
      }
    }
  });

  return points;
};

// Calculate Shannon Diversity Index based on density
export const calculateShannonIndex = (density: number): number => {
  // Mock calculation: H ranges typically from 1.5 to 3.5 in real ecosystems
  // density 0.1 -> 1.5, density 1.0 -> 4.5
  return 1.5 + (density * 3.0);
};

export const getHotspotMetrics = (hotspotName: string, density: number) => {
  const groups = [
    ['Arthropods', 'Fungi', 'Bacteria'],
    ['Mammals', 'Birds', 'Angiosperms'],
    ['Amphibians', 'Reptiles', 'Insects'],
    ['Fish', 'Corals', 'Crustaceans']
  ];

  return {
    shannonIndex: Number(calculateShannonIndex(density).toFixed(2)),
    speciesCount: Math.floor(density * 50000), // Simple projection
    dominantGroups: density > 0.8 ? groups[0] : groups[1]
  };
};

export const interpolateHeatmapColor = (t: number): string => {
  // Blue -> Cyan -> Yellow -> Orange -> Red
  if (t < 0.2) return `rgba(59, 130, 246, ${t * 5})`; // Blue fade in
  if (t < 0.4) return 'rgb(6, 182, 212)'; // Cyan
  if (t < 0.6) return 'rgb(234, 179, 8)'; // Yellow
  if (t < 0.8) return 'rgb(249, 115, 22)'; // Orange
  return 'rgb(239, 68, 68)'; // Red
};
