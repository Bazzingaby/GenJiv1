import React, { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import Globe from 'react-globe.gl';
import type { GlobeMethods } from 'react-globe.gl';
import { useApp } from '../../context/AppContext';
import { ActionType, SelectedRegion } from '../../types';
import { 
  GLOBE_IMAGE_URL, 
  BUMP_URL, 
  INITIAL_CAMERA_POSITION, 
  BIODIVERSITY_HOTSPOTS 
} from '../../constants';
import { generateBiodiversityHeatmap, getHotspotMetrics } from '../../utils/biodiversity';

interface Ripple {
  lat: number;
  lng: number;
  maxRadius: number;
  propagationSpeed: number;
  repeatPeriod: number;
}

const Globe3D: React.FC = () => {
  const globeEl = useRef<GlobeMethods | undefined>(undefined);
  const { dispatch } = useApp();
  const [dimensions, setDimensions] = useState({ width: window.innerWidth, height: window.innerHeight });
  const [countries, setCountries] = useState({ features: [] });
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const [hoveredPolygon, setHoveredPolygon] = useState<object | null>(null);

  // Memoize heatmap data to prevent regeneration on every render
  const heatmapData = useMemo(() => generateBiodiversityHeatmap(150), []);

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      setDimensions({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Load GeoJSON for countries
  useEffect(() => {
    fetch('https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_admin_0_countries.geojson')
      .then(r => r.json())
      .then(setCountries)
      .catch(err => console.error("Failed to load country data", err));
  }, []);

  // Initialize Globe settings
  useEffect(() => {
    if (globeEl.current) {
      globeEl.current.pointOfView(INITIAL_CAMERA_POSITION, 0);
      const controls = globeEl.current.controls();
      controls.autoRotate = true;
      controls.autoRotateSpeed = 0.3;
      controls.enableZoom = true;
      controls.minDistance = 101;
      controls.maxDistance = 400;
      controls.dampingFactor = 0.1;
      controls.enableDamping = true;
    }
  }, []);

  const handleGlobeReady = useCallback(() => {
    setTimeout(() => {
      dispatch({ type: ActionType.SET_GLOBE_LOADED, payload: true });
    }, 1000);
  }, [dispatch]);

  const handlePolygonClick = useCallback((polygon: any, event: any) => {
    if (!globeEl.current) return;

    const countryName = polygon.properties.NAME || polygon.properties.name || "Unknown Region";
    
    // Use mouse event to get exact coordinates
    const { clientX, clientY } = event;
    const coords2 = globeEl.current.toGlobeCoords(clientX, clientY);
    
    if (coords2) {
      const { lat, lng } = coords2;

      // Create Ripple
      setRipples(prev => [
        ...prev,
        { lat, lng, maxRadius: 5, propagationSpeed: 2, repeatPeriod: 800 }
      ]);
      
      // Remove ripple after animation
      setTimeout(() => {
        setRipples(prev => prev.slice(1));
      }, 1500);

      // Camera Fly-to
      globeEl.current.pointOfView({ lat, lng, altitude: 1.8 }, 1500);

      // Determine metrics based on nearest hotspot
      let nearestHotspot = BIODIVERSITY_HOTSPOTS[0];
      let minDist = 99999;

      BIODIVERSITY_HOTSPOTS.forEach(h => {
        const d = Math.sqrt(Math.pow(h.lat - lat, 2) + Math.pow(h.lng - lng, 2));
        if (d < minDist) {
          minDist = d;
          nearestHotspot = h;
        }
      });
      
      // Calculate effective density based on distance
      const falloff = Math.exp(-(minDist * minDist) / (2 * nearestHotspot.radius * nearestHotspot.radius));
      const effectiveDensity = nearestHotspot.density * falloff;
      
      const metrics = getHotspotMetrics(nearestHotspot.name, effectiveDensity);

      const selectedRegion: SelectedRegion = {
        name: countryName,
        center: { lat, lng },
        metrics: {
          ...metrics,
          biome: nearestHotspot.biome
        }
      };

      dispatch({ type: ActionType.SET_SELECTED_REGION, payload: selectedRegion });
    }
    
  }, [dispatch]);

  return (
    <div className="absolute inset-0 z-0 cursor-crosshair">
      <Globe
        ref={globeEl}
        width={dimensions.width}
        height={dimensions.height}
        globeImageUrl={GLOBE_IMAGE_URL}
        bumpImageUrl={BUMP_URL}
        backgroundImageUrl="//unpkg.com/three-globe/example/img/night-sky.png"
        backgroundColor="rgba(0,0,0,0)"
        
        // Heatmaps
        heatmapsData={[heatmapData]}
        heatmapPointLat="lat"
        heatmapPointLng="lng"
        heatmapPointWeight="weight"
        heatmapBandwidth={0.9}
        heatmapColorSaturation={2.5}
        heatmapTopAltitude={0.01}
        
        // Polygons (Countries)
        polygonsData={countries.features}
        polygonSideColor={() => 'rgba(0,0,0,0)'}
        polygonCapColor={(d: any) => d === hoveredPolygon ? 'rgba(0, 206, 209, 0.1)' : 'rgba(0,0,0,0)'}
        polygonStrokeColor={(d: any) => d === hoveredPolygon ? '#00CED1' : 'rgba(255,255,255,0.1)'}
        polygonLabel={({ properties: d }: any) => `
          <div style="background: rgba(10,10,15,0.9); color: #00CED1; padding: 4px 8px; border-radius: 4px; border: 1px solid #00CED1; font-family: sans-serif; font-size: 12px;">
            ${d.NAME || d.name}
          </div>
        `}
        onPolygonHover={setHoveredPolygon}
        onPolygonClick={handlePolygonClick}
        
        // Ripples
        ringsData={ripples}
        ringColor={() => '#00CED1'}
        ringMaxRadius="maxRadius"
        ringPropagationSpeed="propagationSpeed"
        ringRepeatPeriod="repeatPeriod"

        showAtmosphere={true}
        atmosphereColor="#00CED1"
        atmosphereAltitude={0.15}
        onGlobeReady={handleGlobeReady}
        animateIn={true}
      />
    </div>
  );
};

export default Globe3D;