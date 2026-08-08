import React, { useState } from 'react';
import { Search, Filter, Store, Gavel, Heart, Tag, MapPin, CheckCircle2, User, ArrowUpRight, X, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function Marketplace({ items = [], onAddBid, onClaimItem, setActiveTab }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedType, setSelectedType] = useState('All');

  // Modals state
  const [bidModalItem, setBidModalItem] = useState(null);
  const [bidAmount, setBidAmount] = useState('');
  const [bidDealerName, setBidDealerName] = useState('Apex Metal & Scrap Recyclers');
  const [bidSuccess, setBidSuccess] = useState(false);

  const [claimModalItem, setClaimModalItem] = useState(null);
  const [ngoName, setNgoName] = useState('Seva Foundation NGO');
  const [claimSuccess, setClaimSuccess] = useState(false);

  const categories = ['All', 'Electronics', 'Metals', 'Plastic', 'Furniture', 'Scrap'];
  const types = [
    { id: 'All', label: 'All Listings' },
    { id: 'sell', label: 'For Sale' },
    { id: 'scrap_bid', label: 'Scrap Auctions (Bidding)' },
    { id: 'donate', label: 'Free Donations (NGO)' }
  ];

  // Filter items
  const filteredItems = items.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = selectedCategory === 'All' || item.category.toLowerCase().includes(selectedCategory.toLowerCase()) || item.item_type.toLowerCase().includes(selectedCategory.toLowerCase());
    const matchesType = selectedType === 'All' || item.transaction_type === selectedType;
    return matchesSearch && matchesCat && matchesType;
  });

  const handleSubmitBid = (e) => {
    e.preventDefault();
    const numericBid = parseFloat(bidAmount);
    if (!numericBid || numericBid <= (bidModalItem.highest_bid_inr || bidModalItem.price_inr)) {
      alert(`Bid amount must be higher than current highest bid ₹${bidModalItem.highest_bid_inr || bidModalItem.price_inr}`);
      return;
    }

    if (onAddBid) {
      onAddBid(bidModalItem.id, numericBid, bidDealerName);
    }
    setBidSuccess(true);
    confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });

    setTimeout(() => {
      setBidSuccess(false);
      setBidModalItem(null);
      setBidAmount('');
    }, 1500);
  };

  const handleSubmitClaim = (e) => {
    e.preventDefault();
    if (onClaimItem) {
      onClaimItem(claimModalItem.id, ngoName);
    }
    setClaimSuccess(true);
    confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });

    setTimeout(() => {
      setClaimSuccess(false);
      setClaimModalItem(null);
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 text-white p-8 rounded-3xl border border-slate-800 shadow-xl">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold uppercase">
            <Store className="w-3.5 h-3.5" /> Direct Eco-Marketplace & Auction Hub
          </div>
          <h1 className="text-3xl font-black text-white">Waste & Used Items Marketplace</h1>
          <p className="text-sm text-slate-300">Buy second-hand items, bid on bulk scrap metals/plastics, or donate usable furniture to verified NGOs.</p>
        </div>
        <button
          onClick={() => setActiveTab('upload')}
          className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all shrink-0"
        >
          <span>+ Sell / List Waste</span>
        </button>
      </div>

      {/* Filters & Search Toolbar */}
      <div className="space-y-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-xs">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="w-5 h-5 absolute left-3.5 top-3 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, location (e.g. Indiranagar, Tyres, Laptops...)"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-500 bg-slate-50"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0">
            {types.map((t) => (
              <button
                key={t.id}
                onClick={() => setSelectedType(t.id)}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  selectedType === t.id
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
          <span className="text-xs font-bold text-slate-400 flex items-center gap-1 mr-2">
            <Filter className="w-3.5 h-3.5" /> Categories:
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-emerald-600 text-white font-bold'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => {
          const isBidding = item.transaction_type === 'scrap_bid';
          const isDonate = item.transaction_type === 'donate';

          return (
            <div key={item.id} className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col hover:shadow-md transition-shadow">
              
              {/* Image & Badge */}
              <div className="relative aspect-video bg-slate-950 overflow-hidden">
                <img src={item.image_url} alt={item.title} className="w-full h-full object-cover" />
                <div className="absolute top-3 left-3 flex gap-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold text-white shadow-md ${
                    isBidding ? 'bg-amber-600' : isDonate ? 'bg-purple-600' : 'bg-emerald-600'
                  }`}>
                    {isBidding ? '🔨 Scrap Auction' : isDonate ? '🎁 Free Donation' : '🏷️ Direct Sale'}
                  </span>
                </div>

                <div className="absolute bottom-3 right-3 bg-slate-900/90 backdrop-blur px-2.5 py-1 rounded-lg text-emerald-400 text-xs font-mono font-bold">
                  🌱 {item.co2_impact_kg} kg CO₂ Impact
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="font-semibold text-emerald-600">{item.category}</span>
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {item.location}</span>
                  </div>

                  <h3 className="font-bold text-slate-900 text-base line-clamp-1">{item.title}</h3>
                  <p className="text-xs text-slate-500">Condition: <span className="font-semibold text-slate-700">{item.condition}</span></p>
                </div>

                {/* Seller & Price Info */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {item.seller_avatar ? (
                      <img src={item.seller_avatar} alt={item.seller_name} className="w-7 h-7 rounded-full object-cover" />
                    ) : (
                      <div className="w-7 h-7 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-600">
                        {item.seller_name[0]}
                      </div>
                    )}
                    <span className="text-xs text-slate-600 font-medium">{item.seller_name}</span>
                  </div>

                  <div className="text-right">
                    {isBidding ? (
                      <div>
                        <span className="text-[10px] text-slate-400 block">Top Bid ({item.bids_count})</span>
                        <span className="text-lg font-black text-amber-600">₹{(item.highest_bid_inr || item.price_inr).toLocaleString()}</span>
                      </div>
                    ) : isDonate ? (
                      <span className="text-sm font-bold text-purple-600 bg-purple-50 px-2.5 py-1 rounded-lg">
                        {item.is_ngo_claimed ? 'Claimed' : 'FREE'}
                      </span>
                    ) : (
                      <div>
                        <span className="text-[10px] text-slate-400 block">Price</span>
                        <span className="text-lg font-black text-emerald-600">₹{item.price_inr.toLocaleString()}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Action CTA */}
                <div className="pt-2">
                  {isBidding ? (
                    <button
                      onClick={() => { setBidModalItem(item); setBidAmount((item.highest_bid_inr || item.price_inr) + 100); }}
                      className="w-full py-2.5 bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center justify-center gap-1.5"
                    >
                      <Gavel className="w-4 h-4" />
                      <span>Place Scrap Dealer Bid</span>
                    </button>
                  ) : isDonate ? (
                    <button
                      onClick={() => setClaimModalItem(item)}
                      disabled={item.is_ngo_claimed}
                      className={`w-full py-2.5 font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center justify-center gap-1.5 ${
                        item.is_ngo_claimed
                          ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                          : 'bg-purple-600 hover:bg-purple-500 text-white'
                      }`}
                    >
                      <Heart className="w-4 h-4" />
                      <span>{item.is_ngo_claimed ? 'Claimed by NGO' : 'NGO Claim Donation'}</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => alert(`Contacting seller ${item.seller_name} for direct purchase...`)}
                      className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center justify-center gap-1.5"
                    >
                      <Tag className="w-4 h-4" />
                      <span>Buy Direct (₹{item.price_inr.toLocaleString()})</span>
                    </button>
                  )}
                </div>

              </div>
            </div>
          );
        })}
      </div>

      {/* SCRAP DEALER BID MODAL */}
      {bidModalItem && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-6 shadow-2xl relative">
            <button
              onClick={() => setBidModalItem(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center">
                <Gavel className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-black text-slate-900 text-lg">Scrap Dealer Auction Bid</h3>
                <p className="text-xs text-slate-500">{bidModalItem.title}</p>
              </div>
            </div>

            <form onSubmit={handleSubmitBid} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Scrap Dealer / Company Name</label>
                <input
                  type="text"
                  value={bidDealerName}
                  onChange={(e) => setBidDealerName(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:border-amber-500"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Your Bid Amount (₹) - Must exceed current top bid ₹{(bidModalItem.highest_bid_inr || bidModalItem.price_inr).toLocaleString()}
                </label>
                <input
                  type="number"
                  value={bidAmount}
                  onChange={(e) => setBidAmount(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-lg font-black text-amber-600 focus:outline-none focus:border-amber-500"
                  required
                />
              </div>

              {bidSuccess && (
                <div className="p-3 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-bold text-center flex items-center justify-center gap-2">
                  <CheckCircle2 className="w-4 h-4" /> Bid submitted successfully!
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 bg-amber-600 hover:bg-amber-500 text-white font-bold text-sm rounded-xl shadow-md transition-colors"
              >
                Confirm & Place Bid
              </button>
            </form>
          </div>
        </div>
      )}

      {/* NGO CLAIM MODAL */}
      {claimModalItem && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-6 shadow-2xl relative">
            <button
              onClick={() => setClaimModalItem(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center">
                <Heart className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-black text-slate-900 text-lg">NGO Donation Claim</h3>
                <p className="text-xs text-slate-500">{claimModalItem.title}</p>
              </div>
            </div>

            <form onSubmit={handleSubmitClaim} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Registered NGO Organization</label>
                <input
                  type="text"
                  value={ngoName}
                  onChange={(e) => setNgoName(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:border-purple-500"
                  required
                />
              </div>

              <div className="p-3 rounded-2xl bg-purple-50 border border-purple-100 text-xs text-purple-800 space-y-1">
                <p className="font-bold">Claim Rules:</p>
                <p>Donations are free of cost for verified social cause distribution. Donor will be notified to arrange pickup.</p>
              </div>

              {claimSuccess && (
                <div className="p-3 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-bold text-center flex items-center justify-center gap-2">
                  <CheckCircle2 className="w-4 h-4" /> Item claimed for NGO distribution!
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 bg-purple-600 hover:bg-purple-500 text-white font-bold text-sm rounded-xl shadow-md transition-colors"
              >
                Claim Item Free
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
