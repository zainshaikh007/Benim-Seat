import React, { useState, useEffect } from 'react';
import { LayoutDashboard, ShoppingBag, MessageSquare, BadgePercent, Video as VideoIcon, Image as ImageIcon, Settings, Star, HelpCircle, LogOut, Plus, Edit, Trash2, Save, CheckCircle2, ChevronRight, AlertCircle, Compass, ShieldAlert, Key } from 'lucide-react';
import { DatabaseState, Product, Inquiry, Offer, Video, FAQ, Testimonial, GalleryItem } from '../types';

interface AdminProps {
  dbState: DatabaseState;
  onRefreshState: () => void;
}

export default function Admin({ dbState, onRefreshState }: AdminProps) {
  const [token, setToken] = useState<string | null>(localStorage.getItem('benim_admin_token'));
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState('overview');

  // Forms / editing states
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);
  const [editingOffer, setEditingOffer] = useState<Partial<Offer> | null>(null);
  const [editingVideo, setEditingVideo] = useState<Partial<Video> | null>(null);
  const [editingFAQ, setEditingFAQ] = useState<Partial<FAQ> | null>(null);
  const [cmsHomepage, setCmsHomepage] = useState(dbState.cms.homepage);
  const [cmsAbout, setCmsAbout] = useState(dbState.cms.about);
  const [cmsContact, setCmsContact] = useState(dbState.cms.contact);

  const [notification, setNotification] = useState('');

  // Sync CMS when database state changes
  useEffect(() => {
    setCmsHomepage(dbState.cms.homepage);
    setCmsAbout(dbState.cms.about);
    setCmsContact(dbState.cms.contact);
  }, [dbState]);

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(''), 4000);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      if (response.ok) {
        localStorage.setItem('benim_admin_token', data.token);
        setToken(data.token);
        onRefreshState();
      } else {
        setAuthError(data.error || 'Login failed');
      }
    } catch (err) {
      setAuthError('Connection failure. Please retry.');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('benim_admin_token');
    setToken(null);
  };

  const callAdminApi = async (endpoint: string, method: string, body?: any) => {
    try {
      const response = await fetch(endpoint, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: body ? JSON.stringify(body) : undefined,
      });
      if (response.ok) {
        onRefreshState();
        return true;
      } else {
        const err = await response.json();
        showNotification(`Error: ${err.error || 'Operation failed'}`);
        return false;
      }
    } catch (e) {
      showNotification('Network transmission error');
      return false;
    }
  };

  // --- ENTITY MANIPULATIONS ---

  // Product CRUD
  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;
    
    // Set default mockup images if empty
    const productData = {
      ...editingProduct,
      galleryImages: editingProduct.galleryImages && editingProduct.galleryImages.length > 0
        ? editingProduct.galleryImages
        : ['https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=1200&auto=format&fit=crop'],
      vehicleModels: Array.isArray(editingProduct.vehicleModels) ? editingProduct.vehicleModels : ['Model Y'],
      vehicleYears: Array.isArray(editingProduct.vehicleYears) ? editingProduct.vehicleYears : ['2025'],
      specifications: editingProduct.specifications || [
        { key: 'Material', value: editingProduct.material || 'Nappa Leather' },
        { key: 'Installation Time', value: '3 Hours' }
      ]
    };

    const isEdit = !!productData.id;
    const url = isEdit ? `/api/products/${productData.id}` : '/api/products';
    const method = isEdit ? 'PUT' : 'POST';

    const success = await callAdminApi(url, method, productData);
    if (success) {
      setEditingProduct(null);
      showNotification(`Product ${isEdit ? 'updated' : 'created'} successfully.`);
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (confirm('Delete this luxury seat cover profile permanently?')) {
      const success = await callAdminApi(`/api/products/${id}`, 'DELETE');
      if (success) showNotification('Product deleted from loom catalogs.');
    }
  };

  // Inquiry Status Management
  const handleUpdateInquiryStatus = async (id: string, status: Inquiry['status'], notes?: string) => {
    const success = await callAdminApi(`/api/inquiries/${id}/status`, 'PUT', { status, notes });
    if (success) showNotification('Inquiry state updated successfully.');
  };

  // Offers Management
  const handleSaveOffer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingOffer) return;
    const isEdit = !!editingOffer.id;
    const url = isEdit ? `/api/offers/${editingOffer.id}` : '/api/offers';
    const method = isEdit ? 'PUT' : 'POST';

    const success = await callAdminApi(url, method, editingOffer);
    if (success) {
      setEditingOffer(null);
      showNotification(`Offer ${isEdit ? 'updated' : 'configured'} successfully.`);
    }
  };

  const handleDeleteOffer = async (id: string) => {
    if (confirm('Decommission this special coupon offer?')) {
      const success = await callAdminApi(`/api/offers/${id}`, 'DELETE');
      if (success) showNotification('Offer removed.');
    }
  };

  // Videos Management
  const handleSaveVideo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingVideo) return;
    const isEdit = !!editingVideo.id;
    const url = isEdit ? `/api/videos/${editingVideo.id}` : '/api/videos';
    const method = isEdit ? 'PUT' : 'POST';

    const success = await callAdminApi(url, method, editingVideo);
    if (success) {
      setEditingVideo(null);
      showNotification(`Video ${isEdit ? 'updated' : 'added'} successfully.`);
    }
  };

  const handleDeleteVideo = async (id: string) => {
    if (confirm('Delete this video from catalogue?')) {
      const success = await callAdminApi(`/api/videos/${id}`, 'DELETE');
      if (success) showNotification('Video deleted.');
    }
  };

  // FAQ CRUD
  const handleSaveFAQ = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingFAQ) return;
    const isEdit = !!editingFAQ.id;
    const url = isEdit ? `/api/faqs/${editingFAQ.id}` : '/api/faqs';
    const method = isEdit ? 'PUT' : 'POST';

    const success = await callAdminApi(url, method, editingFAQ);
    if (success) {
      setEditingFAQ(null);
      showNotification(`FAQ ${isEdit ? 'updated' : 'saved'} successfully.`);
    }
  };

  const handleDeleteFAQ = async (id: string) => {
    if (confirm('Delete this FAQ record?')) {
      const success = await callAdminApi(`/api/faqs/${id}`, 'DELETE');
      if (success) showNotification('FAQ deleted.');
    }
  };

  // Testimonials approval toggle
  const handleToggleTestimonialApprove = async (id: string, approved: boolean) => {
    const success = await callAdminApi(`/api/testimonials/${id}/approve`, 'PUT', { approved });
    if (success) showNotification(`Testimonial ${approved ? 'approved' : 'hidden'}.`);
  };

  const handleDeleteTestimonial = async (id: string) => {
    if (confirm('Remove this customer feedback?')) {
      const success = await callAdminApi(`/api/testimonials/${id}`, 'DELETE');
      if (success) showNotification('Testimonial removed.');
    }
  };

  // Save Homepage CMS
  const handleSaveHomepageCMS = async () => {
    const success = await callAdminApi('/api/cms/homepage', 'PUT', cmsHomepage);
    if (success) showNotification('Homepage CMS changes saved.');
  };

  if (!token) {
    /* --- LOGIN VIEW SCREEN --- */
    return (
      <div className="pt-32 pb-16 min-h-[90vh] flex items-center justify-center px-4">
        <div className="bg-luxury-slate border border-white/10 rounded-3xl w-full max-w-md p-8 space-y-6 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/10 rounded-full blur-2xl pointer-events-none"></div>

          <div className="text-center space-y-2">
            <span className="text-[10px] font-mono uppercase tracking-widest text-gold-500 font-bold border border-gold-500/30 px-2 py-0.5 rounded">
              Secured Console
            </span>
            <h2 className="font-display text-2xl font-bold text-white tracking-wider">BENIM ADMIN ACCESS</h2>
            <p className="text-xs text-gray-400">Provide credentials to modify catalogs, respond to inquiries, and edit CMS values.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            {authError && (
              <p className="p-3 bg-red-500/10 border border-red-500/25 text-red-400 text-xs rounded-xl flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4" /> {authError}
              </p>
            )}

            <div className="space-y-1">
              <label className="text-[10px] font-mono uppercase tracking-wider text-gray-400 block">Email Address</label>
              <input
                type="email"
                placeholder="admin@benim.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white/5 border border-white/10 focus:border-gold-500 focus:outline-none rounded-xl px-4 py-2.5 text-xs text-white font-mono"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-mono uppercase tracking-wider text-gray-400 block">Secret Key</label>
              <input
                type="password"
                placeholder="Password (e.g. admin123)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white/5 border border-white/10 focus:border-gold-500 focus:outline-none rounded-xl px-4 py-2.5 text-xs text-white"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gold-500 hover:bg-gold-600 text-luxury-charcoal font-bold uppercase tracking-wider py-3 rounded-xl transition-all text-xs flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-gold-500/10"
            >
              <Key className="w-3.5 h-3.5" />
              Unlock Showroom Controls
            </button>
          </form>

          <div className="pt-2 text-center text-[10px] text-gray-500 font-mono">
            <span>Demo credentials: <span className="text-gray-300 font-bold">admin@benim.com</span></span>
          </div>
        </div>
      </div>
    );
  }

  // --- STATS COMPUTATIONS ---
  const totalProducts = dbState.products.length;
  const totalInquiries = dbState.inquiries.length;
  const totalOffers = dbState.offers.length;
  const totalVideos = dbState.videos.length;

  return (
    <div className="pt-24 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 min-h-[90vh]">
      {/* Admin Title / Notification bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-white/5">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-gold-500 font-bold block">Executive Console</span>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight uppercase">Showroom Dashboard</h1>
        </div>

        {notification && (
          <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs px-4 py-2 rounded-xl flex items-center gap-1.5 animate-pulse">
            <CheckCircle2 className="w-4 h-4" /> {notification}
          </div>
        )}

        <button
          onClick={handleLogout}
          className="bg-white/5 hover:bg-red-500/10 hover:text-red-400 border border-white/5 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer transition-colors"
        >
          <LogOut className="w-4 h-4" /> Logout
        </button>
      </div>

      {/* Tab Selectors */}
      <div className="flex flex-wrap gap-2 border-b border-white/5 pb-4">
        {[
          { id: 'overview', label: 'Overview', icon: <LayoutDashboard className="w-3.5 h-3.5" /> },
          { id: 'products', label: 'Seat Covers', icon: <ShoppingBag className="w-3.5 h-3.5" /> },
          { id: 'inquiries', label: `Inquiries (${dbState.inquiries.filter(i => i.status === 'pending').length})`, icon: <MessageSquare className="w-3.5 h-3.5" /> },
          { id: 'offers', label: 'Promotions', icon: <BadgePercent className="w-3.5 h-3.5" /> },
          { id: 'videos', label: 'Video Hub', icon: <VideoIcon className="w-3.5 h-3.5" /> },
          { id: 'testimonials', label: 'Testimonials', icon: <Star className="w-3.5 h-3.5" /> },
          { id: 'faqs', label: 'FAQs', icon: <HelpCircle className="w-3.5 h-3.5" /> },
          { id: 'cms', label: 'CMS Manager', icon: <Settings className="w-3.5 h-3.5" /> },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveTab(tab.id);
              setEditingProduct(null);
              setEditingOffer(null);
              setEditingVideo(null);
              setEditingFAQ(null);
            }}
            className={`px-3 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === tab.id
                ? 'bg-gold-500 text-luxury-charcoal'
                : 'bg-white/5 text-gray-400 border border-white/5 hover:text-white'
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* --- TAB CONTENT OVERLAYS --- */}

      {/* 1. OVERVIEW STATS TAB */}
      {activeTab === 'overview' && (
        <div className="space-y-8 animate-fade-in">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-luxury-slate border border-white/5 p-6 rounded-2xl">
              <span className="text-[10px] text-gray-500 uppercase font-mono tracking-wider block">Bespoke Catalog Items</span>
              <span className="font-mono text-3xl font-bold text-white block mt-1">{totalProducts}</span>
            </div>
            <div className="bg-luxury-slate border border-white/5 p-6 rounded-2xl">
              <span className="text-[10px] text-gray-500 uppercase font-mono tracking-wider block">Customer Inquiries</span>
              <span className="font-mono text-3xl font-bold text-white block mt-1">{totalInquiries}</span>
            </div>
            <div className="bg-luxury-slate border border-white/5 p-6 rounded-2xl">
              <span className="text-[10px] text-gray-500 uppercase font-mono tracking-wider block">Active Coupon Codes</span>
              <span className="font-mono text-3xl font-bold text-white block mt-1">{totalOffers}</span>
            </div>
            <div className="bg-luxury-slate border border-white/5 p-6 rounded-2xl">
              <span className="text-[10px] text-gray-500 uppercase font-mono tracking-wider block">Video Walkthroughs</span>
              <span className="font-mono text-3xl font-bold text-white block mt-1">{totalVideos}</span>
            </div>
          </div>

          {/* Recent Inquiries List */}
          <div className="bg-luxury-slate border border-white/5 rounded-2xl p-6 space-y-4">
            <h3 className="font-display text-sm font-bold text-white uppercase tracking-wider">Latest Pending Inquiries</h3>
            <div className="divide-y divide-white/5">
              {dbState.inquiries.slice(0, 5).map((inq) => (
                <div key={inq.id} className="py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs">
                  <div>
                    <h4 className="font-bold text-white">{inq.name} ({inq.phone})</h4>
                    <p className="text-[11px] text-gray-400 mt-0.5">
                      Wants <span className="text-gold-400">{inq.materialInterest}</span> for <span className="text-white">{inq.vehicleBrand} {inq.vehicleModel} ({inq.vehicleYear})</span>
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                      inq.status === 'pending' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                    }`}>
                      {inq.status}
                    </span>
                    <button
                      onClick={() => setActiveTab('inquiries')}
                      className="text-gray-400 hover:text-white hover:underline text-[11px]"
                    >
                      Process &gt;
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 2. PRODUCT MANAGEMENT CRUD */}
      {activeTab === 'products' && (
        <div className="space-y-6 animate-fade-in">
          {editingProduct ? (
            /* Product Add/Edit Form */
            <form onSubmit={handleSaveProduct} className="bg-luxury-slate border border-white/10 rounded-2xl p-6 space-y-4 max-w-2xl">
              <h3 className="font-display text-sm font-bold text-white uppercase tracking-wider pb-2 border-b border-white/5">
                {editingProduct.id ? 'Edit Seat Cover Pattern' : 'Add New Seat Cover'}
              </h3>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] text-gray-400 block mb-1">Product Name</label>
                  <input
                    type="text"
                    value={editingProduct.name || ''}
                    onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value, slug: e.target.value.toLowerCase().replace(/ /g, '-') })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
                    required
                  />
                </div>
                <div>
                  <label className="text-[10px] text-gray-400 block mb-1">SKU Code</label>
                  <input
                    type="text"
                    placeholder="e.g. BEN-MON-01"
                    value={editingProduct.sku || ''}
                    onChange={(e) => setEditingProduct({ ...editingProduct, sku: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="text-[10px] text-gray-400 block mb-1">Brand Mapping</label>
                  <select
                    value={editingProduct.brand || 'Tesla'}
                    onChange={(e) => setEditingProduct({ ...editingProduct, brand: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
                  >
                    {dbState.brands.map(b => (
                      <option key={b.id} value={b.name} className="bg-luxury-slate text-white">{b.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-[10px] text-gray-400 block mb-1">Material Fabric</label>
                  <select
                    value={editingProduct.material || 'Nappa Leather'}
                    onChange={(e) => setEditingProduct({ ...editingProduct, material: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
                  >
                    {['Nappa Leather', 'PU Leather', 'Alcantara', 'Fabric'].map(m => (
                      <option key={m} value={m} className="bg-luxury-slate text-white">{m}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-[10px] text-gray-400 block mb-1">Pricing (MRP) *</label>
                  <input
                    type="number"
                    value={editingProduct.mrp || 0}
                    onChange={(e) => setEditingProduct({ ...editingProduct, mrp: Number(e.target.value) })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] text-gray-400 block mb-1">Offer Price (Optional Discount)</label>
                  <input
                    type="number"
                    value={editingProduct.offerPrice || ''}
                    onChange={(e) => setEditingProduct({ ...editingProduct, offerPrice: e.target.value ? Number(e.target.value) : undefined })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-gray-400 block mb-1">Category Series</label>
                  <select
                    value={editingProduct.category || 'Nappa Leather Series'}
                    onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
                  >
                    {dbState.categories.map(c => (
                      <option key={c.id} value={c.name} className="bg-luxury-slate text-white">{c.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] text-gray-400 block mb-1">Warranty Term</label>
                  <input
                    type="text"
                    placeholder="e.g. 5 Years"
                    value={editingProduct.warranty || ''}
                    onChange={(e) => setEditingProduct({ ...editingProduct, warranty: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-gray-400 block mb-1">Stock count</label>
                  <input
                    type="number"
                    value={editingProduct.stock || 0}
                    onChange={(e) => setEditingProduct({ ...editingProduct, stock: Number(e.target.value) })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="feat"
                    checked={editingProduct.featured || false}
                    onChange={(e) => setEditingProduct({ ...editingProduct, featured: e.target.checked })}
                    className="w-4 h-4 accent-gold-500 rounded cursor-pointer"
                  />
                  <label htmlFor="feat" className="text-xs text-gray-300 cursor-pointer">Feature on Homepage</label>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="trend"
                    checked={editingProduct.trending || false}
                    onChange={(e) => setEditingProduct({ ...editingProduct, trending: e.target.checked })}
                    className="w-4 h-4 accent-gold-500 rounded cursor-pointer"
                  />
                  <label htmlFor="trend" className="text-xs text-gray-300 cursor-pointer">Mark as Trending</label>
                </div>
              </div>

              <div>
                <label className="text-[10px] text-gray-400 block mb-1">Description Walkthrough</label>
                <textarea
                  rows={3}
                  value={editingProduct.description || ''}
                  onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white resize-none"
                  required
                ></textarea>
              </div>

              <div className="flex gap-3">
                <button
                  type="submit"
                  className="bg-gold-500 hover:bg-gold-600 text-luxury-charcoal font-bold uppercase tracking-wider py-2.5 px-6 rounded-xl text-xs transition-colors cursor-pointer"
                >
                  Save Seat Cover
                </button>
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className="bg-white/5 hover:bg-white/10 text-white font-bold uppercase tracking-wider py-2.5 px-6 rounded-xl text-xs transition-colors border border-white/5 cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            /* Products List table */
            <div className="space-y-4">
              <button
                onClick={() => setEditingProduct({ name: '', sku: '', brand: 'Tesla', material: 'Nappa Leather', mrp: 499, category: 'Nappa Leather Series', stock: 10, warranty: '5 Years', colors: ['Onyx Black', 'Saddle Brown'], status: 'active' })}
                className="bg-gold-500 hover:bg-gold-600 text-luxury-charcoal text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-xl flex items-center gap-1.5 cursor-pointer shadow-md shadow-gold-500/10"
              >
                <Plus className="w-4 h-4" /> Add Premium Seat Cover
              </button>

              <div className="bg-luxury-slate border border-white/5 rounded-2xl overflow-hidden">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-white/5 bg-white/5 text-gray-400">
                      <th className="p-3 font-mono uppercase tracking-wider">Product</th>
                      <th className="p-3 font-mono uppercase tracking-wider">SKU</th>
                      <th className="p-3 font-mono uppercase tracking-wider">Brand</th>
                      <th className="p-3 font-mono uppercase tracking-wider">Material</th>
                      <th className="p-3 font-mono uppercase tracking-wider">MRP / Offer</th>
                      <th className="p-3 font-mono uppercase tracking-wider text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {dbState.products.map((p) => (
                      <tr key={p.id} className="hover:bg-white/5">
                        <td className="p-3 font-semibold text-white">{p.name}</td>
                        <td className="p-3 font-mono">{p.sku}</td>
                        <td className="p-3 text-gold-400 uppercase font-bold">{p.brand}</td>
                        <td className="p-3 text-gray-300">{p.material}</td>
                        <td className="p-3 font-mono font-bold">
                          ${p.offerPrice || p.mrp} {p.offerPrice && <span className="text-[10px] text-gray-500 line-through">${p.mrp}</span>}
                        </td>
                        <td className="p-3 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => setEditingProduct(p)}
                              className="p-1.5 bg-white/5 hover:bg-gold-500 hover:text-luxury-charcoal text-gray-400 rounded-lg transition-colors cursor-pointer"
                              title="Edit product"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteProduct(p.id)}
                              className="p-1.5 bg-white/5 hover:bg-red-500/10 hover:text-red-400 text-gray-400 rounded-lg transition-colors cursor-pointer"
                              title="Delete product"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 3. INQUIRIES MANAGEMENT VIEW & RESPOND */}
      {activeTab === 'inquiries' && (
        <div className="space-y-6 animate-fade-in">
          <div className="bg-luxury-slate border border-white/5 rounded-2xl overflow-hidden">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-white/5 bg-white/5 text-gray-400">
                  <th className="p-3 font-mono uppercase tracking-wider">Inquirer</th>
                  <th className="p-3 font-mono uppercase tracking-wider">Contact Coordinates</th>
                  <th className="p-3 font-mono uppercase tracking-wider">Vehicle specifications</th>
                  <th className="p-3 font-mono uppercase tracking-wider">Requirements message</th>
                  <th className="p-3 font-mono uppercase tracking-wider">Status State</th>
                  <th className="p-3 font-mono uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {dbState.inquiries.map((inq) => (
                  <tr key={inq.id} className="hover:bg-white/5">
                    <td className="p-3 font-semibold text-white">{inq.name}</td>
                    <td className="p-3 space-y-0.5">
                      <p className="font-mono text-gray-300">{inq.phone}</p>
                      <p className="text-gray-500 font-mono text-[10px]">{inq.email}</p>
                    </td>
                    <td className="p-3">
                      <span className="font-bold text-gold-400 uppercase">{inq.vehicleBrand}</span> • {inq.vehicleModel} ({inq.vehicleYear})
                    </td>
                    <td className="p-3 text-gray-400 max-w-xs truncate" title={inq.message}>
                      {inq.message}
                    </td>
                    <td className="p-3">
                      <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                        inq.status === 'pending'
                          ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                          : inq.status === 'contacted'
                          ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                          : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                      }`}>
                        {inq.status}
                      </span>
                    </td>
                    <td className="p-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {inq.status === 'pending' && (
                          <button
                            onClick={() => handleUpdateInquiryStatus(inq.id, 'contacted')}
                            className="bg-blue-500/15 hover:bg-blue-500 text-blue-400 hover:text-white px-2 py-1 rounded text-[10px] font-bold uppercase transition-all cursor-pointer"
                          >
                            Mark Contacted
                          </button>
                        )}
                        {inq.status !== 'completed' && (
                          <button
                            onClick={() => handleUpdateInquiryStatus(inq.id, 'completed')}
                            className="bg-emerald-500/15 hover:bg-emerald-500 text-emerald-400 hover:text-white px-2 py-1 rounded text-[10px] font-bold uppercase transition-all cursor-pointer"
                          >
                            Close Lead
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 4. OFFERS AND PROMOTIONS */}
      {activeTab === 'offers' && (
        <div className="space-y-6 animate-fade-in">
          {editingOffer ? (
            <form onSubmit={handleSaveOffer} className="bg-luxury-slate border border-white/10 rounded-2xl p-6 space-y-4 max-w-xl">
              <h3 className="font-display text-sm font-bold text-white uppercase tracking-wider pb-2 border-b border-white/5">
                Configure Special Offer Campaign
              </h3>
              <div className="space-y-1">
                <label className="text-[10px] text-gray-400 block mb-1">Offer Title</label>
                <input
                  type="text"
                  value={editingOffer.title || ''}
                  onChange={(e) => setEditingOffer({ ...editingOffer, title: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] text-gray-400 block mb-1">Coupon Promo Code</label>
                  <input
                    type="text"
                    value={editingOffer.couponCode || ''}
                    onChange={(e) => setEditingOffer({ ...editingOffer, couponCode: e.target.value.toUpperCase() })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white font-mono font-bold"
                    required
                  />
                </div>
                <div>
                  <label className="text-[10px] text-gray-400 block mb-1">Flat Discount (%)</label>
                  <input
                    type="number"
                    value={editingOffer.discountValue || 15}
                    onChange={(e) => setEditingOffer({ ...editingOffer, discountValue: Number(e.target.value) })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white font-mono"
                    required
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] text-gray-400 block mb-1">Expiry Date</label>
                  <input
                    type="date"
                    value={editingOffer.expiryDate || '2026-08-31'}
                    onChange={(e) => setEditingOffer({ ...editingOffer, expiryDate: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-gray-400 block mb-1">Banner Image URL</label>
                  <input
                    type="text"
                    value={editingOffer.bannerUrl || ''}
                    onChange={(e) => setEditingOffer({ ...editingOffer, bannerUrl: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="act"
                  checked={editingOffer.active || false}
                  onChange={(e) => setEditingOffer({ ...editingOffer, active: e.target.checked })}
                  className="w-4 h-4 accent-gold-500 rounded cursor-pointer"
                />
                <label htmlFor="act" className="text-xs text-gray-300 cursor-pointer">Set active on site</label>
              </div>
              <div className="flex gap-3">
                <button type="submit" className="bg-gold-500 text-luxury-charcoal px-5 py-2 rounded-xl text-xs font-bold uppercase cursor-pointer">Save Campaign</button>
                <button type="button" onClick={() => setEditingOffer(null)} className="border border-white/5 text-white px-5 py-2 rounded-xl text-xs font-bold uppercase cursor-pointer">Cancel</button>
              </div>
            </form>
          ) : (
            <div className="space-y-4">
              <button
                onClick={() => setEditingOffer({ title: '', couponCode: 'NEWLAUNCH', discountValue: 10, expiryDate: '2026-09-01', active: true, bannerUrl: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=1200&auto=format&fit=crop', displayLocation: 'offers_page', discountType: 'percentage' })}
                className="bg-gold-500 hover:bg-gold-600 text-luxury-charcoal text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-xl flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Add Special Offer Campaign
              </button>
              <div className="bg-luxury-slate border border-white/5 rounded-2xl overflow-hidden">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-white/5 bg-white/5 text-gray-400">
                      <th className="p-3 font-mono uppercase tracking-wider">Campaign Title</th>
                      <th className="p-3 font-mono uppercase tracking-wider">Coupon Code</th>
                      <th className="p-3 font-mono uppercase tracking-wider">Discount</th>
                      <th className="p-3 font-mono uppercase tracking-wider">Expiry</th>
                      <th className="p-3 font-mono uppercase tracking-wider text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {dbState.offers.map((off) => (
                      <tr key={off.id}>
                        <td className="p-3 font-semibold text-white">{off.title}</td>
                        <td className="p-3 font-mono font-bold text-gold-400">{off.couponCode}</td>
                        <td className="p-3 font-mono">{off.discountValue}% Off</td>
                        <td className="p-3">{off.expiryDate}</td>
                        <td className="p-3 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button onClick={() => setEditingOffer(off)} className="p-1.5 bg-white/5 hover:bg-gold-500 rounded"><Edit className="w-4 h-4" /></button>
                            <button onClick={() => handleDeleteOffer(off.id)} className="p-1.5 bg-white/5 hover:bg-red-500/10 text-red-400 rounded"><Trash2 className="w-4 h-4" /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 5. VIDEOS MANAGEMENT */}
      {activeTab === 'videos' && (
        <div className="space-y-6 animate-fade-in">
          {editingVideo ? (
            <form onSubmit={handleSaveVideo} className="bg-luxury-slate border border-white/10 rounded-2xl p-6 space-y-4 max-w-xl">
              <h3 className="font-display text-sm font-bold text-white uppercase tracking-wider pb-2 border-b border-white/5">Configure Media Clip</h3>
              <div className="space-y-1">
                <label className="text-[10px] text-gray-400 block mb-1">Video Title</label>
                <input
                  type="text"
                  value={editingVideo.title || ''}
                  onChange={(e) => setEditingVideo({ ...editingVideo, title: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] text-gray-400 block mb-1">Embedded video URL</label>
                  <input
                    type="text"
                    value={editingVideo.videoUrl || ''}
                    onChange={(e) => setEditingVideo({ ...editingVideo, videoUrl: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
                    required
                  />
                </div>
                <div>
                  <label className="text-[10px] text-gray-400 block mb-1">Duration Ticker</label>
                  <input
                    type="text"
                    placeholder="e.g. 5:20"
                    value={editingVideo.duration || ''}
                    onChange={(e) => setEditingVideo({ ...editingVideo, duration: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white font-mono"
                    required
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] text-gray-400 block mb-1">Category type</label>
                  <select
                    value={editingVideo.category || 'installation'}
                    onChange={(e) => setEditingVideo({ ...editingVideo, category: e.target.value as any })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
                  >
                    <option value="installation" className="bg-luxury-slate text-white">Installation</option>
                    <option value="review" className="bg-luxury-slate text-white">Customer Review</option>
                    <option value="demo" className="bg-luxury-slate text-white">Product Demo</option>
                    <option value="tour" className="bg-luxury-slate text-white">Factory Tour</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] text-gray-400 block mb-1">Poster Thumbnail URL</label>
                  <input
                    type="text"
                    value={editingVideo.thumbnailUrl || ''}
                    onChange={(e) => setEditingVideo({ ...editingVideo, thumbnailUrl: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>
              </div>
              <div className="flex gap-3">
                <button type="submit" className="bg-gold-500 text-luxury-charcoal px-5 py-2 rounded-xl text-xs font-bold uppercase cursor-pointer">Save Video Clip</button>
                <button type="button" onClick={() => setEditingVideo(null)} className="border border-white/5 text-white px-5 py-2 rounded-xl text-xs font-bold uppercase cursor-pointer">Cancel</button>
              </div>
            </form>
          ) : (
            <div className="space-y-4">
              <button
                onClick={() => setEditingVideo({ title: '', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', duration: '4:15', category: 'installation', featuredOnHome: true, thumbnailUrl: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=800&auto=format&fit=crop' })}
                className="bg-gold-500 hover:bg-gold-600 text-luxury-charcoal text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-xl flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Add Walkthrough Video
              </button>
              <div className="bg-luxury-slate border border-white/5 rounded-2xl overflow-hidden">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-white/5 bg-white/5 text-gray-400">
                      <th className="p-3 font-mono uppercase tracking-wider">Video Title</th>
                      <th className="p-3 font-mono uppercase tracking-wider">Category</th>
                      <th className="p-3 font-mono uppercase tracking-wider">Duration</th>
                      <th className="p-3 font-mono uppercase tracking-wider text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {dbState.videos.map((vid) => (
                      <tr key={vid.id}>
                        <td className="p-3 font-semibold text-white">{vid.title}</td>
                        <td className="p-3 uppercase text-[10px] tracking-wider text-gold-400 font-mono">{vid.category}</td>
                        <td className="p-3 font-mono">{vid.duration}</td>
                        <td className="p-3 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button onClick={() => setEditingVideo(vid)} className="p-1.5 bg-white/5 hover:bg-gold-500 rounded"><Edit className="w-4 h-4" /></button>
                            <button onClick={() => handleDeleteVideo(vid.id)} className="p-1.5 bg-white/5 hover:bg-red-500/10 text-red-400 rounded"><Trash2 className="w-4 h-4" /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 6. TESTIMONIALS MANAGER */}
      {activeTab === 'testimonials' && (
        <div className="space-y-6 animate-fade-in">
          <div className="bg-luxury-slate border border-white/5 rounded-2xl overflow-hidden">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-white/5 bg-white/5 text-gray-400">
                  <th className="p-3 font-mono uppercase tracking-wider">Customer Name</th>
                  <th className="p-3 font-mono uppercase tracking-wider">Vehicle Mapped</th>
                  <th className="p-3 font-mono uppercase tracking-wider">Rating Score</th>
                  <th className="p-3 font-mono uppercase tracking-wider">Testimonial Comment</th>
                  <th className="p-3 font-mono uppercase tracking-wider">Approved Status</th>
                  <th className="p-3 font-mono uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {dbState.testimonials.map((t) => (
                  <tr key={t.id}>
                    <td className="p-3 font-semibold text-white">{t.customerName}</td>
                    <td className="p-3 text-gold-400 uppercase font-mono">{t.vehicle}</td>
                    <td className="p-3 font-mono">{t.rating} Stars</td>
                    <td className="p-3 text-gray-400 italic max-w-sm truncate" title={t.comment}>"{t.comment}"</td>
                    <td className="p-3">
                      <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                        t.approved ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'
                      }`}>
                        {t.approved ? 'Approved' : 'Pending Approval'}
                      </span>
                    </td>
                    <td className="p-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {t.approved ? (
                          <button onClick={() => handleToggleTestimonialApprove(t.id, false)} className="bg-red-500/15 text-red-400 px-2 py-1 rounded text-[10px] font-bold uppercase transition-all cursor-pointer">Revoke</button>
                        ) : (
                          <button onClick={() => handleToggleTestimonialApprove(t.id, true)} className="bg-emerald-500/15 text-emerald-400 px-2 py-1 rounded text-[10px] font-bold uppercase transition-all cursor-pointer">Approve</button>
                        )}
                        <button onClick={() => handleDeleteTestimonial(t.id)} className="p-1.5 bg-white/5 text-gray-400 hover:text-white rounded"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 7. FAQS MANAGER */}
      {activeTab === 'faqs' && (
        <div className="space-y-6 animate-fade-in">
          {editingFAQ ? (
            <form onSubmit={handleSaveFAQ} className="bg-luxury-slate border border-white/10 rounded-2xl p-6 space-y-4 max-w-xl">
              <h3 className="font-display text-sm font-bold text-white uppercase tracking-wider pb-2 border-b border-white/5">Configure FAQ</h3>
              <div className="space-y-1">
                <label className="text-[10px] text-gray-400 block mb-1">Frequently Question</label>
                <input
                  type="text"
                  value={editingFAQ.question || ''}
                  onChange={(e) => setEditingFAQ({ ...editingFAQ, question: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
                  required
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] text-gray-400 block mb-1">Answer explanation</label>
                <textarea
                  rows={4}
                  value={editingFAQ.answer || ''}
                  onChange={(e) => setEditingFAQ({ ...editingFAQ, answer: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white resize-none"
                  required
                ></textarea>
              </div>
              <div className="flex gap-3">
                <button type="submit" className="bg-gold-500 text-luxury-charcoal px-5 py-2 rounded-xl text-xs font-bold uppercase cursor-pointer">Save FAQ</button>
                <button type="button" onClick={() => setEditingFAQ(null)} className="border border-white/5 text-white px-5 py-2 rounded-xl text-xs font-bold uppercase cursor-pointer">Cancel</button>
              </div>
            </form>
          ) : (
            <div className="space-y-4">
              <button
                onClick={() => setEditingFAQ({ question: '', answer: '', sortOrder: 5 })}
                className="bg-gold-500 hover:bg-gold-600 text-luxury-charcoal text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-xl flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Add FAQ Accordion
              </button>
              <div className="bg-luxury-slate border border-white/5 rounded-2xl overflow-hidden">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-white/5 bg-white/5 text-gray-400">
                      <th className="p-3 font-mono uppercase tracking-wider">Question Accordion</th>
                      <th className="p-3 font-mono uppercase tracking-wider">Answer Detail Preview</th>
                      <th className="p-3 font-mono uppercase tracking-wider text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {dbState.faqs.map((faq) => (
                      <tr key={faq.id}>
                        <td className="p-3 font-semibold text-white max-w-xs truncate">{faq.question}</td>
                        <td className="p-3 text-gray-400 max-w-sm truncate">{faq.answer}</td>
                        <td className="p-3 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button onClick={() => setEditingFAQ(faq)} className="p-1.5 bg-white/5 hover:bg-gold-500 rounded"><Edit className="w-4 h-4" /></button>
                            <button onClick={() => handleDeleteFAQ(faq.id)} className="p-1.5 bg-white/5 hover:bg-red-500/10 text-red-400 rounded"><Trash2 className="w-4 h-4" /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 8. CMS CONFIG EDITOR */}
      {activeTab === 'cms' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fade-in">
          {/* Homepage settings */}
          <div className="bg-luxury-slate border border-white/5 rounded-2xl p-6 space-y-4 h-fit">
            <h3 className="font-display text-sm font-bold text-white uppercase tracking-wider pb-2 border-b border-white/5 flex items-center justify-between">
              <span>Homepage CMS Layout</span>
              <button onClick={handleSaveHomepageCMS} className="bg-gold-500 hover:bg-gold-600 text-luxury-charcoal text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer">
                <Save className="w-3.5 h-3.5" /> Save Changes
              </button>
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className="text-[10px] text-gray-500 block mb-1 font-mono uppercase">Hero Screen Title</label>
                <input
                  type="text"
                  value={cmsHomepage.heroTitle}
                  onChange={(e) => setCmsHomepage({ ...cmsHomepage, heroTitle: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white"
                />
              </div>

              <div>
                <label className="text-[10px] text-gray-500 block mb-1 font-mono uppercase">Hero Subtitle Summary</label>
                <textarea
                  rows={3}
                  value={cmsHomepage.heroSubtitle}
                  onChange={(e) => setCmsHomepage({ ...cmsHomepage, heroSubtitle: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white resize-none"
                ></textarea>
              </div>

              <div>
                <label className="text-[10px] text-gray-500 block mb-1 font-mono uppercase">Hero Action Button Label</label>
                <input
                  type="text"
                  value={cmsHomepage.heroButtonText}
                  onChange={(e) => setCmsHomepage({ ...cmsHomepage, heroButtonText: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
