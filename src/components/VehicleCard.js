"use client";
import React from 'react';
import { Navigation, Clock, Gauge, MapPin, Signal } from 'lucide-react';

export default function VehicleCard({ data }) {
    if (!data) return null;

    return (
        <div className="absolute top-6 left-6 z-[1000] w-72 bg-white/95 backdrop-blur-sm shadow-2xl rounded-2xl border border-slate-200 overflow-hidden">
            {/* Header with Status Indicator */}
            <div className="bg-slate-50 px-5 py-4 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-600 rounded-lg text-white">
                        <Navigation size={18} />
                    </div>
                    <div>
                        <h2 className="font-bold text-slate-800 text-sm leading-tight">Vehicle TRK-99</h2>
                        <div className="flex items-center gap-1.5 mt-0.5">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                            </span>
                            <span className="text-[10px] font-bold text-green-600 uppercase tracking-wider">Live Tracking</span>
                        </div>
                    </div>
                </div>
                <Signal size={16} className="text-slate-400" />
            </div>

            {/* Stats Body */}
            <div className="p-5 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <span className="text-[11px] text-slate-400 uppercase font-semibold flex items-center gap-1">
                            <Gauge size={12} /> Speed
                        </span>
                        <p className="text-lg font-bold text-slate-700">{data.speed}</p>
                    </div>
                    <div className="space-y-1">
                        <span className="text-[11px] text-slate-400 uppercase font-semibold flex items-center gap-1">
                            <Clock size={12} /> Time
                        </span>
                        <p className="text-lg font-bold text-slate-700">{data.time}</p>
                    </div>
                </div>

                <div className="pt-3 border-t border-slate-100">
                    <span className="text-[11px] text-slate-400 uppercase font-semibold flex items-center gap-1 mb-1">
                        <MapPin size={12} /> Current Coordinates
                    </span>
                    <p className="text-xs font-mono text-slate-500 bg-slate-50 p-2 rounded-md">
                        {data.lat.toFixed(4)}, {data.lng.toFixed(4)}
                    </p>
                </div>
            </div>

            {/* Footer Label */}
            <div className="bg-blue-600/5 px-5 py-2">
                <p className="text-[10px] text-blue-700 text-center font-medium">
                    Last updated: 1 minute ago
                </p>
            </div>
        </div>
    );
}