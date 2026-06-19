import React, { useState, useMemo, useEffect } from 'react';

// PRODUCTION GRADE DATASET WITH PREMIUM COVER ART
const INITIAL_BOOKS = [
  { id: 1, title: 'The Design of Everyday Things', author: 'Don Norman', category: 'Design', price: 14.99, rating: 4.8, stock: 12, pages: 368, year: 2013, isbn: '978-0465050659', color: 'from-amber-500 to-orange-600' },
  { id: 2, title: 'Clean Code', author: 'Robert C. Martin', category: 'Development', price: 29.99, rating: 4.9, stock: 5, pages: 464, year: 2008, isbn: '978-0132350884', color: 'from-blue-600 to-cyan-600' },
  { id: 3, title: 'Zero to One', author: 'Peter Thiel', category: 'Business', price: 12.50, rating: 4.6, stock: 22, pages: 224, year: 2014, isbn: '978-0804139298', color: 'from-gray-700 to-slate-900' },
  { id: 4, title: 'Atomic Habits', author: 'James Clear', category: 'Self-Help', price: 16.00, rating: 5.0, stock: 45, pages: 320, year: 2018, isbn: '978-0735211292', color: 'from-emerald-500 to-teal-700' },
  { id: 5, title: 'Don\'t Make Me Think', author: 'Steve Krug', category: 'Design', price: 22.95, rating: 4.7, stock: 8, pages: 216, year: 2014, isbn: '978-0321965516', color: 'from-rose-500 to-red-600' },
  { id: 6, title: 'You Don\'t Know JS', author: 'Kyle Simpson', category: 'Development', price: 18.50, rating: 4.8, stock: 14, pages: 170, year: 2015, isbn: '978-1491904244', color: 'from-yellow-400 to-amber-500' }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('discover');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('title');
  
  const [books, setBooks] = useState(INITIAL_BOOKS);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isThemeDark, setIsThemeDark] = useState(true); 
  const [isLoading, setIsLoading] = useState(false);
  const [activeToast, setActiveToast] = useState(null);
  const [selectedPreviewBook, setSelectedPreviewBook] = useState(null);

  const [newBook, setNewBook] = useState({ title: '', author: '', category: 'Design', price: '', stock: '', pages: '', year: '', isbn: '' });

  const showToast = (message, type = 'success') => {
    setActiveToast({ message, type });
  };

  useEffect(() => {
    if (activeToast) {
      const timer = setTimeout(() => setActiveToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [activeToast]);

  const processedBooks = useMemo(() => {
    let result = books.filter(book => {
      const matchText = book.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                        book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        book.isbn.includes(searchQuery);
      const matchCat = selectedCategory === 'All' || book.category === selectedCategory;
      return matchText && matchCat;
    });

    return [...result].sort((a, b) => {
      if (sortBy === 'price') return a.price - b.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return a.title.localeCompare(b.title);
    });
  }, [books, searchQuery, selectedCategory, sortBy]);

  const handleAddToBag = (book) => {
    setCart(prev => {
      const match = prev.find(item => item.id === book.id);
      if (match) return prev.map(item => item.id === book.id ? { ...item, quantity: item.quantity + 1 } : item);
      return [...prev, { ...book, quantity: 1 }];
    });
    showToast(`Added "${book.title}" to your order.`);
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;
    setIsLoading(true);
    
    setTimeout(() => {
      const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      const orderRecord = {
        id: `LN-${Math.floor(100000 + Math.random() * 900000)}`,
        date: new Date().toLocaleDateString(),
        items: [...cart],
        total: total.toFixed(2),
        status: 'Verified'
      };
      setOrders(prev => [orderRecord, ...prev]);
      setCart([]);
      setIsCartOpen(false);
      setIsLoading(false);
      setActiveTab('ledger');
      showToast('Transaction successfully updated onto the ledger.');
    }, 1000);
  };

  return (
    <div className={`min-h-screen flex flex-col font-sans antialiased transition-colors duration-300 ${isThemeDark ? 'bg-[#0b0f19] text-gray-100' : 'bg-gray-50 text-gray-900'}`}>
      
      {/* GLOBAL TOAST NOTIFICATION */}
      {activeToast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-blue-600 text-white px-5 py-3 rounded-xl shadow-2xl text-xs font-semibold">
          <div className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
          {activeToast.message}
        </div>
      )}

      {/* GLOBAL LOADER DISPLAY */}
      {isLoading && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center">
          <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl shadow-2xl flex flex-col items-center gap-3">
            <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
            <span className="text-xs font-bold text-gray-400 tracking-wider uppercase">Syncing Node Blocks...</span>
          </div>
        </div>
      )}

      {/* HEADER WITH BREATHING ROOM SPACING */}
      <header className={`sticky top-0 z-40 px-12 py-5 flex items-center justify-between border-b transition-colors ${isThemeDark ? 'bg-[#0b0f19]/80 border-gray-900' : 'bg-white/80 border-gray-100'} backdrop-blur-md`}>
        <div className="flex items-center gap-20">
          <span onClick={() => setActiveTab('discover')} className="text-xl font-black tracking-tight text-blue-500 cursor-pointer hover:opacity-90 transition-opacity">
            NeoLibrary
          </span>
          <nav className="hidden md:flex items-center gap-12 text-xs font-bold uppercase tracking-widest text-gray-400">
            <button onClick={() => setActiveTab('discover')} className={`transition-colors ${activeTab === 'discover' ? 'text-blue-500' : 'hover:text-blue-500'}`}>Discover</button>
            <button onClick={() => setActiveTab('catalog')} className={`transition-colors ${activeTab === 'catalog' ? 'text-blue-500' : 'hover:text-blue-500'}`}>Repository</button>
            <button onClick={() => setActiveTab('ledger')} className={`transition-colors ${activeTab === 'ledger' ? 'text-blue-500' : 'hover:text-blue-500'}`}>Ledger ({orders.length})</button>
            <button onClick={() => setActiveTab('admin')} className={`transition-colors ${activeTab === 'admin' ? 'text-blue-500' : 'hover:text-blue-500'}`}>Management</button>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsThemeDark(!isThemeDark)} 
            className={`p-2 rounded-xl border transition-all text-sm ${isThemeDark ? 'border-gray-800 bg-gray-900/60 text-amber-400 hover:bg-gray-900' : 'border-gray-200 bg-white text-gray-500 hover:bg-gray-50'}`}
          >
            {isThemeDark ? '☀️' : '🌙'}
          </button>
          
          <button onClick={() => setIsCartOpen(true)} className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 active:scale-95 shadow-lg shadow-blue-500/10">
            <span>Bag</span>
            <span className="bg-white/20 px-1.5 py-0.5 rounded text-[10px] font-mono font-bold">{cart.reduce((s, i) => s + i.quantity, 0)}</span>
          </button>
        </div>
      </header>

      {/* CORE VIEWPORT */}
      <main className="flex-1 max-w-5xl w-full mx-auto p-12 space-y-16">
        
        {/* VIEW 1: COVER PAGE (NOW COMPLETELY MINIMAL AND ELEGANT) */}
        {activeTab === 'discover' && (
          <div className="max-w-3xl space-y-6 py-20 animate-fade-in">
            <h1 className="text-5xl font-black tracking-tight leading-none sm:text-7xl max-w-2xl">
              Curating high-impact <span className="text-blue-500">technical literature.</span>
            </h1>
            <p className={`text-base leading-relaxed max-w-xl ${isThemeDark ? 'text-gray-400' : 'text-gray-500'}`}>
              An integrated single-page library platform designed to be perfectly clean and borderless. Experience information layouts that scale fluidly using natural separation and architectural whitespace.
            </p>
            <div className="pt-4">
              <button 
                onClick={() => setActiveTab('catalog')} 
                className="bg-blue-500 hover:bg-blue-600 text-white text-xs font-bold px-6 py-3.5 rounded-xl transition-all tracking-widest uppercase shadow-lg shadow-blue-500/20 active:scale-95"
              >
                Open Main Archive
              </button>
            </div>
          </div>
        )}

        {/* VIEW 2: REPOSITORY & COVER LAYOUT CARDS */}
        {activeTab === 'catalog' && (
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold tracking-tight">System Index</h1>
                <p className="text-gray-400 text-xs">Real-time repository query metrics</p>
              </div>

              <select 
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value)} 
                className={`text-xs font-bold border rounded-xl px-3 py-2 outline-none cursor-pointer transition-colors ${isThemeDark ? 'bg-[#121826] border-gray-800 text-gray-300 focus:border-blue-500' : 'bg-white border-gray-200 text-gray-600 focus:border-blue-500'}`}
              >
                <option value="title">Sort by Title</option>
                <option value="price">Sort by Price</option>
                <option value="rating">Sort by Performance</option>
              </select>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {['All', 'Design', 'Development', 'Business', 'Self-Help'].map(cat => (
                <button 
                  key={cat} 
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold tracking-wide transition-all ${selectedCategory === cat ? 'bg-blue-500 text-white shadow-md shadow-blue-500/10' : isThemeDark ? 'bg-[#121826] text-gray-400 hover:bg-[#1a2235]' : 'bg-white text-gray-500 hover:bg-gray-100'}`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <input 
              type="text" 
              placeholder="Query archive by asset title, contributor string, or tracking ISBN..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full text-sm border rounded-xl px-4 py-3 outline-none focus:ring-4 focus:ring-blue-500/5 transition-all placeholder-gray-500 ${isThemeDark ? 'bg-[#121826] border-gray-800/80 focus:border-blue-500 text-white' : 'bg-white border-gray-200 focus:border-blue-500'}`}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {processedBooks.map(book => (
                <div 
                  key={book.id} 
                  className={`rounded-2xl p-5 transition-all duration-300 flex gap-5 items-center hover:-translate-y-1 group ${isThemeDark ? 'bg-[#121826] hover:bg-[#161e30]' : 'bg-white shadow-xs hover:shadow-md'}`}
                >
                  {/* OVERLAY COVER ART OBJECT */}
                  <div className={`w-20 h-28 rounded-xl bg-gradient-to-br ${book.color || 'from-blue-500 to-indigo-600'} shrink-0 flex flex-col justify-between p-2.5 shadow-md relative overflow-hidden group-hover:scale-105 transition-transform duration-300`}>
                    <div className="w-1.5 h-full absolute left-0 top-0 bg-black/10 backdrop-blur-xs" /> 
                    <span className="text-[7px] font-bold tracking-widest text-white/40 uppercase font-mono">{book.category}</span>
                    <span className="text-[9px] font-black tracking-tight text-white/90 leading-tight line-clamp-3 uppercase">{book.title}</span>
                    <span className="text-[6px] font-medium text-white/70 tracking-tight font-mono truncate">By {book.author}</span>
                  </div>

                  {/* SPECIFICATION INDEXES */}
                  <div className="flex-1 flex flex-col justify-between h-28 py-0.5">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[9px] font-bold uppercase tracking-wider text-blue-400">{book.category}</span>
                        <span className="text-[9px] font-mono text-gray-500">&bull; {book.isbn}</span>
                      </div>
                      <h3 onClick={() => setSelectedPreviewBook(book)} className="font-bold text-sm leading-snug hover:text-blue-500 cursor-pointer transition-colors line-clamp-1">{book.title}</h3>
                      <p className="text-gray-400 text-xs font-medium">{book.author} &bull; <span className="font-mono text-[11px]">{book.year}</span></p>
                    </div>
                    
                    <div className="flex items-center justify-between mt-auto">
                      <div className="text-amber-400 text-xs font-bold flex items-center gap-1">★ {book.rating.toFixed(1)} <span className="text-gray-500 font-normal text-[10px]">({book.pages}p)</span></div>
                      <div className="flex items-center gap-3">
                        <span className="font-bold text-sm">${book.price.toFixed(2)}</span>
                        <button 
                          onClick={() => handleAddToBag(book)}
                          className={`text-xs font-bold px-3 py-1.5 rounded-xl transition-all border active:scale-95 ${isThemeDark ? 'bg-gray-900 border-gray-800 text-blue-400 hover:bg-blue-500 hover:text-white hover:border-transparent' : 'bg-blue-50 border-transparent text-blue-600 hover:bg-blue-600 hover:text-white'}`}
                        >
                          Acquire
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VIEW 3: LEDGER RECORDS */}
        {activeTab === 'ledger' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">System Ledger</h1>
              <p className="text-gray-400 text-xs">Verified secure transaction nodes log</p>
            </div>

            {orders.length === 0 ? (
              <div className={`text-center py-16 text-xs font-medium ${isThemeDark ? 'text-gray-600' : 'text-gray-400'}`}>
                No verification receipts present in running system context memory.
              </div>
            ) : (
              <div className="space-y-4 max-w-2xl">
                {orders.map(order => (
                  <div key={order.id} className={`rounded-2xl p-6 space-y-4 ${isThemeDark ? 'bg-[#121826]' : 'bg-white shadow-xs'}`}>
                    <div className={`flex justify-between items-center border-b pb-3 ${isThemeDark ? 'border-gray-800/60' : 'border-gray-100'}`}>
                      <div>
                        <span className="font-mono text-xs text-blue-400 font-bold">{order.id}</span>
                        <div className="text-[10px] text-gray-500 mt-0.5">Committed node execution: {order.date}</div>
                      </div>
                      <span className="px-2.5 py-1 bg-emerald-500/10 text-emerald-400 text-[10px] font-bold rounded-lg uppercase tracking-wider">
                        {order.status}
                      </span>
                    </div>
                    <div className="space-y-2.5">
                      {order.items.map(item => (
                        <div key={item.id} className="flex justify-between text-xs text-gray-400">
                          <span>{item.title} <span className="font-mono text-[10px] text-gray-500 ml-1">x{item.quantity}</span></span>
                          <span className="font-semibold text-gray-300">${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                    <div className={`flex justify-between items-center pt-3 text-sm font-bold border-t ${isThemeDark ? 'border-gray-800/60' : 'border-gray-100'}`}>
                      <span>Aggregate Invoice Total</span>
                      <span className="text-blue-400 font-mono">${order.total}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* VIEW 4: MANAGEMENT INPUTS TERMINAL */}
        {activeTab === 'admin' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Console Configuration</h1>
              <p className="text-gray-400 text-xs">Push validated data objects down to structural dataset state array</p>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              if(!newBook.title || !newBook.author || !newBook.price) return;
              const coverGradients = ['from-purple-600 to-indigo-700', 'from-cyan-500 to-blue-600', 'from-orange-500 to-amber-600', 'from-pink-600 to-rose-700'];
              const chosenGradient = coverGradients[Math.floor(Math.random() * coverGradients.length)];
              
              setBooks(prev => [{ ...newBook, id: Date.now(), price: parseFloat(newBook.price) || 0, stock: parseInt(newBook.stock) || 1, pages: parseInt(newBook.pages) || 180, year: parseInt(newBook.year) || 2026, rating: 5.0, isbn: newBook.isbn || '978-0000000000', color: chosenGradient }, ...prev]);
              setNewBook({ title: '', author: '', category: 'Design', price: '', stock: '', pages: '', year: '', isbn: '' });
              showToast(`Committed "${newBook.title}" schema block.`);
              setActiveTab('catalog');
            }} className={`rounded-2xl p-8 space-y-6 max-w-xl ${isThemeDark ? 'bg-[#121826]' : 'bg-white shadow-xs'}`}>
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400">Append New Resource</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500">Resource Title</label>
                  <input type="text" placeholder="e.g. Logic Paradigms" value={newBook.title} onChange={e => setNewBook(p => ({ ...p, title: e.target.value }))} className={`w-full text-xs font-medium border rounded-xl px-4 py-2.5 outline-none focus:border-blue-500 transition-all ${isThemeDark ? 'bg-[#0b0f19] border-gray-800 text-white' : 'bg-white border-gray-200'}`} required />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500">Primary Contributor</label>
                  <input type="text" placeholder="e.g. Dr. Alan Vance" value={newBook.author} onChange={e => setNewBook(p => ({ ...p, author: e.target.value }))} className={`w-full text-xs font-medium border rounded-xl px-4 py-2.5 outline-none focus:border-blue-500 transition-all ${isThemeDark ? 'bg-[#0b0f19] border-gray-800 text-white' : 'bg-white border-gray-200'}`} required />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500">Category</label>
                  <select value={newBook.category} onChange={e => setNewBook(p => ({ ...p, category: e.target.value }))} className={`w-full border rounded-xl px-4 py-2.5 text-xs font-bold outline-none cursor-pointer ${isThemeDark ? 'bg-[#0b0f19] border-gray-800 text-white' : 'bg-white border-gray-200'}`}>
                    <option>Design</option>
                    <option>Development</option>
                    <option>Business</option>
                    <option>Self-Help</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500">Price ($)</label>
                  <input type="number" step="0.01" placeholder="19.99" value={newBook.price} onChange={e => setNewBook(p => ({ ...p, price: e.target.value }))} className={`w-full text-xs font-medium border rounded-xl px-4 py-2.5 outline-none focus:border-blue-500 transition-all ${isThemeDark ? 'bg-[#0b0f19] border-gray-800 text-white' : 'bg-white border-gray-200'}`} required />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500">ISBN Code</label>
                  <input type="text" placeholder="978-3161484100" value={newBook.isbn} onChange={e => setNewBook(p => ({ ...p, isbn: e.target.value }))} className={`w-full text-xs font-medium border rounded-xl px-4 py-2.5 outline-none focus:border-blue-500 transition-all ${isThemeDark ? 'bg-[#0b0f19] border-gray-800 text-white' : 'bg-white border-gray-200'}`} />
                </div>
              </div>

              <button type="submit" className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold text-xs py-3 rounded-xl transition-all uppercase tracking-widest shadow-md shadow-blue-500/10">
                Commit Index Matrix
              </button>
            </form>
          </div>
        )}

      </main>

      {/* INTERACTIONS: MODAL OVERLAY */}
      {selectedPreviewBook && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-6 animate-fade-in">
          <div className={`w-full max-w-md p-8 rounded-2xl shadow-2xl relative space-y-5 border ${isThemeDark ? 'bg-[#121826] border-gray-800 text-white' : 'bg-white border-transparent text-gray-900'}`}>
            <button onClick={() => setSelectedPreviewBook(null)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-200 text-2xl font-light p-2">&times;</button>
            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-widest text-blue-400">{selectedPreviewBook.category}</span>
              <h3 className="text-xl font-black tracking-tight leading-snug">{selectedPreviewBook.title}</h3>
              <p className="text-xs text-gray-400 font-medium">Authored by {selectedPreviewBook.author} ({selectedPreviewBook.year})</p>
            </div>
            <div className={`border-t border-b py-3 flex justify-between text-xs font-mono text-gray-500 ${isThemeDark ? 'border-gray-800/60' : 'border-gray-100'}`}>
              <span>Pages: {selectedPreviewBook.pages}</span>
              <span>Tracking: {selectedPreviewBook.isbn}</span>
            </div>
            <div className="flex justify-between items-center pt-2">
              <span className="text-xl font-black">${selectedPreviewBook.price.toFixed(2)}</span>
              <button 
                onClick={() => { handleAddToBag(selectedPreviewBook); setSelectedPreviewBook(null); }}
                className="bg-blue-500 hover:bg-blue-600 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all"
              >
                Add To Order
              </button>
            </div>
          </div>
        </div>
      )}

      {/* INTERACTIONS: SLIDEOUT SLOT BUFFER */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs">
          <div className={`w-full max-w-sm h-full p-8 flex flex-col shadow-2xl ${isThemeDark ? 'bg-[#121826] text-white' : 'bg-white text-gray-900'}`}>
            <div className={`flex justify-between items-center pb-6 border-b ${isThemeDark ? 'border-gray-800/60' : 'border-gray-100'}`}>
              <div>
                <h3 className="font-bold text-base">Order Buffer</h3>
                <p className="text-gray-500 text-[11px]">Temporary memory cache state</p>
              </div>
              <button onClick={() => setIsCartOpen(false)} className="text-gray-400 hover:text-gray-200 text-2xl p-2">&times;</button>
            </div>

            <div className="flex-1 overflow-y-auto py-6 space-y-5">
              {cart.length === 0 ? (
                <div className="text-center py-16 text-gray-500 text-xs font-medium">Your collection buffer is currently clear.</div>
              ) : (
                cart.map(item => (
                  <div key={item.id} className="flex justify-between items-center gap-4 text-xs">
                    <div className="flex-1 space-y-0.5">
                      <h4 className="font-bold leading-tight text-gray-200">{item.title}</h4>
                      <span className="text-gray-500 font-medium">${item.price.toFixed(2)} x {item.quantity}</span>
                    </div>
                    <button onClick={() => setCart(p => p.filter(i => i.id !== item.id))} className="text-rose-400 font-bold text-[11px] hover:underline">Remove</button>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className={`pt-6 border-t space-y-4 ${isThemeDark ? 'border-gray-800/60' : 'border-gray-100'}`}>
                <div className="flex justify-between font-bold text-xs uppercase tracking-wider text-gray-400">
                  <span>Aggregate Value</span>
                  <span className="text-blue-400 font-mono text-sm">${cart.reduce((s, i) => s + (i.price * i.quantity), 0).toFixed(2)}</span>
                </div>
                <button onClick={handleCheckout} className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold text-xs py-3 rounded-xl uppercase tracking-widest transition-all shadow-lg shadow-blue-500/10">
                  Process Secure Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className={`py-8 text-center text-[10px] font-bold text-gray-500 tracking-widest uppercase mt-auto border-t ${isThemeDark ? 'border-gray-900' : 'border-gray-100'}`}>
        &copy; {new Date().getFullYear()} NeoLibrary Architecture. Unified Client State Execution.
      </footer>
    </div>
  );
}