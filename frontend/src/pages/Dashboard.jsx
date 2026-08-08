import React from 'react';
import { Upload, DollarSign, Leaf, ShoppingBag, Heart, TrendingUp, Sparkles, ArrowRight, Clock, CheckCircle2 } from 'lucide-react';


export default function Dashboard({ setActiveTab }) {
  const stats = [
    { title: 'Total Uploads', value: '18 Items', sub: 'YOLOv8 Scanned', icon: Upload, color: 'emerald' },
    { title: 'Money Saved / Earned', value: '₹24,500', sub: '+₹4,200 this month', icon: DollarSign, color: 'yellow' },
    { title: 'Items Recycled', value: '12 Items', sub: 'Scrap & Upcycled', icon: Leaf, color: 'emerald' },
    { title: 'Items Sold', value: '4 Items', sub: 'Scrap Dealer Bids', icon: ShoppingBag, color: 'blue' },
    { title: 'Items Donated', value: '2 Items', sub: 'Verified NGOs', icon: Heart, color: 'purple' },
    { title: 'CO₂ Saved', value: '145.2 kg', sub: 'Equivalent to 6 trees', icon: TrendingUp, color: 'emerald' }
  ];

  const recentUploads = [
    { id: '1', title: 'Dell Gaming Laptop', date: '2026-08-05', material: 'Electronic', price: '₹18,000', status: 'Bidding Open', co2: '18 kg' },
    { id: '2', title: 'Used Car Tyres (Set of 4)', date: '2026-08-02', material: 'Rubber', price: '₹850', status: 'DIY Upcycled', co2: '12.5 kg' },
    { id: '3', title: 'Bulk PET Bottles', date: '2026-07-28', material: 'Plastic', price: '₹320', status: 'Recycled', co2: '4.8 kg' },
    { id: '4', title: 'Wooden Armchair', date: '2026-07-20', material: 'Wood', price: '₹3,500', status: 'NGO Claimed', co2: '14.0 kg' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 text-white p-8 rounded-3xl border border-slate-800 shadow-xl">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold uppercase">
            <Sparkles className="w-3.5 h-3.5 text-yellow-400" /> Eco-Monetization Command Center
          </div>
          <h1 className="text-3xl font-black text-white">Welcome back, Anshu!</h1>
          <p className="text-sm text-slate-300">Here is your real-time waste recycling activity, earnings, and CO₂ savings.</p>
        </div>

        <button
          onClick={() => setActiveTab('upload')}
          className="px-5 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all shrink-0"
        >
          <Upload className="w-4 h-4" />
          <span>New AI Scan</span>
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((s, i) => {
          const Icon = s.icon;
          return (
            <div key={i} className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">{s.title}</span>
                <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700">
                  <Icon className="w-5 h-5 text-emerald-600" />
                </div>
              </div>
              <p className="text-3xl font-black text-slate-900 tracking-tight">{s.value}</p>
              <p className="text-xs font-semibold text-emerald-600 mt-1">{s.sub}</p>
            </div>
          );
        })}
      </div>

      {/* Recent Uploads Table Section */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Recent AI Waste Uploads</h2>
            <p className="text-xs text-slate-500">Track item status, price estimates, and verified environmental impact.</p>
          </div>
          <button
            onClick={() => setActiveTab('analytics')}
            className="text-xs font-bold text-emerald-600 hover:underline flex items-center gap-1"
          >
            View Full Analytics <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-[11px] font-bold uppercase text-slate-400">
                <th className="py-3.5 px-6">Item Name</th>
                <th className="py-3.5 px-6">Scan Date</th>
                <th className="py-3.5 px-6">Material</th>
                <th className="py-3.5 px-6">Value (₹)</th>
                <th className="py-3.5 px-6">CO₂ Impact</th>
                <th className="py-3.5 px-6">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm font-medium">
              {recentUploads.map((row) => (
                <tr key={row.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-4 px-6 font-bold text-slate-900">{row.title}</td>
                  <td className="py-4 px-6 text-slate-500 text-xs">{row.date}</td>
                  <td className="py-4 px-6 text-slate-700">{row.material}</td>
                  <td className="py-4 px-6 font-mono font-bold text-emerald-600">{row.price}</td>
                  <td className="py-4 px-6 text-slate-600 text-xs">{row.co2}</td>
                  <td className="py-4 px-6">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      row.status === 'Bidding Open' ? 'bg-amber-100 text-amber-800' :
                      row.status === 'NGO Claimed' ? 'bg-purple-100 text-purple-800' :
                      'bg-emerald-100 text-emerald-800'
                    }`}>
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
