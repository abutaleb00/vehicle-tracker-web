"use client";
import React, { useState, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { vehicleHistory } from '@/data/mockData';
import VehicleCard from '@/components/VehicleCard';
import {
  Play, Pause, RotateCcw, Calendar, Clock,
  Layers, Crosshair, Navigation, Wifi, Info, X, BarChart3, Zap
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
  const [showDetails, setShowDetails] = useState(true);
  const [playbackSpeed, setPlaybackSpeed] = useState(600);

  const currentData = vehicleHistory[index];
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setIndex((prev) => (prev < vehicleHistory.length - 1 ? prev + 1 : (setIsPlaying(false), prev)));
      }, playbackSpeed);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isPlaying, playbackSpeed]);

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-white font-sans text-slate-900">

      {/* --- LEFT SIDEBAR: REPORT CONFIG --- */}
      <aside className="w-80 bg-white border-r border-slate-200 flex flex-col z-[1001] shadow-2xl relative">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-black tracking-tight text-slate-800 italic">FleetTrack<span className="text-blue-600">.</span></h1>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Enterprise v3.0</p>
          </div>
          <div className="p-2 bg-blue-50 text-blue-600 rounded-lg shadow-sm">
            <Navigation size={20} />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          <div className="space-y-4">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">Report Configuration</h3>
            <div className="space-y-3">
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-slate-500 ml-1">Start Date & Time</span>
                <input type="datetime-local" defaultValue="2026-05-06T10:00" className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
              </label>
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-slate-500 ml-1">End Date & Time</span>
                <input type="datetime-local" defaultValue="2026-05-06T11:00" className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
              </label>
              <button className="w-full bg-slate-900 text-white py-3.5 rounded-xl font-bold text-sm hover:bg-black transition-all shadow-lg">
                Generate Analytics
              </button>
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-slate-100">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <Zap size={14} className="text-amber-500" /> Playback Interface
            </h3>
            <div className="flex gap-2">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className={`flex-1 flex items-center justify-center gap-2 p-3 rounded-xl font-bold text-sm transition-all ${isPlaying ? 'bg-amber-100 text-amber-700' : 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-100'
                  }`}
              >
                {isPlaying ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
                {isPlaying ? "PAUSE" : "PLAY TRIP"}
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

        {/* Progress Display */}
        <div className="p-6 bg-slate-50 border-t border-slate-200">
          <div className="flex justify-between items-center mb-3">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Route Completion</span>
            <span className="text-xs font-black text-blue-600">{Math.round((index / (vehicleHistory.length - 1)) * 100)}%</span>
          </div>
          <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
            <div
              className="bg-blue-600 h-full transition-all duration-500"
              style={{ width: `${(index / (vehicleHistory.length - 1)) * 100}%` }}
            />
          </div>
        </div>
      </aside>

      {/* --- RIGHT SECTION: MAP & HUD --- */}
      <section className="flex-1 relative bg-slate-50">

        {/* Toggleable Right Info Panel */}
        {!showDetails && (
          <button
            onClick={() => setShowDetails(true)}
            className="absolute top-6 right-6 z-[1001] bg-white p-3 rounded-2xl shadow-2xl border border-slate-100 text-blue-600 font-black text-[10px] flex items-center gap-2"
          >
            <BarChart3 size={18} /> OPEN ANALYTICS
          </button>
        )}

        <div className={`absolute top-6 right-76 z-[1001] transition-all duration-500 ease-in-out ${showDetails ? 'translate-x-0 opacity-100' : 'translate-x-[120%] opacity-0'}`}>
          <div className="relative">
            <button
              onClick={() => setShowDetails(false)}
              className="absolute -left-2 top-6 -translate-y-1/2 bg-white border border-slate-200 rounded-full p-1.5 shadow-lg text-slate-400 hover:text-red-500 z-10 transition-colors"
            >
              <X size={14} />
            </button>

            <div className="flex flex-col gap-4">
              <VehicleCard data={currentData} />
              {/* <div className="bg-white/90 backdrop-blur-md p-4 rounded-3xl shadow-2xl border border-white/50 space-y-4">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <Wifi size={16} className="text-blue-500" />
                    <span className="text-[10px] font-black text-slate-500 uppercase">System Integrity</span>
                  </div>
                  <span className="text-[10px] font-bold text-green-500 bg-green-50 px-2 py-0.5 rounded-full">EXCELLENT</span>
                </div>
                <div className="grid grid-cols-2 gap-4 border-t border-slate-100 pt-4">
                  <div>
                    <p className="text-[9px] font-bold text-slate-400 uppercase">Total Distance</p>
                    <p className="text-sm font-black text-slate-800">1,240.5 <span className="text-[10px]">KM</span></p>
                  </div>
                  <div>
                    <p className="text-[9px] font-bold text-slate-400 uppercase">Engine Load</p>
                    <p className="text-sm font-black text-slate-800">14 <span className="text-[10px]">%</span></p>
                  </div>
                </div>
              </div> */}
            </div>
          </div>
        </div>

        {/* Bottom HUD: Telemetry Data */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[1000] pointer-events-none">
          <div className="bg-slate-900/90 backdrop-blur-md text-white px-8 py-3 rounded-2xl font-mono text-[10px] flex gap-8 border border-white/10 shadow-2xl items-center tracking-widest">
            <div className="flex items-center gap-3 border-r border-white/10 pr-8">
              <div className="w-2.5 h-2.5 bg-blue-500 rounded-full shadow-[0_0_10px_#3b82f6] animate-pulse"></div>
              <span className="font-black uppercase">Live Link</span>
            </div>
            <span>LAT: <span className="text-blue-400">{currentData.lat.toFixed(6)}</span></span>
            <span>LNG: <span className="text-blue-400">{currentData.lng.toFixed(6)}</span></span>
            <span className="hidden md:inline border-l border-white/10 pl-8 opacity-50 uppercase font-black">HDOP: 0.9 | SATS: 12</span>
          </div>
        </div>

        <MapView history={vehicleHistory} activeIndex={index} />
      </section>
    </div>
  );
}