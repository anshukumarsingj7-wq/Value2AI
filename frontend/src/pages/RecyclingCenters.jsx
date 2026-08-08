import React, { useState } from 'react';
import { MapPin, Phone, Clock, Star, Navigation, Filter, ExternalLink, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function RecyclingCenters({ centers = [] }) {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [activeCenter, setActiveCenter] = useState(centers[0] || null);

  const filters = ['All', 'E-Waste Center', 'Plastic Recycler', 'Scrap Dealer', 'NGO Claim Center'];

  const filteredCenters = centers.filter(c => {
    if (selectedFilter === 'All') return true;
    return c.type.toLowerCase().includes(selectedFilter.toLowerCase());
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 text-white p-8 rounded-3xl border border-slate-800 shadow-xl">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold uppercase">
            <MapPin className="w-3.5 h-3.5" /> Interactive Recycler Locator
          </div>
          <h1 className="text-3xl font-black text-white">Nearest Verified Recycling Centers</h1>
          <p className="text-sm text-slate-300">Find certified e-waste scrap yards, plastic recycling plants, and NGO hubs near Bengaluru.</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
        <span className="text-xs font-bold text-slate-400 flex items-center gap-1 mr-2">
          <Filter className="w-3.5 h-3.5" /> Filter by Type:
        </span>
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setSelectedFilter(f)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              selectedFilter === f
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Main Split View: Map + Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Interactive Map Simulator Box */}
        <div className="lg:col-span-6 bg-slate-900 rounded-3xl border border-slate-800 p-4 shadow-xl space-y-4 flex flex-col">
          <div className="relative flex-1 min-h-[420px] rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 flex items-center justify-center">
            
            {/* Map Canvas Background Grid Effect */}
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#16A34A_1px,transparent_1px)] [background-size:16px_16px]" />

            {/* Pins on simulated map */}
            {filteredCenters.map((c, i) => {
              const isSelected = activeCenter?.id === c.id;
              // Map positions
              const positions = [
                { top: '35%', left: '40%' },
                { top: '65%', left: '55%' },
                { top: '25%', left: '70%' },
                { top: '75%', left: '30%' }
              ];
              const pos = positions[i % positions.length];

              return (
                <div
                  key={c.id}
                  style={pos}
                  onClick={() => setActiveCenter(c)}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer group transition-all duration-300 ${
                    isSelected ? 'z-30 scale-125' : 'z-10 hover:scale-110'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center shadow-2xl font-bold text-xs ${
                    isSelected ? 'bg-emerald-500 text-slate-950 ring-4 ring-emerald-400/40 animate-bounce' : 'bg-slate-800 text-white border border-slate-700'
                  }`}>
                    📍
                  </div>
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 hidden group-hover:block bg-slate-900 text-white text-[10px] font-bold px-2 py-1 rounded shadow-lg whitespace-nowrap border border-slate-700">
                    {c.name} ({c.distance_km} km)
                  </div>
                </div>
              );
            })}

            {/* Active Selected Card Tooltip overlay on map */}
            {activeCenter && (
              <div className="absolute bottom-4 left-4 right-4 bg-slate-900/95 backdrop-blur border border-slate-700 p-4 rounded-2xl text-white space-y-2 shadow-2xl">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">
                    {activeCenter.type}
                  </span>
                  <span className="text-xs text-yellow-400 font-bold flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-yellow-400" /> {activeCenter.rating}
                  </span>
                </div>
                <h4 className="font-bold text-sm">{activeCenter.name}</h4>
                <p className="text-xs text-slate-400">{activeCenter.address}</p>
                <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-800">
                  <span className="text-slate-300">Rate: <strong className="text-emerald-400">₹{activeCenter.price_per_kg_inr}/kg</strong></span>
                  <a
                    href={`https://maps.google.com/?q=${activeCenter.lat},${activeCenter.lng}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-emerald-400 font-bold hover:underline flex items-center gap-1"
                  >
                    Google Maps <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            )}

          </div>

          <div className="flex items-center justify-between text-xs text-slate-400 px-2">
            <span>📍 Showing centers in Bengaluru Urban</span>
            <span>Verified Waste Recycling Network</span>
          </div>
        </div>

        {/* Right Centers List */}
        <div className="lg:col-span-6 space-y-4">
          {filteredCenters.map((c) => {
            const isSelected = activeCenter?.id === c.id;

            return (
              <div
                key={c.id}
                onClick={() => setActiveCenter(c)}
                className={`p-6 rounded-3xl border transition-all cursor-pointer space-y-4 ${
                  isSelected
                    ? 'bg-white border-emerald-500 shadow-md ring-2 ring-emerald-500/20'
                    : 'bg-white border-slate-200 shadow-xs hover:border-slate-300'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                        {c.type}
                      </span>
                      <span className="text-xs text-slate-400">• {c.distance_km} km away</span>
                    </div>
                    <h3 className="font-bold text-slate-900 text-lg">{c.name}</h3>
                  </div>

                  <div className="flex items-center gap-1 bg-yellow-50 px-2.5 py-1 rounded-xl text-yellow-700 font-bold text-xs">
                    <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                    <span>{c.rating}</span>
                  </div>
                </div>

                <p className="text-xs text-slate-600 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                  <span>{c.address}</span>
                </p>

                {/* Accepted Materials Tags */}
                <div className="space-y-1.5">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Accepted Waste Scrap:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {c.accepted_materials.map((mat, i) => (
                      <span key={i} className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-medium">
                        {mat}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Footer Info */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3 text-slate-500">
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {c.open_hours}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={`tel:${c.phone}`}
                      onClick={(e) => e.stopPropagation()}
                      className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold flex items-center gap-1"
                    >
                      <Phone className="w-3.5 h-3.5 text-emerald-600" /> Call
                    </a>
                    <a
                      href={`https://maps.google.com/?q=${c.lat},${c.lng}`}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold flex items-center gap-1"
                    >
                      <Navigation className="w-3.5 h-3.5" /> Route
                    </a>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>

    </div>
  );
}
