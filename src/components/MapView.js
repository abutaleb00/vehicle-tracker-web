"use client";
import { MapContainer, TileLayer, Marker, Polyline, Tooltip, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useEffect } from "react";

/**
 * Automatically adjusts the map view to keep all traveled points in frame.
 */
function MapController({ traveledPath }) {
    const map = useMap();
    useEffect(() => {
        if (traveledPath.length > 0) {
            const bounds = L.latLngBounds(traveledPath);
            map.fitBounds(bounds, { padding: [80, 80], maxZoom: 17, animate: true });
        }
    }, [traveledPath, map]);
    return null;
}

export default function MapView({ history, activeIndex }) {
    if (!history || history.length === 0) return null;

    const current = history[activeIndex];
    const traveledHistory = history.slice(0, activeIndex + 1);
    const traveledPath = traveledHistory.map(p => [p.lat, p.lng]);

    // --- ICON DEFINITIONS ---

    // 1. FIXED CAR ICON: Points forward based on heading
    // If your icon points UP by default, heading 0 = North.
    // 1. FIXED TOP-VIEW CAR ICON
    const activeVehicleIcon = typeof window !== 'undefined' ? L.divIcon({
        className: 'vehicle-marker-premium',
        html: `
        <div style="transform: rotate(${current.heading + 90}deg); transition: transform 0.4s ease-out;">
            <div class="relative">
                <img src="/car.png" 
                     style="width:50px; height:auto; filter: drop-shadow(0 4px 6px rgba(0,0,0,0.4));" 
                     alt="Vehicle" />
                <div class="absolute inset-0 bg-blue-500 opacity-20 animate-ping rounded-full scale-125"></div>
            </div>
        </div>`,
        iconSize: [50, 30],
        iconAnchor: [25, 15],
    }) : null;

    // 2. GREEN LOCATION PIN: For every history point
    const historyPinIcon = typeof window !== 'undefined' ? L.divIcon({
        className: 'green-pin',
        html: `
            <div style="color: #22c55e; filter: drop-shadow(0 2px 2px rgba(0,0,0,0.2));">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="#fff" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0z"/>
                    <circle cx="12" cy="10" r="3" fill="#fff"/>
                </svg>
            </div>`,
        iconSize: [20, 20],
        iconAnchor: [10, 20],
    }) : null;

    return (
        <div className="w-full h-full relative">
            <MapContainer
                center={[history[0].lat, history[0].lng]}
                zoom={15}
                className="w-full h-full z-0"
                zoomControl={false}
            >
                <TileLayer url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png" />

                <Polyline
                    positions={traveledPath}
                    pathOptions={{ color: '#3b82f6', weight: 3, opacity: 0.5, dashArray: '5, 10' }}
                />

                {/* Render Green Pins for history */}
                {traveledHistory.map((point, i) => (
                    <Marker
                        key={i}
                        position={[point.lat, point.lng]}
                        icon={historyPinIcon}
                        opacity={i === activeIndex ? 0 : 0.9}
                    >
                        <Tooltip direction="top" offset={[0, -15]} className="premium-tooltip">
                            <div className="p-3 min-w-[140px] bg-white rounded-xl shadow-2xl border border-slate-100">
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-[10px] font-black text-slate-400">LOG #${i + 1}</span>
                                    <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold uppercase ${point.status === 'moving' ? 'bg-green-100 text-green-600' : 'bg-amber-100 text-amber-600'}`}>
                                        {point.status}
                                    </span>
                                </div>
                                <div className="space-y-1">
                                    <div className="flex justify-between text-[11px]">
                                        <span className="text-slate-400 font-medium">Speed:</span>
                                        <span className="font-bold text-slate-800">{point.speed}</span>
                                    </div>
                                    <div className="flex justify-between text-[11px]">
                                        <span className="text-slate-400 font-medium">Time:</span>
                                        <span className="font-mono text-slate-600">{point.time}</span>
                                    </div>
                                </div>
                            </div>
                        </Tooltip>
                    </Marker>
                ))}

                {/* Moving Vehicle Marker */}
                <Marker position={[current.lat, current.lng]} icon={activeVehicleIcon} zIndexOffset={1000}>
                    <Tooltip permanent direction="top" offset={[0, -25]} className="active-vehicle-tooltip">
                        <div className="bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-2xl border-b-4 border-blue-500">
                            <div className="flex items-center gap-4">
                                <div className="flex flex-col">
                                    <span className="text-[9px] text-blue-400 font-black uppercase tracking-widest">Live Info</span>
                                    <span className="text-xl font-black italic">{current.speed}</span>
                                </div>
                                <div className="h-10 w-[1px] bg-slate-700" />
                                <div className="flex flex-col justify-center">
                                    <span className="text-[11px] font-bold text-green-400 uppercase">{current.status}</span>
                                    <span className="text-[10px] text-slate-400 font-mono">{current.time}</span>
                                </div>
                            </div>
                        </div>
                    </Tooltip>
                </Marker>

                <MapController traveledPath={traveledPath} />
            </MapContainer>

            <style jsx global>{`
                /* Premium Tooltip Styling */
                .leaflet-tooltip.premium-tooltip, 
                .leaflet-tooltip.active-vehicle-tooltip {
                    background: transparent;
                    border: none;
                    box-shadow: none;
                    padding: 0;
                }
                .leaflet-tooltip-top:before {
                    display: none;
                }
                .vehicle-container {
                    background: transparent !important;
                    border: none !important;
                }
                .green-pin {
                    background: transparent !important;
                    border: none !important;
                }
            `}</style>
        </div>
    );
}