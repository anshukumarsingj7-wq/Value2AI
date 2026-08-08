import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import UploadAI from './pages/UploadAI';
import Marketplace from './pages/Marketplace';
import RecyclingCenters from './pages/RecyclingCenters';
import Dashboard from './pages/Dashboard';
import Analytics from './pages/Analytics';
import Profile from './pages/Profile';
import Auth from './pages/Auth';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');

  // Initial Marketplace items state
  const [marketplaceItems, setMarketplaceItems] = useState([
    {
      id: 'item-101',
      title: 'Dell Core i5 Workstation Laptop',
      category: 'Electronics',
      item_type: 'electronics',
      condition: 'Good',
      price_inr: 18000,
      transaction_type: 'sell',
      seller_name: 'Anshu Singh',
      seller_avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
      location: 'Indiranagar, Bengaluru',
      image_url: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600',
      bids_count: 3,
      highest_bid_inr: 17500,
      is_ngo_claimed: false,
      co2_impact_kg: 18.0
    },
    {
      id: 'item-102',
      title: 'Set of 4 Goodyear Tyres (Suitable for Garden DIY)',
      category: 'Rubber/Automotive',
      item_type: 'scrap',
      condition: 'Used',
      price_inr: 1200,
      transaction_type: 'scrap_bid',
      seller_name: 'Rahul Verma',
      seller_avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      location: 'Koramangala, Bengaluru',
      image_url: 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?w=600',
      bids_count: 5,
      highest_bid_inr: 1400,
      is_ngo_claimed: false,
      co2_impact_kg: 25.0
    },
    {
      id: 'item-103',
      title: 'Study Desk & Ergonomic Chair Set',
      category: 'Furniture',
      item_type: 'furniture',
      condition: 'Fair',
      price_inr: 0,
      transaction_type: 'donate',
      seller_name: 'Priya Sharma',
      seller_avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
      location: 'HSR Layout, Bengaluru',
      image_url: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=600',
      bids_count: 0,
      is_ngo_claimed: false,
      co2_impact_kg: 30.0
    },
    {
      id: 'item-104',
      title: 'Industrial Heavy Scrap Aluminum Rods (40kg)',
      category: 'Metals',
      item_type: 'metal',
      condition: 'Scrap',
      price_inr: 6500,
      transaction_type: 'scrap_bid',
      seller_name: 'EcoClean Industries',
      seller_avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150',
      location: 'Whitefield, Bengaluru',
      image_url: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=600',
      bids_count: 8,
      highest_bid_inr: 7200,
      is_ngo_claimed: false,
      co2_impact_kg: 85.0
    }
  ]);

  // Initial Recycling Centers state
  const [recyclingCenters, setRecyclingCenters] = useState([
    {
      id: 'rc-1',
      name: 'GreenTech E-Waste Recyclers',
      type: 'E-Waste Center',
      address: '12th Main Rd, Indiranagar, Bengaluru, KA',
      distance_km: 1.8,
      rating: 4.9,
      phone: '+91 98765 43210',
      open_hours: '09:00 AM - 07:00 PM',
      accepted_materials: ['Laptops', 'Smartphones', 'PC Scrap', 'Batteries', 'Copper Wire'],
      price_per_kg_inr: 140.0,
      lat: 12.9784,
      lng: 77.6408
    },
    {
      id: 'rc-2',
      name: 'EcoPlast Polymer Solutions',
      type: 'Plastic Recycler',
      address: 'Sector 3, HSR Layout, Bengaluru, KA',
      distance_km: 3.2,
      rating: 4.7,
      phone: '+91 98765 11223',
      open_hours: '08:30 AM - 06:00 PM',
      accepted_materials: ['PET Bottles', 'HDPE Drums', 'Plastic Packaging', 'Containers'],
      price_per_kg_inr: 28.0,
      lat: 12.9121,
      lng: 77.6445
    },
    {
      id: 'rc-3',
      name: 'Apex Metal & Scrap Depot',
      type: 'Scrap Dealer',
      address: 'Outer Ring Road, Marathahalli, Bengaluru, KA',
      distance_km: 4.5,
      rating: 4.8,
      phone: '+91 98123 99887',
      open_hours: '08:00 AM - 08:00 PM',
      accepted_materials: ['Aluminum Scrap', 'Copper Wire', 'Iron Rods', 'Used Car Tyres', 'Batteries'],
      price_per_kg_inr: 85.0,
      lat: 12.9567,
      lng: 77.7011
    },
    {
      id: 'rc-4',
      name: 'Seva Foundation NGO Collection Hub',
      type: 'NGO Claim Center',
      address: '100 Feet Rd, Koramangala, Bengaluru, KA',
      distance_km: 2.4,
      rating: 5.0,
      phone: '+91 80 2553 0099',
      open_hours: '09:00 AM - 05:00 PM',
      accepted_materials: ['Reusable Furniture', 'Books', 'Clothes', 'Working Electronics', 'Toys'],
      price_per_kg_inr: 0.0,
      lat: 12.9352,
      lng: 77.6245
    }
  ]);

  // Fetch backend data if API server is running
  useEffect(() => {
    async function loadBackendData() {
      try {
        const [mRes, cRes] = await Promise.all([
          fetch('/api/marketplace'),
          fetch('/api/centers')
        ]);
        if (mRes.ok) {
          const mData = await mRes.json();
          if (mData && mData.length > 0) setMarketplaceItems(mData);
        }
        if (cRes.ok) {
          const cData = await cRes.json();
          if (cData && cData.length > 0) setRecyclingCenters(cData);
        }
      } catch (err) {
        console.log('Running in client mode with mock data:', err);
      }
    }
    loadBackendData();
  }, []);

  const handleAddMarketplaceItem = (newItem) => {
    setMarketplaceItems(prev => [newItem, ...prev]);
  };

  const handleAddBid = (itemId, bidAmount, dealerName) => {
    setMarketplaceItems(prev => prev.map(item => {
      if (item.id === itemId) {
        return {
          ...item,
          highest_bid_inr: bidAmount,
          bids_count: (item.bids_count || 0) + 1
        };
      }
      return item;
    }));
  };

  const handleClaimItem = (itemId, ngoName) => {
    setMarketplaceItems(prev => prev.map(item => {
      if (item.id === itemId) {
        return {
          ...item,
          is_ngo_claimed: true
        };
      }
      return item;
    }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans selection:bg-emerald-500 selection:text-white">
      {/* Navigation */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main View Router */}
      <main className="flex-grow">
        {activeTab === 'home' && <Home setActiveTab={setActiveTab} />}
        {activeTab === 'upload' && (
          <UploadAI
            setActiveTab={setActiveTab}
            onAddMarketplaceItem={handleAddMarketplaceItem}
          />
        )}
        {activeTab === 'marketplace' && (
          <Marketplace
            items={marketplaceItems}
            onAddBid={handleAddBid}
            onClaimItem={handleClaimItem}
            setActiveTab={setActiveTab}
          />
        )}
        {activeTab === 'centers' && <RecyclingCenters centers={recyclingCenters} />}
        {activeTab === 'dashboard' && <Dashboard setActiveTab={setActiveTab} />}
        {activeTab === 'analytics' && <Analytics />}
        {activeTab === 'profile' && <Profile setActiveTab={setActiveTab} />}
        {activeTab === 'auth' && <Auth setActiveTab={setActiveTab} />}
      </main>

      {/* Footer */}
      <Footer setActiveTab={setActiveTab} />
    </div>
  );
}
