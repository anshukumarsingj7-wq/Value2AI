import React, { useState } from 'react';
import { Leaf, Cpu, Store, MapPin, Sparkles, ArrowRight, CheckCircle2, TrendingUp, DollarSign, ShieldCheck, Play, Layers, Award, HelpCircle, ChevronDown, Repeat } from 'lucide-react';


export default function Home({ setActiveTab, onSelectSampleDemo }) {
  const [openFaq, setOpenFaq] = useState(null);

  // Pre-configured live demo presets
  const sampleItems = [
    {
      id: 'laptop',
      title: 'Old Gaming Laptop',
      image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600',
      material: 'Electronic Scrap',
      condition: 'Good (85% parts working)',
      price: '₹18,000',
      co2: '18 kg',
      actions: ['Sell', 'Donate', 'Repair'],
      flow: ['Old Laptop', 'Home Media Server', 'Digital Photo Frame', 'Smart Controller']
    },
    {
      id: 'tyre',
      title: 'Car Tyre Scrap',
      image: 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?w=600',
      material: 'Vulcanized Rubber',
      condition: 'Used',
      price: '₹850',
      co2: '12.5 kg',
      actions: ['Repair', 'Sell', 'Donate'],
      flow: ['Old Tyre', 'Garden Chair', 'Coffee Table', 'Planter', 'Swing']
    },
    {
      id: 'pet',
      title: 'Bulk PET Bottles',
      image: 'https://images.unsplash.com/photo-1605600659873-d808a13e4d2a?w=600',
      material: 'Polymer (PET)',
      condition: 'Recyclable',
      price: '₹320',
      co2: '4.8 kg',
      actions: ['Sell', 'Donate'],
      flow: ['PET Bottles', 'Vertical Garden Wall', 'Drip Irrigation', 'Eco-Bricks']
    },
    {
      id: 'wood',
      title: 'Wooden Armchair',
      image: 'https://images.unsplash.com/photo-1580481072645-022f9a6d83d0?w=600',
      material: 'Natural Hardwood',
      condition: 'Fair',
      price: '₹3,500',
      co2: '14.0 kg',
      actions: ['Repair', 'Donate', 'Sell'],
      flow: ['Wooden Chair', 'Rustic Bench', 'Pet Bed', 'Side Table']
    }
  ];

  const [activeDemo, setActiveDemo] = useState(sampleItems[0]);

  const faqs = [
    {
      q: 'How does Waste2Value AI estimate the value of my items?',
      a: 'Our AI model identifies material type, condition, brand, and weight from computer vision images, cross-referencing real-time local scrap metal rates, refurbished market trends, and nearby recycler bids.'
    },
    {
      q: 'Can scrap dealers place live bids on bulk waste?',
      a: 'Yes! Registered scrap buyers and recyclers can view items listed under "Scrap Auctions" and place competitive live bids directly through the platform.'
    },
    {
      q: 'How are CO₂ savings calculated?',
      a: 'We utilize lifecycle assessment (LCA) environmental formulas tracking virgin raw material extraction vs recycled metal/plastic energy savings per kilogram.'
    },
    {
      q: 'How do NGOs claim donated items?',
      a: 'Verified non-profit organizations receive instant alerts for free donated furniture, electronics, and clothing, allowing them to claim and arrange pickup in one click.'
    }
  ];

  return (
    <div className="space-y-24 pb-20">
      
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-slate-900 pt-16 pb-24 text-white gradient-hero-bg border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold tracking-wide uppercase">
                <Sparkles className="w-4 h-4 text-yellow-400" />
                <span>Next-Gen Computer Vision & Eco-Monetization</span>
              </div>
              
              <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-tight">
                Transforming <span className="gradient-text">Waste</span> into <span className="text-yellow-400">Opportunity</span>
              </h1>

              <p className="text-lg text-slate-300 leading-relaxed max-w-2xl">
                Upload photos of e-waste, scrap metal, old furniture, or plastic. Our YOLOv8 AI identifies materials, predicts instant market value in ₹, calculates CO₂ savings, and connects you to buyers, NGOs, or DIY reuse ideas.
              </p>

              {/* Action CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => setActiveTab('upload')}
                  className="px-6 py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-base shadow-xl shadow-emerald-900/50 flex items-center gap-3 transition-all hover:scale-105 active:scale-95"
                >
                  <Cpu className="w-5 h-5 text-yellow-300" />
                  <span>Upload Waste & Scan Now</span>
                  <ArrowRight className="w-5 h-5" />
                </button>

                <button
                  onClick={() => setActiveTab('marketplace')}
                  className="px-6 py-4 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-semibold text-base flex items-center gap-2 transition-all"
                >
                  <Store className="w-5 h-5 text-emerald-400" />
                  <span>Explore Marketplace</span>
                </button>
              </div>

              {/* Trust Metrics Pill */}
              <div className="pt-6 border-t border-slate-800/80 flex items-center gap-6 text-slate-400 text-xs sm:text-sm font-medium">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Instant AI Recognition</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Fair Valuation (₹)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>CO₂ Impact Tracking</span>
                </div>
              </div>
            </div>

            {/* Right Interactive AI Scanner Card Mockup */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl bg-slate-800/90 border border-slate-700/80 p-5 shadow-2xl overflow-hidden group">
                <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-950 mb-4 border border-slate-800">
                  <img
                    src={activeDemo.image}
                    alt={activeDemo.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Bounding Box Visualizer Overlay */}
                  <div className="absolute top-[15%] left-[15%] w-[70%] h-[70%] border-2 border-emerald-400 rounded-xl bg-emerald-500/10 flex flex-col justify-between p-2 pointer-events-none animate-pulse">
                    <div className="flex items-center justify-between">
                      <span className="bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow">
                        YOLOv8: {activeDemo.title} (98%)
                      </span>
                      <span className="bg-slate-900/80 text-yellow-400 text-[10px] font-bold px-2 py-0.5 rounded border border-yellow-500/30">
                        {activeDemo.material}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="bg-slate-900/90 text-emerald-400 font-mono font-bold text-xs px-2 py-1 rounded">
                        Valuation: {activeDemo.price}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-bold text-white text-base">{activeDemo.title}</h3>
                      <p className="text-slate-400 text-xs">{activeDemo.material} • Condition: <span className="text-emerald-400">{activeDemo.condition}</span></p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-slate-400">Estimated Value</p>
                      <p className="text-xl font-extrabold text-yellow-400">{activeDemo.price}</p>
                    </div>
                  </div>

                  {/* Recommendation Actions */}
                  <div className="flex items-center gap-2 pt-1">
                    <span className="text-xs text-slate-400 font-medium">Best Action:</span>
                    <div className="flex gap-1.5">
                      {activeDemo.actions.map((act) => (
                        <span key={act} className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                          ✓ {act}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4">
              <Leaf className="w-6 h-6" />
            </div>
            <p className="text-3xl font-black text-slate-900 tracking-tight">18,450 kg</p>
            <p className="text-sm font-semibold text-slate-500 mt-1">CO₂ Emissions Saved</p>
          </div>

          <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center mb-4">
              <TrendingUp className="w-6 h-6" />
            </div>
            <p className="text-3xl font-black text-slate-900 tracking-tight">92,300 kg</p>
            <p className="text-sm font-semibold text-slate-500 mt-1">Waste Diverted from Landfill</p>
          </div>

          <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-2xl bg-yellow-100 text-yellow-600 flex items-center justify-center mb-4">
              <DollarSign className="w-6 h-6" />
            </div>
            <p className="text-3xl font-black text-slate-900 tracking-tight">₹28.4 Lakhs</p>
            <p className="text-sm font-semibold text-slate-500 mt-1">Value Generated for Users</p>
          </div>

          <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center mb-4">
              <Award className="w-6 h-6" />
            </div>
            <p className="text-3xl font-black text-slate-900 tracking-tight">14,200+</p>
            <p className="text-sm font-semibold text-slate-500 mt-1">Active Eco-Recyclers</p>
          </div>

        </div>
      </section>

      {/* LIVE AI DEMO SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-slate-900 text-white border border-slate-800 shadow-2xl space-y-8">
          
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <span className="text-xs font-bold tracking-widest text-emerald-400 uppercase bg-emerald-950/80 px-3 py-1 rounded-full border border-emerald-800">
              Interactive Test Bench
            </span>
            <h2 className="text-3xl font-black text-white">Live AI Waste Detection Demo</h2>
            <p className="text-sm text-slate-400">Select any waste sample below to test AI detection, pricing algorithm, and DIY transformation options.</p>
          </div>

          {/* Sample Selector Tabs */}
          <div className="flex flex-wrap justify-center gap-3">
            {sampleItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveDemo(item)}
                className={`px-4 py-2.5 rounded-xl font-medium text-sm transition-all flex items-center gap-2 ${
                  activeDemo.id === item.id
                    ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-700/40 font-bold scale-105'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                <span>{item.title}</span>
              </button>
            ))}
          </div>

          {/* Detailed Demo Display Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-slate-950/80 p-6 rounded-2xl border border-slate-800">
            
            <div className="lg:col-span-5 relative aspect-square rounded-xl overflow-hidden border border-slate-800">
              <img src={activeDemo.image} alt={activeDemo.title} className="w-full h-full object-cover" />
              <div className="absolute top-4 left-4 bg-slate-900/90 backdrop-blur text-emerald-400 font-mono text-xs px-3 py-1.5 rounded-lg border border-emerald-500/30">
                Confidence: 98%
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-black text-white">{activeDemo.title}</h3>
                  <p className="text-sm text-slate-400">Detected Material: <span className="text-yellow-400 font-medium">{activeDemo.material}</span></p>
                </div>
                <div className="bg-emerald-950/80 border border-emerald-800 px-4 py-2 rounded-xl text-right">
                  <p className="text-xs text-slate-400">Estimated Price</p>
                  <p className="text-2xl font-extrabold text-yellow-400">{activeDemo.price}</p>
                </div>
              </div>

              {/* Environmental Impact Metrics */}
              <div className="grid grid-cols-3 gap-3 p-3 rounded-xl bg-slate-900 border border-slate-800 text-center">
                <div>
                  <p className="text-xs text-slate-400">CO₂ Saved</p>
                  <p className="text-base font-bold text-emerald-400">{activeDemo.co2}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Energy Saved</p>
                  <p className="text-base font-bold text-yellow-400">25 kWh</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Landfill Diverted</p>
                  <p className="text-base font-bold text-blue-400">2.5 kg</p>
                </div>
              </div>

              {/* Creative Reuse Ideas Flowchart */}
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                  <Repeat className="w-4 h-4 text-emerald-400" /> 🎨 Creative Reuse DIY Transformation Flow:
                </p>
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  {activeDemo.flow.map((step, idx) => (
                    <React.Fragment key={idx}>
                      <span className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 border border-slate-700 font-medium">
                        {step}
                      </span>
                      {idx < activeDemo.flow.length - 1 && (
                        <span className="text-emerald-400 font-bold">↓</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setActiveTab('upload')}
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-md transition-colors flex items-center justify-center gap-2"
              >
                <span>Scan Your Own Waste Item</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest bg-emerald-100 px-3 py-1 rounded-full">
            Simple 4-Step Process
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900">How Waste2Value AI Works</h2>
          <p className="text-slate-600 text-sm">From snap to payout & environmental credit in under 30 seconds.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm relative group hover:border-emerald-500 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white font-black text-lg flex items-center justify-center mb-4">
              1
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Upload Photo</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Drag & drop an image or use your device camera to capture any e-waste, metal, tyre, or plastic item.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm relative group hover:border-emerald-500 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white font-black text-lg flex items-center justify-center mb-4">
              2
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">YOLOv8 Detection</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Our neural vision network analyzes object bounds, material composition, and item quality rating.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm relative group hover:border-emerald-500 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white font-black text-lg flex items-center justify-center mb-4">
              3
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Instant Valuation</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Receive a fair market price estimate in ₹ alongside energy and CO₂ reduction metrics.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm relative group hover:border-emerald-500 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white font-black text-lg flex items-center justify-center mb-4">
              4
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Sell, Donate or DIY</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              List on marketplace for scrap dealer bids, donate to verified NGOs, or follow creative upcycling guides.
            </p>
          </div>

        </div>
      </section>

      {/* FAQs */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-black text-slate-900">Frequently Asked Questions</h2>
          <p className="text-sm text-slate-600">Everything you need to know about AI waste monetization.</p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div key={idx} className="rounded-2xl bg-white border border-slate-200 overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full px-6 py-4 text-left font-bold text-slate-900 flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
              >
                <span>{faq.q}</span>
                <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
              </button>
              {openFaq === idx && (
                <div className="px-6 pb-4 text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
