import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Zap, ShoppingBag, Search, Menu, User, Crown } from 'lucide-react';
import { getProducts } from '../services/api';

const Home = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [timeLeft, setTimeLeft] = useState({ hours: 2, minutes: 12, seconds: 35 });
  const [showMembership, setShowMembership] = useState(false);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch featured products from API
    const fetchProducts = async () => {
      try {
        const data = await getProducts({ featured: true });
        setFeaturedProducts(data.products.slice(0, 4));
      } catch (error) {
        console.error('Failed to fetch products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    // Flash sale countdown
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { hours, minutes, seconds } = prev;
        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        }
        return { hours, minutes, seconds };
      });
    }, 1000);

    // Show membership popup after 3 seconds
    const membershipTimer = setTimeout(() => {
      const seen = localStorage.getItem('zeus_membership_seen');
      if (!seen) {
        setShowMembership(true);
        localStorage.setItem('zeus_membership_seen', 'true');
      }
    }, 3000);

    return () => {
      clearInterval(timer);
      clearTimeout(membershipTimer);
    };
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/catalog?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(180deg, #030303 0%, #07080a 100%)' }}>
      {/* Header */}
      <header className="border-b border-white/5 backdrop-blur-sm sticky top-0 z-40" style={{ background: 'rgba(3, 3, 3, 0.8)' }}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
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

            {/* Search */}
            <form onSubmit={handleSearch} className="hidden md:block flex-1 max-w-md mx-8">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4" style={{ color: '#7fd2ff' }} />
                <Input 
                  type="search"
                  placeholder="Search products, e.g., 'oversized hoodie'"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-white/40 focus:border-[#00d2ff] transition-all"
                />
              </div>
            </form>

            {/* Nav Icons */}
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" className="text-white/80 hover:text-white transition-colors">
                <User className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-white/80 hover:text-white transition-colors">
                <ShoppingBag className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="md:hidden text-white/80 hover:text-white transition-colors">
                <Menu className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5" style={{ color: '#7fd2ff' }} />
              <span className="uppercase tracking-wider font-bold text-sm" style={{ color: '#7fd2ff' }}>New Drop</span>
            </div>
            
            <h1 className="font-black text-4xl md:text-5xl lg:text-6xl leading-tight" 
                style={{ fontFamily: 'Montserrat, sans-serif', color: '#ffffff' }}>
              Dominate the Street
            </h1>
            
            <p className="text-lg md:text-xl" style={{ color: '#7fd2ff', opacity: 0.9 }}>
              Premium Oversized Streetwear
            </p>
            
            <p className="text-base" style={{ color: '#e8f7ff', opacity: 0.7 }}>
              Bold cuts. Futuristic fabrics. Designed for confidence.
            </p>

            <div className="flex gap-4 pt-2">
              <Button 
                onClick={() => navigate('/catalog')}
                className="font-bold px-8 py-6 text-base rounded-xl shadow-2xl transition-all hover:scale-105"
                style={{ 
                  background: 'linear-gradient(90deg, #00d2ff, #005bff)',
                  color: '#020617',
                  boxShadow: '0 18px 50px rgba(0, 91, 255, 0.12)'
                }}>
                Shop the Power
              </Button>
            </div>

            {/* Flash Offer */}
            <div className="mt-8 p-4 rounded-xl backdrop-blur-sm" 
                 style={{ background: 'linear-gradient(90deg, rgba(0, 91, 255, 0.12), rgba(0, 210, 255, 0.06))' }}>
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4" style={{ color: '#00d2ff' }} />
                  <span style={{ color: '#e9fbff' }}>FLASH SALE — Up to 40% off selected hoodies</span>
                </div>
                <div className="font-bold tabular-nums" style={{ color: '#00d2ff' }}>
                  Ends in {String(timeLeft.hours).padStart(2, '0')}:{String(timeLeft.minutes).padStart(2, '0')}:{String(timeLeft.seconds).padStart(2, '0')}
                </div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden" style={{ background: 'linear-gradient(135deg, #00121b, #062b3a)' }}>
              <img 
                src="https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?w=600&h=700&fit=crop"
                alt="ZEUS Fashion Model"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6" 
                   style={{ background: 'linear-gradient(0deg, rgba(0,0,0,0.8), transparent)' }}>
                <Badge className="mb-2" style={{ background: '#00d2ff', color: '#020617' }}>
                  <Crown className="w-3 h-3 mr-1" /> New Collection
                </Badge>
                <div className="font-bold text-xl" style={{ color: '#e8f7ff' }}>ZEUS Elite Drop</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl md:text-3xl font-bold" style={{ color: '#ffffff' }}>Featured Products</h2>
          <Button 
            variant="ghost" 
            onClick={() => navigate('/catalog')}
            className="font-medium"
            style={{ color: '#00d2ff' }}>
            View All →
          </Button>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="rounded-xl p-4 animate-pulse" style={{ background: 'linear-gradient(180deg, #0b0b0b, #071018)' }}>
                <div className="bg-white/10 rounded-lg h-[280px] mb-3"></div>
                <div className="bg-white/10 h-4 rounded mb-2"></div>
                <div className="bg-white/10 h-6 rounded w-20"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map(product => (
              <div 
                key={product.id}
                onClick={() => navigate(`/catalog`)}
                className="rounded-xl p-4 cursor-pointer transition-all hover:scale-105 hover:shadow-2xl"
                style={{ background: 'linear-gradient(180deg, #0b0b0b, #071018)' }}>
                <div className="rounded-lg overflow-hidden mb-3" style={{ height: '280px' }}>
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform hover:scale-110"
                  />
                </div>
                <div className="font-bold mb-1" style={{ color: '#e8f7ff' }}>{product.name}</div>
                <div className="font-bold text-lg" style={{ color: '#00d2ff' }}>₹{product.price.toLocaleString()}</div>
                <Badge className="mt-2" variant="outline" style={{ borderColor: '#7fd2ff', color: '#7fd2ff' }}>
                  {product.category}
                </Badge>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 mt-20" style={{ background: 'rgba(3, 3, 3, 0.5)' }}>
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div style={{ color: '#e8f7ff', opacity: 0.7 }}>© 2025 ZEUS STORE. All rights reserved.</div>
            <div className="flex items-center gap-3">
              <Badge style={{ background: 'linear-gradient(90deg, #00d2ff, #005bff)', color: '#020617' }}>
                <Crown className="w-3 h-3 mr-1" /> ZEUS Elite
              </Badge>
              <span style={{ color: '#e8f7ff', opacity: 0.7 }}>Free shipping over ₹1999</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Membership Modal */}
      {showMembership && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0, 0, 0, 0.8)' }}>
          <div className="rounded-2xl p-8 max-w-md w-full relative animate-in fade-in zoom-in duration-300" 
               style={{ background: 'linear-gradient(180deg, #0b0b0b, #071018)' }}>
            <button 
              onClick={() => setShowMembership(false)}
              className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors"
              style={{ fontSize: '24px' }}>
              ×
            </button>
            
            <div className="text-center space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full flex items-center justify-center" 
                   style={{ background: 'linear-gradient(90deg, #00d2ff, #005bff)' }}>
                <Crown className="w-8 h-8" style={{ color: '#020617' }} />
              </div>
              
              <h3 className="text-2xl font-bold" style={{ color: '#ffffff' }}>Join ZEUS Elite</h3>
              
              <p style={{ color: '#7fd2ff' }}>Unlock exclusive drops, early access, and premium perks — absolutely free!</p>
              
              <ul className="text-left space-y-2 py-4">
                {['Free shipping on all orders', 'Early access to new drops', 'Exclusive member discounts', '24/7 priority support'].map((benefit, i) => (
                  <li key={i} className="flex items-center gap-2" style={{ color: '#e8f7ff' }}>
                    <Zap className="w-4 h-4" style={{ color: '#00d2ff' }} />
                    {benefit}
                  </li>
                ))}
              </ul>
              
              <Button 
                onClick={() => setShowMembership(false)}
                className="w-full font-bold py-6 rounded-xl"
                style={{ background: 'linear-gradient(90deg, #00d2ff, #005bff)', color: '#020617' }}>
                Join Now — It's Free
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;