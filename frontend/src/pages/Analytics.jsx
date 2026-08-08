import React from 'react';
import { BarChart3, TrendingUp, DollarSign, Leaf, PieChart, Sparkles } from 'lucide-react';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function Analytics() {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];

  // Monthly Waste Upload Trend Line Chart
  const lineData = {
    labels: months,
    datasets: [
      {
        fill: true,
        label: 'Items Uploaded (Count)',
        data: [42, 65, 89, 112, 145, 189],
        borderColor: '#16A34A',
        backgroundColor: 'rgba(22, 163, 74, 0.15)',
        tension: 0.4
      }
    ]
  };

  // Monthly CO2 Saved Bar Chart
  const barData = {
    labels: months,
    datasets: [
      {
        label: 'CO₂ Saved (kg)',
        data: [120, 185, 240, 310, 420, 570],
        backgroundColor: '#FACC15',
        borderRadius: 8
      }
    ]
  };

  // Earnings & Revenue Breakdown Doughnut
  const doughnutData = {
    labels: ['Electronics Scrap (₹)', 'Metals & Copper (₹)', 'Plastics & PET (₹)', 'Upcycled Furniture (₹)'],
    datasets: [
      {
        data: [18000, 4200, 1200, 3500],
        backgroundColor: ['#16A34A', '#FACC15', '#3B82F6', '#9333EA'],
        borderWidth: 0
      }
    ]
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 text-white p-8 rounded-3xl border border-slate-800 shadow-xl">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold uppercase">
            <BarChart3 className="w-3.5 h-3.5" /> Environmental & Economic Metrics
          </div>
          <h1 className="text-3xl font-black text-white">Waste Analytics & Impact Graphs</h1>
          <p className="text-sm text-slate-300">Detailed visual trends for monthly uploads, CO₂ reduction, and recycling efficiency rate (94.2%).</p>
        </div>
      </div>

      {/* Analytics Metric Highlights */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs">
          <span className="text-xs text-slate-400 font-bold uppercase">Recycling Rate</span>
          <p className="text-3xl font-black text-emerald-600 tracking-tight mt-1">94.2%</p>
          <span className="text-xs font-semibold text-slate-500">+3.1% from last month</span>
        </div>

        <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs">
          <span className="text-xs text-slate-400 font-bold uppercase">Avg Valuation Accuracy</span>
          <p className="text-3xl font-black text-yellow-600 tracking-tight mt-1">98.4%</p>
          <span className="text-xs font-semibold text-slate-500">YOLOv8 & Market API</span>
        </div>

        <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs">
          <span className="text-xs text-slate-400 font-bold uppercase">Total CO₂ Diverted</span>
          <p className="text-3xl font-black text-slate-900 tracking-tight mt-1">1,845 kg</p>
          <span className="text-xs font-semibold text-emerald-600">YTD Verified</span>
        </div>

        <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs">
          <span className="text-xs text-slate-400 font-bold uppercase">Avg Resolution Time</span>
          <p className="text-3xl font-black text-purple-600 tracking-tight mt-1">1.8 Days</p>
          <span className="text-xs font-semibold text-slate-500">From Scan to Sale / Pickup</span>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Line Chart: Monthly Waste Upload */}
        <div className="lg:col-span-6 bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
          <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-emerald-600" /> Monthly Waste Upload Growth
          </h3>
          <div className="h-64 flex items-center justify-center">
            <Line data={lineData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </div>

        {/* Bar Chart: CO2 Saved */}
        <div className="lg:col-span-6 bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
          <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
            <Leaf className="w-5 h-5 text-yellow-500" /> Monthly CO₂ Saved (kg)
          </h3>
          <div className="h-64 flex items-center justify-center">
            <Bar data={barData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </div>

        {/* Doughnut: Revenue Category Breakdown */}
        <div className="lg:col-span-12 bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
          <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
            <PieChart className="w-5 h-5 text-purple-600" /> Revenue & Material Value Distribution (₹)
          </h3>
          <div className="h-64 flex items-center justify-center">
            <Doughnut data={doughnutData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </div>

      </div>

    </div>
  );
}
