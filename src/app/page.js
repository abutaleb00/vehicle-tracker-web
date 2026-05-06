"use client";
import React, { useState, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { vehicleHistory } from '@/data/mockData';
import VehicleCard from '@/components/VehicleCard';
import { 
  Play, Pause, RotateCcw, Calendar, Clock, 
  Layers, Crosshair, Navigation, Wifi, Info 
} from 'lucide-react';

const MapView = dynamic(() => import('@/components/MapView'), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full bg-slate-50 flex flex-col items-center justify-center">
      <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4"></div>
      <p className="text-slate-500 font-medium animate-pulse">Synchronizing Satellite Data...</p>
    </div>
  )
});

export default function TrackerPage() {
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [mapStyle, setMapStyle] = useState('streets'); // streets, satellite, dark
  
  const currentData = vehicleHistory[index];
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setIndex((prev) => (prev < vehicleHistory.length - 1 ? prev + 1 : (setIsPlaying(false), prev)));
      }, 600); // Smoother transition
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isPlaying]);

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-white font-sans text-slate-900">

      {/* --- LEFT SIDEBAR (Management) --- */}
      <aside className="w-80 bg-white border-r border-slate-200 flex flex-col z-[1001] shadow-2xl relative">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
           <div>
              <h1 className="text-xl font-black tracking-tight text-slate-800">FleetTrack<span className="text-blue-600">.</span></h1>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Enterprise Dashboard</p>
           </div>
           <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
              <Navigation size={20} />
           </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {/* History Search */}
          <div className="space-y-4">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">Report Configuration</h3>
            <div className="space-y-3">
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-slate-500 ml-1">Time Range Start</span>
                <input type="datetime-local" defaultValue="2026-05-06T10:00" className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
              </label>
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-slate-500 ml-1">Time Range End</span>
                <input type="datetime-local" defaultValue="2026-05-06T11:00" className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
              </label>
              <button className="w-full bg-slate-900 text-white py-3.5 rounded-xl font-bold text-sm hover:bg-black transition-all shadow-lg shadow-slate-200">
                Generate Analytics
              </button>
            </div>
          </div>

          {/* Playback Controls */}
          <div className="space-y-4">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">Playback Interface</h3>
            <div className="flex gap-2">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className={`flex-1 flex items-center justify-center gap-2 p-3 rounded-xl font-bold text-sm transition-all ${
                  isPlaying ? 'bg-amber-100 text-amber-700' : 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-100'
                }`}
              >
                {isPlaying ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
                {isPlaying ? "Pause" : "Play Trip"}
              </button>
              <button
                onClick={() => { setIsPlaying(false); setIndex(0); }}
                className="p-3 bg-slate-100 text-slate-600 rounded-xl hover:bg-slate-200 transition-all"
              >
                <RotateCcw size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic Progress Card */}
        <div className="p-6 bg-slate-50 border-t border-slate-200">
          <div className="flex justify-between items-center mb-3">
             <span className="text-[10px] font-bold text-slate-400 uppercase">Trip Completion</span>
             <span className="text-xs font-black text-blue-600">{Math.round((index / (vehicleHistory.length - 1)) * 100)}%</span>
          </div>
          <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden mb-4">
            <div
              className="bg-blue-600 h-full transition-all duration-500 ease-out"
              style={{ width: `${(index / (vehicleHistory.length - 1)) * 100}%` }}
            />
          </div>
          <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500">
             <Info size={12} />
             <span>Showing {index + 1} of {vehicleHistory.length} GPS Points</span>
          </div>
        </div>
      </aside>

      {/* --- RIGHT SIDE (Professional Map View) --- */}
      <section className="flex-1 relative">
        
        {/* Top-Right: Stats & Info Overlay */}
        <div className="absolute top-6 right-6 z-[1000] flex flex-col gap-4 items-end">
          <VehicleCard data={currentData} />
          
          {/* Quick Stats Widget */}
          <div className="bg-white/80 backdrop-blur-md p-3 rounded-2xl shadow-xl border border-white flex gap-6 items-center">
             <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-[10px] font-black text-slate-600 uppercase">Signal: High</span>
                <Wifi size={14} className="text-slate-400" />
             </div>
             <div className="w-[1px] h-4 bg-slate-200" />
             <div className="text-[10px] font-bold text-slate-500">
                ODOMETER: <span className="text-slate-900 font-black">12,450.8 KM</span>
             </div>
          </div>
        </div>

        {/* Bottom-Right: Map Tools */}
        <div className="absolute bottom-10 right-6 z-[1000] flex flex-col gap-2">
           <button 
             onClick={() => setIndex(index)} // Re-focus logic
             className="p-3 bg-white text-slate-700 rounded-full shadow-2xl hover:text-blue-600 transition-all border border-slate-100"
             title="Focus Vehicle"
           >
              <Crosshair size={22} />
           </button>
           <button 
             className="p-3 bg-white text-slate-700 rounded-full shadow-2xl hover:text-blue-600 transition-all border border-slate-100"
             title="Map Layers"
           >
              <Layers size={22} />
           </button>
        </div>

        {/* Bottom-Left: Telemetry HUD */}
        <div className="absolute bottom-10 left-6 z-[1000] pointer-events-none">
           <div className="bg-slate-900/90 backdrop-blur text-white px-4 py-2 rounded-lg font-mono text-[10px] flex gap-4 border border-slate-700/50">
              <span className="opacity-50 uppercase font-bold">POS:</span>
              <span>LAT: {currentData.lat.toFixed(4)}</span>
              <span>LNG: {currentData.lng.toFixed(4)}</span>
              <span className="text-blue-400">ALT: 124m</span>
           </div>
        </div>

        <MapView history={vehicleHistory} activeIndex={index} mapStyle={mapStyle} />
      </section>

    </div>
  );
}