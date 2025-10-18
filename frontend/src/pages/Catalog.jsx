import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Search, Filter, X, ShoppingBag, User, MessageCircle, Crown } from 'lucide-react';
import { getProducts, sendChatMessage } from '../services/api';

const filters = [
  { id: 'oversized', label: 'Oversized', category: 'fit' },
  { id: 'regular', label: 'Regular', category: 'fit' },
  { id: 'slim', label: 'Slim', category: 'fit' },
];

const sortOptions = [
  { id: 'price-low', label: 'Price: Low → High' },
  { id: 'price-high', label: 'Price: High → Low' },
  { id: 'featured', label: 'Featured' },
];

const Catalog = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';
  
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedFit, setSelectedFit] = useState(null);
  const [selectedSort, setSelectedSort] = useState('featured');
  const [showChatbot, setShowChatbot] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { sender: 'bot', text: 'Welcome to ZEUS STORE! How can I help you dominate your style today?' }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [chatSessionId] = useState(() => `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`);
  const [isChatLoading, setIsChatLoading] = useState(false);

  // Fetch products from API
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params = {};
        if (searchQuery) params.search = searchQuery;
        if (selectedFit) params.category = selectedFit;
        if (selectedSort) params.sort = selectedSort;

        const data = await getProducts(params);
        setProducts(data.products || []);
      } catch (error) {
        console.error('Failed to fetch products:', error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [searchQuery, selectedFit, selectedSort]);

  const handleChatSubmit = async (e) => {
    e.preventDefault();
    if (!chatInput.trim() || isChatLoading) return;

    // Add user message
    const userMessage = { sender: 'user', text: chatInput };
    setChatMessages(prev => [...prev, userMessage]);
    setChatInput('');
    setIsChatLoading(true);

    try {
      // Call AI chatbot API
      const response = await sendChatMessage(chatInput, chatSessionId);
      
      setTimeout(() => {
        setChatMessages(prev => [...prev, { sender: 'bot', text: response.response }]);
        setIsChatLoading(false);
      }, 300);
    } catch (error) {
      console.error('Chat error:', error);
      setTimeout(() => {
        setChatMessages(prev => [...prev, { 
          sender: 'bot', 
          text: 'Sorry, I had trouble connecting. Please try again!' 
        }]);
        setIsChatLoading(false);
      }, 300);
    }
  };

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(180deg, #030303 0%, #07080a 100%)' }}>
      {/* Header */}
      <header className="border-b border-white/5 backdrop-blur-sm sticky top-0 z-40" style={{ background: 'rgba(3, 3, 3, 0.8)' }}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
              <div className="w-11 h-11 rounded-lg flex items-center justify-center font-black text-lg" 
                   style={{ background: 'linear-gradient(135deg, #00d2ff, #005bff)' }}>
                <span style={{ color: '#020617' }}>Z</span>
              </div>
              <div>
                <div className="font-bold text-sm" style={{ color: '#e8f7ff' }}>ZEUS STORE</div>
                <div className="text-xs" style={{ color: '#7fd2ff', opacity: 0.8 }}>Wear the Power</div>
              </div>
            </div>

            <form onSubmit={(e) => e.preventDefault()} className="hidden md:block flex-1 max-w-md mx-8">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4" style={{ color: '#7fd2ff' }} />
                <Input 
                  type="search"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-white/40 focus:border-[#00d2ff] transition-all"
                />
              </div>
            </form>

            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" className="text-white/80 hover:text-white transition-colors">
                <User className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-white/80 hover:text-white transition-colors">
                <ShoppingBag className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Filters & Sort */}
        <div className="mb-8 space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <h1 className="text-3xl font-bold" style={{ color: '#ffffff' }}>All Products</h1>
            <Badge style={{ background: 'linear-gradient(90deg, #00d2ff, #005bff)', color: '#020617' }}>
              <Crown className="w-3 h-3 mr-1" /> Elite members get free shipping
            </Badge>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4" style={{ color: '#7fd2ff' }} />
              <span className="text-sm font-medium" style={{ color: '#e8f7ff' }}>Fit:</span>
            </div>
            {filters.map(filter => (
              <button
                key={filter.id}
                onClick={() => setSelectedFit(selectedFit === filter.label ? null : filter.label)}
                className="px-4 py-2 rounded-full text-sm font-medium transition-all hover:scale-105"
                style={{
                  background: selectedFit === filter.label 
                    ? 'linear-gradient(90deg, #00d2ff, #005bff)' 
                    : 'rgba(255, 255, 255, 0.05)',
                  color: selectedFit === filter.label ? '#020617' : '#e8f7ff',
                  border: selectedFit === filter.label ? 'none' : '1px solid rgba(127, 210, 255, 0.2)'
                }}>
                {filter.label}
                {selectedFit === filter.label && <X className="inline-block w-3 h-3 ml-1" />}
              </button>
            ))}

            <div className="w-px h-6 bg-white/10 mx-2"></div>

            {/* Sort */}
            <select
              value={selectedSort}
              onChange={(e) => setSelectedSort(e.target.value)}
              className="px-4 py-2 rounded-full text-sm font-medium bg-white/5 border border-white/10 transition-all cursor-pointer"
              style={{ color: '#e8f7ff' }}>
              {sortOptions.map(option => (
                <option key={option.id} value={option.id} style={{ background: '#0b0b0b' }}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Products Grid */}
        <div className="mb-4" style={{ color: '#7fd2ff' }}>
          {loading ? 'Loading products...' : `Showing ${products.length} product${products.length !== 1 ? 's' : ''}`}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
              <div key={i} className="rounded-xl p-4 animate-pulse" style={{ background: 'linear-gradient(180deg, #0b0b0b, #071018)' }}>
                <div className="bg-white/10 rounded-lg h-[280px] mb-3"></div>
                <div className="bg-white/10 h-4 rounded mb-2 w-3/4"></div>
                <div className="bg-white/10 h-3 rounded mb-2"></div>
                <div className="bg-white/10 h-6 rounded w-20"></div>
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-bold mb-2" style={{ color: '#ffffff' }}>No products found</h3>
            <p style={{ color: '#7fd2ff' }}>Try adjusting your filters or search query</p>
            <Button 
              onClick={() => { setSearchQuery(''); setSelectedFit(null); }}
              className="mt-6"
              style={{ background: 'linear-gradient(90deg, #00d2ff, #005bff)', color: '#020617' }}>
              Clear Filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map(product => (
              <div 
                key={product.id}
                className="rounded-xl p-4 cursor-pointer transition-all hover:scale-105 hover:shadow-2xl group"
                style={{ background: 'linear-gradient(180deg, #0b0b0b, #071018)' }}>
                <div className="rounded-lg overflow-hidden mb-3 relative" style={{ height: '280px' }}>
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform group-hover:scale-110"
                  />
                  {product.featured && (
                    <Badge className="absolute top-2 right-2" style={{ background: '#00d2ff', color: '#020617' }}>
                      Featured
                    </Badge>
                  )}
                </div>
                <div className="font-bold mb-1 text-sm" style={{ color: '#e8f7ff' }}>{product.name}</div>
                <p className="text-xs mb-2" style={{ color: '#7fd2ff', opacity: 0.7 }}>{product.description}</p>
                <div className="flex items-center justify-between">
                  <div className="font-bold text-lg" style={{ color: '#00d2ff' }}>₹{product.price.toLocaleString()}</div>
                  <Badge variant="outline" style={{ borderColor: '#7fd2ff', color: '#7fd2ff', fontSize: '10px' }}>
                    {product.category}
                  </Badge>
                </div>
                <Button 
                  className="w-full mt-3 font-medium transition-all"
                  style={{ background: 'rgba(0, 210, 255, 0.1)', color: '#00d2ff', border: '1px solid #00d2ff' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'linear-gradient(90deg, #00d2ff, #005bff)';
                    e.currentTarget.style.color = '#020617';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(0, 210, 255, 0.1)';
                    e.currentTarget.style.color = '#00d2ff';
                  }}>
                  Add to Cart
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Chatbot Button */}
      <button
        onClick={() => setShowChatbot(!showChatbot)}
        className="fixed bottom-6 right-6 w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-all hover:scale-110 z-50"
        style={{ 
          background: 'linear-gradient(90deg, #00d2ff, #005bff)',
          boxShadow: '0 12px 30px rgba(0, 91, 255, 0.18)'
        }}>
        <MessageCircle className="w-7 h-7" style={{ color: '#020617' }} />
      </button>

      {/* Chatbot Window */}
      {showChatbot && (
        <div className="fixed bottom-24 right-6 w-80 rounded-2xl shadow-2xl z-50 animate-in slide-in-from-bottom duration-300" 
             style={{ background: 'linear-gradient(180deg, #0b0b0b, #071018)', border: '1px solid rgba(0, 210, 255, 0.2)' }}>
          {/* Header */}
          <div className="p-4 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full flex items-center justify-center" 
                   style={{ background: 'linear-gradient(90deg, #00d2ff, #005bff)' }}>
                <MessageCircle className="w-4 h-4" style={{ color: '#020617' }} />
              </div>
              <div>
                <div className="font-bold text-sm" style={{ color: '#ffffff' }}>ZEUS Bot</div>
                <div className="text-xs" style={{ color: '#7fd2ff' }}>Always here to help</div>
              </div>
            </div>
            <button onClick={() => setShowChatbot(false)} className="text-white/60 hover:text-white transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="h-80 overflow-y-auto p-4 space-y-3">
            {chatMessages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div 
                  className="max-w-[80%] px-4 py-2 rounded-lg text-sm"
                  style={{
                    background: msg.sender === 'user' 
                      ? 'linear-gradient(90deg, #00d2ff, #005bff)' 
                      : 'rgba(255, 255, 255, 0.05)',
                    color: msg.sender === 'user' ? '#020617' : '#e8f7ff'
                  }}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isChatLoading && (
              <div className="flex justify-start">
                <div className="max-w-[80%] px-4 py-2 rounded-lg text-sm" style={{ background: 'rgba(255, 255, 255, 0.05)', color: '#e8f7ff' }}>
                  <div className="flex gap-1">
                    <div className="w-2 h-2 rounded-full bg-[#00d2ff] animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2 h-2 rounded-full bg-[#00d2ff] animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 rounded-full bg-[#00d2ff] animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <form onSubmit={handleChatSubmit} className="p-4 border-t border-white/10">
            <div className="flex gap-2">
              <Input 
                type="text"
                placeholder="Ask about products, sizes..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                className="flex-1 bg-white/5 border-white/10 text-white placeholder:text-white/40"
              />
              <Button 
                type="submit"
                className="font-medium"
                style={{ background: 'linear-gradient(90deg, #00d2ff, #005bff)', color: '#020617' }}>
                Send
              </Button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default Catalog;