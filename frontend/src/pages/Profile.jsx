import React from 'react';
import { Award, Leaf, ShieldCheck, Trophy, Sparkles, User, CheckCircle2, TrendingUp, ChevronRight } from 'lucide-react';

export default function Profile({ setActiveTab }) {
  const badges = [
    { title: 'Zero Waste Champion', desc: 'Recycled over 100 kg of materials', icon: Trophy, level: 'Gold', color: 'yellow' },
    { title: 'E-Waste Savior', desc: 'Saved 5+ laptops & smartphones from landfill', icon: ShieldCheck, level: 'Gold', color: 'emerald' },
    { title: 'Scrap Master', desc: 'Completed 10 scrap dealer auctions', icon: Award, level: 'Silver', color: 'blue' },
    { title: 'Community Hero', desc: 'Donated 3 furniture sets to NGOs', icon: Leaf, level: 'Bronze', color: 'purple' }
  ];

  const leaderboard = [
    { rank: 1, name: 'Priya Sharma', location: 'Bengaluru', score: '1,420 pts', co2: '340 kg' },
    { rank: 2, name: 'Anshu Singh (You)', location: 'Bengaluru', score: '1,150 pts', co2: '145 kg' },
    { rank: 3, name: 'Rahul Verma', location: 'Bengaluru', score: '980 pts', co2: '112 kg' },
    { rank: 4, name: 'Kavita Patel', location: 'Bengaluru', score: '840 pts', co2: '95 kg' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Profile Banner */}
      <div className="bg-slate-900 text-white rounded-3xl p-8 border border-slate-800 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-emerald-500 to-yellow-400 p-1">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300"
              alt="Anshu Singh"
              className="w-full h-full object-cover rounded-xl"
            />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-black text-white">Anshu Singh</h1>
              <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold px-3 py-0.5 rounded-full flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-yellow-400" /> Level 4 Eco-Champion
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">Individual Eco-Recycler • Member since Jan 2026</p>
            <p className="text-xs text-emerald-400 font-semibold mt-1">Verified Environmental Carbon Credit Score: <strong className="text-yellow-400 font-mono">1,150 Points</strong></p>
          </div>
        </div>

        <button
          onClick={() => setActiveTab('upload')}
          className="px-5 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-xl shadow-lg flex items-center gap-2"
        >
          <span>Scan New Item</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Badges & Achievements */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Trophy className="w-5 h-5 text-yellow-500" /> Carbon Footprint Badges & Achievements
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {badges.map((b, idx) => {
                const Icon = b.icon;
                return (
                  <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h4 className="font-bold text-slate-900 text-sm">{b.title}</h4>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-yellow-100 text-yellow-800">{b.level}</span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">{b.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Carbon Savings Meter */}
          <div className="bg-emerald-900 text-white rounded-3xl p-6 space-y-4 border border-emerald-800">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">Lifetime Carbon Footprint Offset</span>
              <span className="text-sm font-mono font-bold text-yellow-300">145.2 / 200 kg CO₂</span>
            </div>
            
            <div className="w-full h-3 bg-emerald-950 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-emerald-400 to-yellow-400 w-[72%]" />
            </div>

            <p className="text-xs text-slate-300">
              You are <strong>54.8 kg CO₂</strong> away from reaching <em>Tier 5 Planetary Guardian status</em>!
            </p>
          </div>
        </div>

        {/* Right: Community Leaderboard */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Award className="w-5 h-5 text-emerald-600" /> Monthly Leaderboard
            </h2>
            <span className="text-xs text-slate-400">Bengaluru Region</span>
          </div>

          <div className="space-y-3">
            {leaderboard.map((user) => (
              <div
                key={user.rank}
                className={`p-3.5 rounded-2xl flex items-center justify-between border transition-all ${
                  user.rank === 2
                    ? 'bg-emerald-50/80 border-emerald-300 shadow-xs'
                    : 'bg-slate-50 border-slate-100'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`w-7 h-7 rounded-full text-xs font-black flex items-center justify-center ${
                    user.rank === 1 ? 'bg-yellow-400 text-slate-950' :
                    user.rank === 2 ? 'bg-emerald-600 text-white' : 'bg-slate-300 text-slate-700'
                  }`}>
                    #{user.rank}
                  </span>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">{user.name}</h4>
                    <p className="text-xs text-slate-400">{user.location}</p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-sm font-black text-emerald-600">{user.score}</span>
                  <span className="text-[10px] text-slate-400 block">{user.co2} CO₂</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
