"use client";

import { useState, useRef, useEffect } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
  ZoomableGroup,
} from "react-simple-maps";
import { countries } from "@/lib/countries";

const GEO_URL = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

const countryColorMap = Object.fromEntries(
  countries.map((c) => [c.name, { color: c.color, hoverColor: c.hoverColor }])
);

const highlightedNames = new Set(countries.map((c) => c.name));

interface TravelMapProps {
  onCountryClick: (name: string) => void;
}

function getInitialZoom() {
  if (typeof window === "undefined") return 2.2;
  return window.innerWidth < 768 ? 3.5 : 2.2;
}

export default function TravelMap({ onCountryClick }: TravelMapProps) {
  const [hoveredCountry, setHoveredCountry] = useState<string | null>(null);
  const [initialZoom, setInitialZoom] = useState(2.2);
  const [zoom, setZoom] = useState(2.2);
  const [mounted, setMounted] = useState(false);
  const isDragging = useRef(false);

  useEffect(() => {
    const z = getInitialZoom();
    setInitialZoom(z);
    setZoom(z);
    setMounted(true);
  }, []);

  if (!mounted) return <div className="pt-16 md:pt-0 md:pl-64 h-screen bg-wedding-cream" />;

  return (
    <div className="pt-16 md:pt-0 md:pl-64 h-screen bg-wedding-cream overflow-hidden">
      <ComposableMap
        projection="geoMercator"
        projectionConfig={{
          center: [0, 0],
          scale: 150,
        }}
        width={800}
        height={600}
        className="w-full h-full"
      >
        <ZoomableGroup
          center={[128, 5]}
          zoom={initialZoom}
          minZoom={1}
          maxZoom={12}
          translateExtent={[[-200, -100], [1000, 700]]}
          onMoveStart={() => { isDragging.current = false; }}
          onMove={() => { isDragging.current = true; }}
          onMoveEnd={(position: { coordinates: [number, number]; zoom: number }) => {
            setZoom(position.zoom);
          }}
        >
          <Geographies geography={GEO_URL}>
            {({ geographies }) =>
              geographies.map((geo) => {
                const name = geo.properties.name;
                const isHighlighted = highlightedNames.has(name);
                const colors = countryColorMap[name];
                const isHovered = hoveredCountry === name;

                return (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    fill={
                      isHighlighted
                        ? isHovered
                          ? colors.hoverColor
                          : colors.color
                        : "#E8E0D8"
                    }
                    stroke="#FFF8F0"
                    strokeWidth={0.5}
                    className={isHighlighted ? "country-highlight" : ""}
                    style={{
                      default: { outline: "none" },
                      hover: {
                        outline: "none",
                        cursor: isHighlighted ? "pointer" : "grab",
                      },
                      pressed: { outline: "none", cursor: "grabbing" },
                    }}
                    onClick={() => {
                      if (isDragging.current) return;
                      if (isHighlighted) onCountryClick(name);
                    }}
                    onMouseEnter={() => {
                      if (isHighlighted) setHoveredCountry(name);
                    }}
                    onMouseLeave={() => {
                      setHoveredCountry(null);
                    }}
                  />
                );
              })
            }
          </Geographies>

          {countries.map((country) => {
            const lat = country.labelCoordinates[1];
            const mercatorScale = 1 / Math.cos((lat * Math.PI) / 180);
            const baseFontSize = Math.max(6, 10 / zoom);

            return (
              <Marker key={country.name} coordinates={country.labelCoordinates}>
                <text
                  textAnchor="middle"
                  className="pointer-events-none select-none"
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: baseFontSize / mercatorScale,
                    fill: "#5C4A3A",
                    fontWeight: 600,
                  }}
                >
                  {country.flag} {country.name}
                </text>
              </Marker>
            );
          })}
        </ZoomableGroup>
      </ComposableMap>
    </div>
  );
}
