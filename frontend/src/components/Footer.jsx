import React from 'react';
import { Leaf, Sparkles, ShieldCheck, Heart, Github, Twitter, Linkedin, Mail } from 'lucide-react';

export default function Footer({ setActiveTab }) {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          
          {/* Col 1: Brand & Slogan */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('home')}>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-yellow-400 flex items-center justify-center">
                <Leaf className="w-6 h-6 text-slate-950" />
              </div>
              <span className="text-2xl font-black text-white">
                Waste<span className="text-emerald-400">2</span>Value <span className="text-emerald-400 font-normal text-sm">AI</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Empowering individuals, scrap businesses, and NGOs to transform discarded materials into verified economic value and measurable CO₂ savings through AI computer vision.
            </p>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/60 border border-emerald-800/50 text-emerald-400 text-xs font-medium">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Certified Carbon Offsetting & Recycling Protocol</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Features</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => setActiveTab('upload')} className="hover:text-emerald-400 transition-colors">
                  AI Waste Detector
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('marketplace')} className="hover:text-emerald-400 transition-colors">
                  Scrap Bidding Marketplace
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('upload')} className="hover:text-emerald-400 transition-colors">
                  DIY Creative Reuse Engine
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('centers')} className="hover:text-emerald-400 transition-colors">
                  Nearby Recycling Map
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('analytics')} className="hover:text-emerald-400 transition-colors">
                  CO₂ Impact Analytics
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Platform */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Platform</h4>
            <ul className="space-y-2.5 text-sm">
              <li><button onClick={() => setActiveTab('dashboard')} className="hover:text-emerald-400 transition-colors">User Dashboard</button></li>
              <li><button onClick={() => setActiveTab('profile')} className="hover:text-emerald-400 transition-colors">Carbon Badges & Ranking</button></li>
              <li><button onClick={() => setActiveTab('marketplace')} className="hover:text-emerald-400 transition-colors">NGO Donation Claiming</button></li>
              <li><button onClick={() => setActiveTab('auth')} className="hover:text-emerald-400 transition-colors">Scrap Dealer Portal</button></li>
            </ul>
          </div>

          {/* Col 4: Newsletter */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Stay Updated</h4>
            <p className="text-xs text-slate-400 mb-3">Subscribe to weekly eco-recycling rates & AI waste innovations.</p>
            <form onSubmit={(e) => e.preventDefault()} className="space-y-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white focus:outline-none focus:border-emerald-500"
              />
              <button
                type="submit"
                className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs rounded-xl transition-colors"
              >
                Join Eco Network
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 Waste2Value AI Inc. All rights reserved. Transforming Waste into Opportunity.</p>
          <div className="flex items-center gap-4">
            <a href="#privacy" className="hover:text-slate-400">Privacy Policy</a>
            <a href="#terms" className="hover:text-slate-400">Terms of Service</a>
            <a href="#contact" className="hover:text-slate-400 flex items-center gap-1">
              <Mail className="w-3.5 h-3.5" /> Support
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
