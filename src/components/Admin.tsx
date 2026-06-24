import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Product, Order, CategoryType, OrderStatus } from '../types';
import { Plus, Edit2, Trash2, Check, Sliders, ShoppingBag, DollarSign, Package, MapPin, ChevronRight, AlertCircle, RefreshCw } from 'lucide-react';

export const Admin: React.FC = () => {
  const { products, orders, addProduct, updateProduct, deleteProduct, updateOrderStatus, setActivePage } = useApp();

  // Active Admin Tabs: 'products' | 'orders'
  const [activeTab, setActiveTab] = useState<'products' | 'orders'>('products');

  // Product Editor Form State
  const [editorMode, setEditorMode] = useState<'add' | 'edit' | 'closed'>('closed');
  const [editingProductId, setEditingProductId] = useState<string | null>(null);

  // Editor Inputs
  const [name, setName] = useState('');
  const [price, setPrice] = useState<number>(50);
  const [originalPrice, setOriginalPrice] = useState<number>(75);
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [category, setCategory] = useState<CategoryType>('Men');
  const [brand, setBrand] = useState('');
  const [stock, setStock] = useState<number>(10);
  const [sizes, setSizes] = useState<string>('S, M, L, XL');
  const [colors, setColors] = useState<string>('Off-White, Deep Charcoal, Acid Yellow');
  const [deliveryEtaMinutes, setDeliveryEtaMinutes] = useState<number>(20);

  // Stats calculation
  const totalSales = orders.reduce((acc, o) => acc + o.totalAmount, 0);
  const pendingOrders = orders.filter(o => o.status !== 'Delivered').length;

  const handleOpenAdd = () => {
    setEditorMode('add');
    setEditingProductId(null);
    setName('');
    setPrice(50);
    setOriginalPrice(75);
    setDescription('Premium custom fabrication featuring heavyweight cotton, specialized construction, and tailored relaxed fit designed for Gen-Z style rotations.');
    setImage('https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=600&auto=format&fit=crop');
    setCategory('Men');
    setBrand('Custom Lab');
    setStock(15);
    setSizes('S, M, L, XL');
    setColors('Off-White, Deep Charcoal, Midnight Blue');
    setDeliveryEtaMinutes(20);
  };

  const handleOpenEdit = (product: Product) => {
    setEditorMode('edit');
    setEditingProductId(product.id);
    setName(product.name);
    setPrice(product.price);
    setOriginalPrice(product.originalPrice || product.price);
    setDescription(product.description);
    setImage(product.image);
    setCategory(product.category);
    setBrand(product.brand);
    setStock(product.stock);
    setSizes(product.sizes.join(', '));
    setColors(product.colors.join(', '));
    setDeliveryEtaMinutes(product.deliveryEtaMinutes);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !brand || !image || !description) {
      alert('All core details are required.');
      return;
    }

    const sizeArray = sizes.split(',').map(s => s.trim()).filter(Boolean);
    const colorArray = colors.split(',').map(c => c.trim()).filter(Boolean);

    if (editorMode === 'add') {
      const newProduct: Product = {
        id: `prod-${Date.now()}`,
        name,
        price,
        originalPrice,
        description,
        image,
        category,
        brand,
        rating: 5.0,
        reviewsCount: 1,
        stock,
        sizes: sizeArray,
        colors: colorArray,
        deliveryEtaMinutes,
        isTrending: true
      };
      addProduct(newProduct);
    } else if (editorMode === 'edit' && editingProductId) {
      const existing = products.find(p => p.id === editingProductId);
      if (!existing) return;

      const updated: Product = {
        ...existing,
        name,
        price,
        originalPrice,
        description,
        image,
        category,
        brand,
        stock,
        sizes: sizeArray,
        colors: colorArray,
        deliveryEtaMinutes
      };
      updateProduct(updated);
    }

    setEditorMode('closed');
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you absolutely sure you want to drop this item?')) {
      deleteProduct(id);
    }
  };

  const handleStatusCycle = (orderId: string, currentStatus: OrderStatus) => {
    const statusCycle: Record<OrderStatus, OrderStatus> = {
      'Received': 'Packed',
      'Packed': 'Out for Delivery',
      'Out for Delivery': 'Delivered',
      'Delivered': 'Received' // wraps back for testing
    };
    updateOrderStatus(orderId, statusCycle[currentStatus]);
  };

  return (
    <div id="admin_view" className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 pb-24 text-white animate-fade-in">
      
      {/* Admin Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 border-b border-zinc-800 pb-5 gap-4">
        <div>
          <span className="text-[9px] font-black tracking-widest text-bento-accent uppercase">Administrative Terminal</span>
          <h1 className="text-2xl font-black uppercase tracking-tight text-white mt-1 italic">NEXKART Dispatch Control</h1>
        </div>

        {/* Action button */}
        <button
          id="admin_return_shop"
          onClick={() => setActivePage('home')}
          className="rounded-full bg-zinc-900 hover:bg-zinc-800 text-[10px] font-black uppercase tracking-widest text-zinc-300 px-6 py-3 transition-all border border-zinc-800 cursor-pointer"
        >
          Return to Marketplace
        </button>
      </div>

      {/* Stats row */}
      <div className="grid gap-4 sm:grid-cols-4 mb-8">
        
        <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-5 shadow-lg">
          <p className="text-[9px] font-black text-zinc-500 uppercase tracking-widest">Total Simulated Sales</p>
          <div className="flex items-center space-x-1 mt-1.5">
            <DollarSign className="h-5 w-5 text-bento-accent" />
            <span className="text-2xl font-black text-white">${totalSales}</span>
          </div>
        </div>

        <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-5 shadow-lg">
          <p className="text-[9px] font-black text-zinc-500 uppercase tracking-widest">Active Deliveries</p>
          <div className="flex items-center space-x-1.5 mt-1.5">
            <Package className="h-5 w-5 text-bento-accent" />
            <span className="text-2xl font-black text-white">{pendingOrders}</span>
          </div>
        </div>

        <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-5 shadow-lg">
          <p className="text-[9px] font-black text-zinc-500 uppercase tracking-widest">Available SKUs</p>
          <div className="flex items-center space-x-1.5 mt-1.5">
            <Sliders className="h-5 w-5 text-zinc-400" />
            <span className="text-2xl font-black text-white">{products.length} Products</span>
          </div>
        </div>

        <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-5 shadow-lg">
          <p className="text-[9px] font-black text-zinc-500 uppercase tracking-widest">Rider Speed protocol</p>
          <p className="text-xs font-black text-bento-accent mt-2 uppercase tracking-wide">⚡ Dispatching Active</p>
        </div>

      </div>

      {/* Tabs */}
      <div className="flex border-b border-zinc-855 mb-6">
        <button
          id="admin_tab_products"
          onClick={() => { setActiveTab('products'); setEditorMode('closed'); }}
          className={`px-6 py-3.5 text-xs font-black tracking-widest uppercase border-b-2 transition-all cursor-pointer ${
            activeTab === 'products' ? 'border-bento-accent text-bento-accent' : 'border-transparent text-zinc-500 hover:text-white'
          }`}
        >
          Product Catalog ({products.length})
        </button>
        <button
          id="admin_tab_orders"
          onClick={() => { setActiveTab('orders'); setEditorMode('closed'); }}
          className={`px-6 py-3.5 text-xs font-black tracking-widest uppercase border-b-2 transition-all cursor-pointer ${
            activeTab === 'orders' ? 'border-bento-accent text-bento-accent' : 'border-transparent text-zinc-500 hover:text-white'
          }`}
        >
          Customer Orders ({orders.length})
        </button>
      </div>

      {/* TAB 1: PRODUCT CATALOG MANAGER */}
      {activeTab === 'products' && (
        <div id="catalog_manager_panel">
          {editorMode === 'closed' ? (
            <>
              {/* Toolbar */}
              <div className="flex justify-between items-center mb-5">
                <h3 className="font-black text-xs uppercase tracking-widest text-zinc-400">Available SKUs</h3>
                <button
                  id="admin_add_product_trigger"
                  onClick={handleOpenAdd}
                  className="flex items-center space-x-1.5 rounded-full bg-bento-accent hover:bg-white px-5 py-2.5 text-xs font-black uppercase tracking-widest text-black transition-all cursor-pointer shadow-[0_0_15px_rgba(209,255,0,0.2)]"
                >
                  <Plus className="h-4 w-4 stroke-[3px]" />
                  <span>Register SKU</span>
                </button>
              </div>

              {/* Grid of products for editing */}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {products.map(product => (
                  <div 
                    id={`admin_sku_card_${product.id}`}
                    key={product.id} 
                    className="rounded-3xl border border-zinc-800 bg-zinc-900 p-4 flex justify-between items-start shadow-md hover:border-zinc-700 transition-all"
                  >
                    <div className="flex space-x-3.5">
                      <img src={product.image} className="h-16 w-16 rounded-2xl object-cover border border-zinc-800" alt={product.name} />
                      <div>
                        <span className="text-[9px] font-black text-bento-accent uppercase tracking-widest">{product.brand}</span>
                        <h4 className="text-xs font-black text-white line-clamp-1 mt-0.5">{product.name}</h4>
                        <div className="flex items-center space-x-2 mt-1">
                          <span className="text-xs font-black text-white">${product.price}</span>
                          <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Stock: {product.stock}</span>
                        </div>
                        <span className="inline-block mt-2 bg-zinc-950 border border-zinc-800 text-zinc-400 text-[8px] px-2 py-0.5 rounded-md uppercase font-black tracking-widest">
                          {product.category}
                        </span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col space-y-2">
                      <button
                        id={`admin_edit_btn_${product.id}`}
                        onClick={() => handleOpenEdit(product)}
                        className="p-2.5 rounded-xl bg-zinc-950 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-all border border-zinc-800 cursor-pointer"
                        title="Edit Drop"
                      >
                        <Edit2 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        id={`admin_del_btn_${product.id}`}
                        onClick={() => handleDelete(product.id)}
                        className="p-2.5 rounded-xl bg-zinc-950 hover:bg-red-950/40 text-zinc-500 hover:text-red-400 transition-all border border-zinc-800 cursor-pointer"
                        title="Delete Drop"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            /* EDITOR FORM PANEL (ADD / EDIT) */
            <form onSubmit={handleSaveProduct} className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6 max-w-2xl mx-auto space-y-4 shadow-xl">
              <h3 className="font-black text-sm uppercase tracking-widest text-white italic border-b border-zinc-800 pb-3 mb-4">
                {editorMode === 'add' ? 'Register New Fashion Drop' : 'Edit Registered SKU'}
              </h3>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-[9px] font-black uppercase tracking-widest text-zinc-500 mb-1.5">Product Title</label>
                  <input 
                    id="editor_input_name"
                    type="text" 
                    value={name} 
                    onChange={e => setName(e.target.value)} 
                    placeholder="e.g. AeroStride Pro Sneakers"
                    className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3.5 py-3 text-xs text-white focus:outline-none focus:border-bento-accent transition-colors font-medium"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-black uppercase tracking-widest text-zinc-500 mb-1.5">Brand</label>
                  <input 
                    id="editor_input_brand"
                    type="text" 
                    value={brand} 
                    onChange={e => setBrand(e.target.value)} 
                    placeholder="e.g. Lumiere"
                    className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3.5 py-3 text-xs text-white focus:outline-none focus:border-bento-accent transition-colors font-medium"
                    required
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-[9px] font-black uppercase tracking-widest text-zinc-500 mb-1.5">Category</label>
                  <select 
                    id="editor_select_category"
                    value={category} 
                    onChange={e => setCategory(e.target.value as CategoryType)} 
                    className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3.5 py-3 text-xs text-white focus:outline-none focus:border-bento-accent transition-colors font-bold cursor-pointer"
                  >
                    <option value="Men">Men</option>
                    <option value="Women">Women</option>
                    <option value="Sneakers">Sneakers</option>
                    <option value="Accessories">Accessories</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[9px] font-black uppercase tracking-widest text-zinc-500 mb-1.5">Price ($)</label>
                  <input 
                    id="editor_input_price"
                    type="number" 
                    value={price} 
                    onChange={e => setPrice(Number(e.target.value))} 
                    className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3.5 py-3 text-xs text-white focus:outline-none focus:border-bento-accent transition-colors font-medium"
                    required
                    min={1}
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-black uppercase tracking-widest text-zinc-500 mb-1.5">Original Price (Sales comparison)</label>
                  <input 
                    id="editor_input_orig_price"
                    type="number" 
                    value={originalPrice} 
                    onChange={e => setOriginalPrice(Number(e.target.value))} 
                    className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3.5 py-3 text-xs text-white focus:outline-none focus:border-bento-accent transition-colors font-medium"
                    required
                    min={1}
                  />
                </div>
              </div>

              <div>
                <label className="block text-[9px] font-black uppercase tracking-widest text-zinc-500 mb-1.5">Story Description</label>
                <textarea 
                  id="editor_input_description"
                  value={description} 
                  onChange={e => setDescription(e.target.value)} 
                  rows={3}
                  className="w-full rounded-xl bg-zinc-950 border border-zinc-800 p-3.5 text-xs text-white focus:outline-none focus:border-bento-accent transition-colors font-medium"
                  required
                />
              </div>

              <div>
                <label className="block text-[9px] font-black uppercase tracking-widest text-zinc-500 mb-1.5">Image URL coordinate</label>
                <input 
                  id="editor_input_image"
                  type="text" 
                  value={image} 
                  onChange={e => setImage(e.target.value)} 
                  placeholder="Paste Unsplash or static image link"
                  className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3.5 py-3 text-xs text-white focus:outline-none focus:border-bento-accent transition-colors font-medium"
                  required
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-[9px] font-black uppercase tracking-widest text-zinc-500 mb-1.5">Stock Level</label>
                  <input 
                    id="editor_input_stock"
                    type="number" 
                    value={stock} 
                    onChange={e => setStock(Number(e.target.value))} 
                    className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3.5 py-3 text-xs text-white focus:outline-none focus:border-bento-accent transition-colors font-medium"
                    required
                    min={0}
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-black uppercase tracking-widest text-zinc-500 mb-1.5">Delivery Speed (Mins)</label>
                  <input 
                    id="editor_input_eta"
                    type="number" 
                    value={deliveryEtaMinutes} 
                    onChange={e => setDeliveryEtaMinutes(Number(e.target.value))} 
                    className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3.5 py-3 text-xs text-white focus:outline-none focus:border-bento-accent transition-colors font-medium"
                    required
                    min={1}
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-black uppercase tracking-widest text-zinc-500 mb-1.5">Sizes (Comma separated)</label>
                  <input 
                    id="editor_input_sizes"
                    type="text" 
                    value={sizes} 
                    onChange={e => setSizes(e.target.value)} 
                    className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3.5 py-3 text-xs text-white focus:outline-none focus:border-bento-accent transition-colors font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[9px] font-black uppercase tracking-widest text-zinc-500 mb-1.5">Colors (Comma separated)</label>
                <input 
                  id="editor_input_colors"
                  type="text" 
                  value={colors} 
                  onChange={e => setColors(e.target.value)} 
                  className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3.5 py-3 text-xs text-white focus:outline-none focus:border-bento-accent transition-colors font-medium"
                />
              </div>

              {/* Action buttons */}
              <div className="flex gap-3 pt-4 border-t border-zinc-800 justify-end">
                <button
                  id="editor_cancel_btn"
                  type="button"
                  onClick={() => setEditorMode('closed')}
                  className="rounded-full border border-zinc-800 bg-transparent px-6 py-2.5 text-xs font-bold text-zinc-400 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  id="editor_save_btn"
                  type="submit"
                  className="rounded-full bg-bento-accent px-6 py-2.5 text-xs font-black uppercase text-black hover:bg-white transition-all cursor-pointer"
                >
                  {editorMode === 'add' ? 'Confirm Drop' : 'Apply Changes'}
                </button>
              </div>

            </form>
          )}
        </div>
      )}

      {/* TAB 2: CUSTOMER ORDERS LIST */}
      {activeTab === 'orders' && (
        <div id="orders_manager_panel" className="space-y-4">
          <h3 className="font-black text-xs uppercase tracking-widest text-zinc-400 mb-3">Live Dispatch Orders</h3>

          {orders.length === 0 ? (
            <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-12 text-center text-zinc-500">
              <AlertCircle className="h-8 w-8 mx-auto mb-3 text-zinc-600 animate-pulse" />
              <p className="text-sm font-black uppercase tracking-wider text-white">No simulated orders received yet.</p>
              <p className="text-xs text-zinc-500 mt-1 font-medium">Place an order as a buyer to populate this monitor.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((ord) => (
                <div 
                  id={`admin_order_card_${ord.id}`}
                  key={ord.id} 
                  className="rounded-3xl border border-zinc-800 bg-zinc-900 p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-md"
                >
                  {/* Order summary */}
                  <div className="space-y-2 max-w-md">
                    <div className="flex items-center space-x-2.5">
                      <span className="text-sm font-black text-white">#{ord.id}</span>
                      <span className={`text-[8px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider ${
                        ord.status === 'Delivered' 
                          ? 'bg-bento-accent/10 text-bento-accent border border-bento-accent/20' 
                          : ord.status === 'Out for Delivery'
                            ? 'bg-blue-950 text-blue-400 border border-blue-900'
                            : 'bg-yellow-950 text-yellow-400 border border-yellow-900'
                      }`}>
                        {ord.status}
                      </span>
                    </div>

                    <div className="text-xs text-zinc-400 space-y-1">
                      <p>
                        <strong className="text-zinc-500 font-black uppercase text-[9px] tracking-wider mr-1">Customer:</strong> {ord.address.name} ({ord.address.phone})
                      </p>
                      <p className="truncate">
                        <strong className="text-zinc-500 font-black uppercase text-[9px] tracking-wider mr-1">Destination:</strong> {ord.address.street}, {ord.address.city}
                      </p>
                      <p>
                        <strong className="text-zinc-500 font-black uppercase text-[9px] tracking-wider mr-1">Items:</strong>{' '}
                        {ord.items.map(i => `${i.product.name} (Size: ${i.selectedSize}, x${i.quantity})`).join(', ')}
                      </p>
                    </div>
                  </div>

                  {/* Pricing and Action controllers */}
                  <div className="flex items-center justify-between md:justify-end w-full md:w-auto gap-6 border-t md:border-t-0 pt-3 md:pt-0 border-zinc-800">
                    <div className="text-left md:text-right">
                      <p className="text-[9px] text-zinc-500 uppercase font-black tracking-widest">Invoice</p>
                      <p className="text-base font-black text-white">${ord.totalAmount}</p>
                      <p className="text-[9px] text-bento-accent font-bold uppercase tracking-wider mt-0.5">{ord.paymentMethod} protocol</p>
                    </div>

                    {/* Quick status cycle button */}
                    <button
                      id={`cycle_status_btn_${ord.id}`}
                      onClick={() => handleStatusCycle(ord.id, ord.status)}
                      className="flex items-center space-x-1.5 rounded-full bg-zinc-950 hover:bg-zinc-800 text-[9px] font-black tracking-widest uppercase text-white px-5 py-3 border border-zinc-800 cursor-pointer transition-all hover:border-bento-accent hover:text-bento-accent"
                    >
                      <RefreshCw className="h-3 w-3" />
                      <span>Next State</span>
                    </button>
                  </div>

                </div>
              ))}
            </div>
          )}
        </div>
      )}

    </div>
  );
};
