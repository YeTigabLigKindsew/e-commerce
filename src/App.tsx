import React from 'react';
import { BrowserRouter as Router, Routes, Route, useParams, useNavigate, Link } from 'react-router-dom';
import Header from './components/Header.tsx';
import Footer from './components/Footer.tsx';
import Hero from './components/Hero.tsx';
import ProductCard from './components/ProductCard.tsx';
import { mockProducts } from './data/mockProducts.ts';
import { CartProvider, useCart } from './context/CartContext.tsx';
import { UserProvider, useUser } from './context/UserContext.tsx';
import { ThemeProvider } from './context/ThemeContext.tsx';
import { Star, ChevronLeft, Minus, Plus, ShoppingBag, ShoppingCart, Package, MapPin, CreditCard, CheckCircle2, History, Heart as HeartIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Order } from './types.ts';

const HomePage = () => {
  const featuredProducts = mockProducts.filter(p => p.featured);
  
  return (
    <main>
      <Hero />
      
      {/* Featured Collections */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 py-20 sm:py-32 space-y-16 sm:space-y-20">
        <div className="flex flex-col md:flex-row justify-between items-end gap-10">
          <div className="space-y-4">
            <span className="text-[10px] sm:text-xs font-black uppercase tracking-[0.4em] text-brand">// CURATED_SELECTION</span>
            <h2 className="text-5xl sm:text-7xl font-black uppercase tracking-tighter">New<br />Drop.</h2>
          </div>
          <p className="text-text-muted max-w-sm text-sm font-bold uppercase tracking-tight leading-tight">
            Our most sought-after pieces, handpicked for their exceptional craftsmanship and cultural significance. Verified for direct global logistics.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center pt-8">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block"
          >
            <Link to="/products" className="inline-block bg-border-main text-white px-16 py-6 text-sm font-black uppercase tracking-widest shadow-neo transition-all rounded-full">
              Browse All Objects
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="bg-border-main text-white py-24 sm:py-40 overflow-hidden relative border-y border-border-main">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-20 sm:gap-24 items-center">
          <div className="space-y-8 sm:space-y-12">
            <h2 className="text-5xl sm:text-7xl md:text-[10rem] font-black uppercase tracking-tighter leading-[0.75]">
              Hands.<br />
              <span className="text-brand italic">Weave.</span>
            </h2>
            <div className="space-y-8 sm:space-y-10 text-lg sm:text-xl font-bold uppercase tracking-tight leading-tight max-w-lg">
              <p className="opacity-60">Every thread in our collections tells a story of generation-spanning knowledge, patience, and artistic devotion.</p>
              <p className="border-l-4 border-brand pl-6 sm:border-l-4 sm:pl-8">By bringing these masterworks to the global stage, we ensure the survival of traditional arts.</p>
            </div>
          </div>
          <div className="relative group">
            <div className="aspect-[4/5] object-cover border-4 border-white p-4 grayscale hover:grayscale-0 transition-all duration-1000 rounded-[4rem] overflow-hidden bg-white/5">
              <img 
                src="https://picsum.photos/seed/artisan/800/1000" 
                alt="Artisan at work"
                className="w-full h-full object-cover rounded-[3rem]"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-brand -z-10 group-hover:translate-x-4 group-hover:-translate-y-4 transition-transform rounded-[3rem]"></div>
          </div>
        </div>
      </section>
    </main>
  );
};

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist, user } = useUser();
  const productData = mockProducts.find(p => p.id === id);
  const [product, setProduct] = React.useState(productData);
  const [quantity, setQuantity] = React.useState(1);
  const [activeImage, setActiveImage] = React.useState<string | null>(null);
  const [rating, setRating] = React.useState(5);
  const [comment, setComment] = React.useState('');
  
  const isWishlisted = product ? isInWishlist(product.id) : false;

  React.useEffect(() => {
    if (product) {
      setActiveImage(product.images[0]);
    }
  }, [product]);

  if (!product || !activeImage) return <div className="p-24 text-center">Product not found</div>;

  const handleSubmitReview = () => {
    if (!user) return;
    const newReview = {
      id: `rev_${Date.now()}`,
      userId: user.id,
      userName: user.displayName,
      rating,
      comment,
      createdAt: new Date().toISOString().split('T')[0]
    };
    
    setProduct(prev => {
      if (!prev) return prev;
      const updatedReviews = [newReview, ...(prev.reviews || [])];
      return {
        ...prev,
        reviews: updatedReviews,
        reviewsCount: prev.reviewsCount + 1,
        rating: Number(((prev.rating * prev.reviewsCount + rating) / (prev.reviewsCount + 1)).toFixed(1))
      };
    });
    setComment('');
  };

  // Generate 4 gallery images (including the main one)
  const galleryImages = [
    product.images[0],
    `https://picsum.photos/seed/${product.id}1/800/1000`,
    `https://picsum.photos/seed/${product.id}2/800/1000`,
    `https://picsum.photos/seed/${product.id}3/800/1000`,
  ];

  return (
    <div className="max-w-[1440px] mx-auto px-6 sm:px-10 py-20">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-text-main hover:text-brand mb-16 group"
      >
        <ChevronLeft size={16} strokeWidth={3} className="group-hover:-translate-x-1 transition-transform" />
        <span>Back to Collection</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        {/* Images */}
        <div className="space-y-6">
          <div className="aspect-[3/4] bg-stone-100 overflow-hidden border border-border-main p-4 rounded-[3rem]">
            <motion.img 
              key={activeImage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              src={activeImage} 
              alt={product.name} 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 rounded-[2rem]"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="grid grid-cols-4 gap-6">
            {galleryImages.map((img, i) => (
              <div 
                key={i} 
                onClick={() => setActiveImage(img)}
                className={`aspect-square bg-stone-100 border-2 cursor-pointer transition-all rounded-2xl overflow-hidden p-1 ${activeImage === img ? 'border-brand' : 'border-border-main/10'}`}
              >
                <img src={img} alt="" className={`w-full h-full object-cover grayscale rounded-xl hover:grayscale-0 transition-all ${activeImage === img ? 'grayscale-0' : ''}`} referrerPolicy="no-referrer" />
              </div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="space-y-12">
          <div className="space-y-4">
            <div className="flex items-center gap-4 text-xs font-black uppercase tracking-[0.3em] text-brand">
              <span>{product.category}</span>
              <span className="w-2 h-2 bg-text-main rounded-full"></span>
              <span>Available // 0{product.stock}</span>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tighter leading-[0.8]">
              {product.name}
            </h1>
            <div className="flex items-center gap-4 pt-4 border-b border-stone-200 pb-8">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className={i < Math.floor(product.rating) ? "fill-brand text-brand" : "text-stone-200"} />
                ))}
              </div>
              <span className="text-xs font-bold uppercase tracking-widest text-text-muted">Verified_Reviews ({product.reviewsCount})</span>
            </div>
          </div>

          <div className="text-4xl sm:text-5xl lg:text-6xl font-black italic tracking-tighter text-text-main">${product.price}.00</div>

          <p className="text-xl font-bold uppercase tracking-tight leading-tight text-text-main/70 max-w-lg">
            {product.description}
          </p>

          <div className="space-y-10 pt-6">
            <div className="flex items-center gap-12">
              <span className="text-xs font-black uppercase tracking-widest">Qty.</span>
              <div className="flex items-center h-16 bg-stone-100 rounded-2xl overflow-hidden">
                <motion.button 
                  whileHover={{ backgroundColor: "var(--stone-200)" }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="w-16 h-full flex items-center justify-center transition-colors"
                >
                  <Minus size={20} strokeWidth={3} />
                </motion.button>
                <span className="w-16 h-full flex items-center justify-center font-mono font-black text-xl">
                  {quantity}
                </span>
                <motion.button 
                  whileHover={{ backgroundColor: "var(--stone-200)" }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}
                  className="w-16 h-full flex items-center justify-center transition-colors"
                >
                  <Plus size={20} strokeWidth={3} />
                </motion.button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-6">
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  for(let i=0; i<quantity; i++) addToCart(product);
                }}
                className="flex-1 bg-cart-accent text-white h-20 flex items-center justify-center gap-4 shadow-neo transition-all rounded-2xl"
              >
                <ShoppingCart size={24} strokeWidth={3} />
                <span className="text-sm font-black uppercase tracking-widest">Add to Bag</span>
              </motion.button>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => toggleWishlist(product.id)}
                className={`w-20 h-20 flex items-center justify-center transition-all shadow-neo rounded-2xl backdrop-blur-xl ${
                  isWishlisted 
                    ? 'bg-brand text-white' 
                    : 'bg-white/40 dark:bg-white/5 text-text-main border border-white/20 dark:border-white/10 hover:bg-white/60 dark:hover:bg-white/10'
                }`}
              >
                <HeartIcon size={24} strokeWidth={3} className={isWishlisted ? 'fill-current' : ''} />
              </motion.button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 border-t-2 border-border-main pt-12">
            <div className="space-y-4">
              <h4 className="text-xs font-black uppercase tracking-widest italic">Provenance</h4>
              <p className="text-sm font-bold uppercase tracking-tight leading-tight opacity-50">Authentic hand-woven textiles using ancestral techniques. Direct ship verified.</p>
            </div>
            <div className="space-y-4">
              <h4 className="text-xs font-black uppercase tracking-widest italic">Logistics</h4>
              <p className="text-sm font-bold uppercase tracking-tight leading-tight opacity-50">Premium tracked shipping with extended return window for global members.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Feedback & Ratings Section */}
      <div className="mt-32 pt-20 border-t-2 border-border-main space-y-20">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
          <div className="space-y-4">
            <span className="text-[10px] sm:text-xs font-black uppercase tracking-[0.4em] text-brand">// COMMUNITY_FEEDBACK</span>
            <h2 className="text-4xl sm:text-7xl font-black uppercase tracking-tighter">Client<br />Dialogue.</h2>
          </div>
          <div className="flex items-center gap-10">
            <div className="text-right">
              <div className="text-4xl font-black italic tracking-tighter text-brand">{product.rating}</div>
              <div className="text-[10px] font-black uppercase tracking-widest opacity-40">Aggregate Rating</div>
            </div>
            <div className="h-12 w-px bg-border-main/20"></div>
            <div>
              <div className="text-4xl font-black italic tracking-tighter text-text-main">{product.reviewsCount}</div>
              <div className="text-[10px] font-black uppercase tracking-widest opacity-40">Verified Entries</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Reviews List */}
          <div className="space-y-12">
            {(!product.reviews || product.reviews.length === 0) ? (
              <div className="p-16 border-4 border-dashed border-border-main/5 text-center rounded-[3rem]">
                <p className="text-xl font-bold uppercase text-text-muted italic">No dialogue established for this object yet.</p>
              </div>
            ) : (
              <div className="space-y-8">
                {product.reviews.map((review) => (
                  <div key={review.id} className="p-10 bg-white/20 dark:bg-white/5 backdrop-blur-xl border border-border-main/10 rounded-[2.5rem] space-y-6">
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-border-main text-white flex items-center justify-center font-black italic rounded-xl">
                          {review.userName.charAt(0)}
                        </div>
                        <div>
                          <h4 className="text-sm font-black uppercase tracking-tight">{review.userName}</h4>
                          <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest">{review.createdAt}</p>
                        </div>
                      </div>
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={12} className={i < review.rating ? "fill-brand text-brand" : "text-stone-200"} />
                        ))}
                      </div>
                    </div>
                    <p className="text-lg font-bold uppercase tracking-tight leading-tight opacity-70 italic">
                      "{review.comment}"
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Review Form */}
          <div className="space-y-12">
            {!user ? (
              <div className="p-16 bg-border-main text-white rounded-[3rem] text-center space-y-6">
                <p className="text-xl font-bold uppercase italic">Authentication required to enter dialogue.</p>
                <Link to="/profile" className="inline-block bg-brand text-white px-12 py-5 text-xs font-black uppercase tracking-widest shadow-neo rounded-full">Sign In</Link>
              </div>
            ) : product.reviews?.some(r => r.userId === user?.id) ? (
              <div className="p-16 border-2 border-brand/20 bg-brand/5 text-brand rounded-[3rem] text-center">
                <CheckCircle2 size={32} className="mx-auto mb-6" />
                <p className="text-xl font-bold uppercase italic">Your entry has been recorded. Only one entry per member is permitted.</p>
              </div>
            ) : (
              <div className="p-12 border-2 border-border-main rounded-[3rem] space-y-10">
                <div className="space-y-2">
                  <h3 className="text-3xl font-black uppercase tracking-tighter italic">Submit_Entry</h3>
                  <p className="text-[10px] font-black uppercase tracking-widest text-text-muted">Object Valuation & Feedback</p>
                </div>

                <div className="space-y-8">
                  <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase tracking-widest text-stone-400">Rating_Level</label>
                    <div className="flex gap-4">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <motion.button
                          key={star}
                          whileHover={{ scale: 1.2 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => setRating(star)}
                          className="group"
                        >
                          <Star 
                            size={32} 
                            strokeWidth={3}
                            className={`${star <= rating ? "text-brand fill-brand" : "text-stone-200"}`} 
                          />
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase tracking-widest text-stone-400">Written_Feedback</label>
                    <textarea 
                      placeholder="Share your experience with this object..."
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      className="w-full h-40 bg-stone-100 border-2 border-transparent focus:border-brand p-6 rounded-2xl text-lg font-bold uppercase tracking-tight transition-all resize-none outline-none"
                    />
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleSubmitReview}
                    disabled={!comment.trim()}
                    className="w-full bg-brand text-white h-20 flex items-center justify-center text-sm font-black uppercase tracking-widest shadow-neo rounded-2xl disabled:opacity-50"
                  >
                    Authorize_Submission
                  </motion.button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Similar Products */}
      <div className="mt-32 pt-20 border-t-2 border-border-main space-y-16">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 sm:gap-10">
          <div className="space-y-4">
            <span className="text-[10px] sm:text-xs font-black uppercase tracking-[0.4em] text-brand">// DISCOVER_MORE</span>
            <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tighter leading-none">Similar<br />Objects.</h2>
          </div>
          <p className="text-text-muted max-w-sm text-sm font-bold uppercase tracking-tight leading-tight">
            Curated pieces from the {product.category} collection that resonate with the same artisanal spirit.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {mockProducts
            .filter(p => p.category === product.category && p.id !== product.id)
            .slice(0, 3)
            .map(similarProduct => (
              <ProductCard key={similarProduct.id} product={similarProduct} />
            ))}
        </div>
      </div>
    </div>
  );
};

const ProductsPage = () => (
  <div className="max-w-[1440px] mx-auto px-6 sm:px-10 py-20">
    <div className="space-y-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 sm:gap-10">
        <div className="space-y-4">
          <span className="text-[10px] sm:text-xs font-black uppercase tracking-[0.4em] text-brand">// BROWSE_ALL</span>
          <h1 className="text-6xl sm:text-8xl font-black uppercase tracking-tighter leading-[0.8]">Objects.</h1>
        </div>
        <p className="text-text-muted max-w-sm text-sm font-bold uppercase tracking-tight leading-tight">
          Explore our complete range of traditional Ethiopian luxury, from formal habesha kemis to modern interpretations.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
        {mockProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  </div>
);

const ProfilePage = () => {
  const { user, orders } = useUser();
  const [activeTab, setActiveTab] = React.useState<'orders' | 'wishlist'>('orders');

  if (!user) return null;

  return (
    <div className="max-w-[1440px] mx-auto px-6 sm:px-10 py-20">
      <div className="flex flex-col md:flex-row gap-24">
        {/* Sidebar */}
        <aside className="w-full md:w-80 space-y-12">
          <div className="space-y-6">
            <div className="w-24 h-24 bg-border-main text-white flex items-center justify-center text-4xl font-black italic">
              {user.displayName.charAt(0)}
            </div>
            <div className="space-y-2">
              <h1 className="text-4xl font-black uppercase tracking-tighter">{user.displayName}</h1>
              <p className="text-xs font-bold text-text-muted uppercase tracking-widest">{user.email}</p>
            </div>
          </div>

          <nav className="flex flex-col gap-6 pt-10 border-t-2 border-border-main">
            <button 
              onClick={() => setActiveTab('orders')}
              className={`flex items-center gap-4 text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'orders' ? 'text-brand italic translate-x-2' : 'text-text-muted hover:text-text-main'}`}
            >
              <History size={18} strokeWidth={3} />
              <span>Order history</span>
            </button>
            <button 
              onClick={() => setActiveTab('wishlist')}
              className={`flex items-center gap-4 text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'wishlist' ? 'text-brand italic translate-x-2' : 'text-text-muted hover:text-text-main'}`}
            >
              <HeartIcon size={18} strokeWidth={3} />
              <span>Personal wishlist</span>
            </button>
          </nav>

          <div className="p-8 bg-border-main text-white space-y-4 rounded-[2rem]">
            <div className="text-[10px] font-black uppercase tracking-widest opacity-40">Verified Status</div>
            <div className="text-2xl font-black uppercase tracking-tighter">Gold VNTG</div>
            <div className="w-full h-1 bg-white/10 overflow-hidden">
              <div className="w-2/3 h-full bg-brand"></div>
            </div>
            <p className="text-[10px] font-bold uppercase opacity-40">240pts until next tier</p>
          </div>
        </aside>

        {/* Content */}
        <main className="flex-1">
          {activeTab === 'orders' ? (
            <div className="space-y-16">
              <h2 className="text-7xl font-black uppercase tracking-tighter">Orders.</h2>
              {orders.length === 0 ? (
                <div className="border-4 border-dashed border-stone-200 p-24 text-center space-y-8">
                  <Package size={64} strokeWidth={1} className="mx-auto text-stone-200" />
                  <p className="text-xl font-bold uppercase text-stone-400 leading-tight">No objects currently in transit or arrival.</p>
                  <Link to="/products" className="inline-block bg-brand text-white px-12 py-5 text-xs font-black uppercase tracking-widest shadow-neo hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">Start Exploration</Link>
                </div>
              ) : (
                <div className="space-y-10">
                  {orders.map(order => (
                    <div key={order.id} className="border-2 border-border-main p-10 bg-white shadow-neo space-y-10 rounded-[2.5rem]">
                      <div className="flex flex-col md:flex-row justify-between pb-8 border-b border-stone-200 gap-10">
                        <div className="flex gap-16">
                          <div>
                            <p className="text-[10px] font-black uppercase tracking-widest text-stone-400 mb-2">Timestamp</p>
                            <p className="text-sm font-black uppercase">{new Date(order.createdAt).toLocaleDateString()}</p>
                          </div>
                          <div>
                            <p className="text-[10px] font-black uppercase tracking-widest text-stone-400 mb-2">Logistics_Status</p>
                            <p className="text-sm font-black uppercase italic text-brand">{order.status}</p>
                          </div>
                        </div>
                        <div>
                          <p className="text-[10px] font-black uppercase tracking-widest text-stone-400 mb-2">ID_Reference</p>
                          <p className="text-sm font-mono font-bold">#{order.id.toUpperCase()}</p>
                        </div>
                      </div>
                      <div className="space-y-4">
                        {order.items.map(item => (
                          <div key={item.id} className="flex justify-between items-center text-sm font-bold uppercase tracking-tight">
                            <span className="text-stone-500">{item.name} <span className="text-brand">x{item.quantity}</span></span>
                            <span className="font-mono">${item.price * item.quantity}.00</span>
                          </div>
                        ))}
                      </div>
                      <div className="flex justify-between pt-8 border-t-4 border-border-main">
                        <span className="text-xs font-black uppercase tracking-widest">Total Valuation</span>
                        <span className="text-3xl font-black italic tracking-tighter">${order.total}.00</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-16">
              <h2 className="text-7xl font-black uppercase tracking-tighter">Vault.</h2>
              {user.wishlist.length === 0 ? (
                <div className="border-4 border-dashed border-stone-200 p-24 text-center space-y-8">
                  <HeartIcon size={64} strokeWidth={1} className="mx-auto text-stone-200" />
                  <p className="text-xl font-bold uppercase text-stone-400 leading-tight">Your digital vault is empty.</p>
                  <Link to="/products" className="inline-block bg-brand text-white px-12 py-5 text-xs font-black uppercase tracking-widest shadow-neo hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">Browse Manifest</Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  {user.wishlist.map(id => {
                    const product = mockProducts.find(p => p.id === id);
                    return product ? <ProductCard key={product.id} product={product} /> : null;
                  })}
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

const CheckoutPage = () => {
  const { cart, cartTotal, clearCart } = useCart();
  const { addOrder, user } = useUser();
  const navigate = useNavigate();
  const [step, setStep] = React.useState<'shipping' | 'payment' | 'success'>('shipping');

  const handleCheckout = () => {
    if (step === 'shipping') setStep('payment');
    else if (step === 'payment') {
      const newOrder: Order = {
        id: `ord_${Math.random().toString(36).substr(2, 9)}`,
        userId: user?.id || 'guest',
        items: [...cart],
        total: cartTotal,
        status: 'processing',
        createdAt: new Date(),
        address: '123 Addis Ababa St, Ethiopia'
      };
      addOrder(newOrder);
      clearCart();
      setStep('success');
    }
  };

  if (cart.length === 0 && step !== 'success') {
    return <div className="p-24 text-center font-black uppercase text-4xl italic tracking-tighter">Your Bag is Empty.</div>;
  }

  return (
    <div className="max-w-[1440px] mx-auto px-6 sm:px-10 py-20">
      <div className="max-w-3xl mx-auto">
        <AnimatePresence mode="wait">
          {step === 'success' ? (
            <motion.div 
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center space-y-12 py-32 bg-white border-4 border-border-main shadow-neo rounded-[4rem]"
            >
              <div className="w-24 h-24 bg-brand text-white flex items-center justify-center mx-auto shadow-neo">
                <CheckCircle2 size={48} strokeWidth={3} />
              </div>
              <div className="space-y-4">
                <h1 className="text-7xl font-black uppercase italic tracking-tighter">Verified.</h1>
                <p className="text-xl font-bold uppercase text-stone-500 max-w-sm mx-auto leading-tight">Thank you for supporting artisanal craftsmanship. Your heritage pieces are being prepared.</p>
              </div>
              <div className="pt-8">
                <Link to="/profile" className="inline-block bg-text-main text-white px-16 py-6 text-sm font-black uppercase tracking-widest shadow-neo hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">Trace Logistics</Link>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="flow"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-16"
            >
              <div className="flex items-center justify-center gap-10">
                <div className={`flex items-center gap-4 ${step === 'shipping' ? 'text-text-main' : 'text-stone-300'}`}>
                  <MapPin size={24} strokeWidth={3} />
                  <span className="text-xs font-black uppercase tracking-widest">01_Shipping</span>
                </div>
                <div className="w-16 h-1 bg-stone-200"></div>
                <div className={`flex items-center gap-4 ${step === 'payment' ? 'text-text-main' : 'text-stone-300'}`}>
                  <CreditCard size={24} strokeWidth={3} />
                  <span className="text-xs font-black uppercase tracking-widest">02_Payment</span>
                </div>
              </div>

              <div className="bg-white border-2 border-border-main p-12 space-y-16 shadow-neo rounded-[3rem]">
                {step === 'shipping' ? (
                  <div className="space-y-12">
                    <h2 className="text-4xl font-black uppercase tracking-tighter">Delivery_Node</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                      <div className="space-y-3">
                        <label className="text-[10px] font-black uppercase tracking-widest text-stone-400">Full Name</label>
                        <input type="text" className="w-full border-b-2 border-stone-200 py-3 text-xl font-bold uppercase focus:border-brand transition-all bg-transparent" defaultValue={user?.displayName} />
                      </div>
                      <div className="space-y-3">
                        <label className="text-[10px] font-black uppercase tracking-widest text-stone-400">Logistics_Phone</label>
                        <input type="text" className="w-full border-b-2 border-stone-200 py-3 text-xl font-bold font-mono focus:border-brand transition-all bg-transparent" placeholder="+251 ..." />
                      </div>
                      <div className="md:col-span-2 space-y-3">
                        <label className="text-[10px] font-black uppercase tracking-widest text-stone-400">Global_Address</label>
                        <input type="text" className="w-full border-b-2 border-stone-200 py-3 text-xl font-bold uppercase focus:border-brand transition-all bg-transparent" placeholder="Line_1_Full_Street" />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-12">
                    <h2 className="text-4xl font-black uppercase tracking-tighter italic">Secure_Vault_Pay</h2>
                    <div className="bg-stone-50 p-10 border-2 border-border-main space-y-4">
                      <div className="flex items-center gap-6">
                        <div className="w-12 h-12 bg-border-main text-white flex items-center justify-center">
                          <CreditCard size={24} strokeWidth={2.5} />
                        </div>
                        <span className="text-xl font-black uppercase tracking-tighter">Terminal_01: Credit / Debit</span>
                      </div>
                    </div>
                    <div className="space-y-10">
                      <div className="space-y-3">
                        <label className="text-[10px] font-black uppercase tracking-widest text-stone-400">PAN_Number</label>
                        <input type="text" className="w-full border-b-2 border-stone-200 py-4 text-2xl font-mono font-bold focus:border-brand transition-all bg-transparent" placeholder="0000 0000 0000 0000" />
                      </div>
                      <div className="grid grid-cols-2 gap-10">
                        <div className="space-y-3">
                          <label className="text-[10px] font-black uppercase tracking-widest text-stone-400">Expiry_MM/YY</label>
                          <input type="text" className="w-full border-b-2 border-stone-200 py-3 text-xl font-mono font-bold focus:border-brand transition-all bg-transparent" placeholder="MM/YY" />
                        </div>
                        <div className="space-y-3">
                          <label className="text-[10px] font-black uppercase tracking-widest text-stone-400">CVV_Hash</label>
                          <input type="password" size={3} className="w-full border-b-2 border-stone-200 py-3 text-xl font-mono font-bold focus:border-brand transition-all bg-transparent" placeholder="***" />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="pt-10 flex flex-col sm:flex-row justify-between items-center gap-10 border-t-2 border-border-main">
                  <div className="space-y-1 text-center sm:text-left">
                    <p className="text-[10px] font-black uppercase tracking-widest text-stone-400">Final_Valuation</p>
                    <p className="text-5xl font-black italic tracking-tighter">${cartTotal}.00</p>
                  </div>
                  <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleCheckout}
                    className="w-full sm:w-auto bg-cart-accent text-white px-16 h-20 text-sm font-black uppercase tracking-widest shadow-neo transition-all rounded-2xl"
                  >
                    {step === 'shipping' ? 'Next: Payment' : 'Authorize_Purchase'}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

const CartPage = () => {
  const { cart, cartTotal, removeFromCart, updateQuantity } = useCart();
  
  return (
    <div className="max-w-[1440px] mx-auto px-6 sm:px-10 py-20">
      <h1 className="text-6xl sm:text-8xl font-black uppercase italic tracking-tighter mb-12 sm:mb-20">Bag.</h1>
      
      {cart.length === 0 ? (
        <div className="text-center py-24 sm:py-40 bg-transparent border-4 border-dashed border-text-muted/10 rounded-[3rem] flex flex-col items-center gap-8 sm:gap-10">
          <ShoppingBag size={64} className="text-text-muted opacity-20 sm:w-20 sm:h-20" strokeWidth={1} />
          <div className="space-y-4 px-6">
            <p className="text-xl sm:text-2xl font-black uppercase tracking-tight text-text-muted">Your bag is currently void.</p>
            <Link to="/products" className="inline-block text-[10px] sm:text-xs font-black uppercase tracking-[0.3em] text-brand border-b-2 border-brand pb-1">Browse Catalog</Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 lg:gap-24">
          <div className="lg:col-span-2 space-y-6 sm:space-y-8">
            {cart.map(item => (
              <div key={item.id} className="flex flex-col sm:flex-row gap-6 sm:gap-10 p-6 sm:p-8 bg-white/30 dark:bg-white/5 backdrop-blur-2xl border border-white/20 dark:border-white/10 rounded-[2.5rem] group transition-all">
                <div className="w-full sm:w-48 aspect-[3/4] bg-white dark:bg-black rounded-2xl overflow-hidden shadow-sm">
                  <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-105 group-hover:scale-100" referrerPolicy="no-referrer" />
                </div>
                <div className="flex-1 flex flex-col justify-between py-2">
                  <div className="flex justify-between items-start gap-6 sm:gap-10">
                    <div className="space-y-2">
                      <h3 className="text-2xl sm:text-4xl font-black uppercase tracking-tighter italic">{item.name}</h3>
                      <p className="text-[10px] sm:text-xs font-black uppercase tracking-widest text-brand">{item.category}</p>
                    </div>
                    <span className="text-xl sm:text-2xl font-black font-mono">${item.price}.00</span>
                  </div>
                  
                  <div className="flex justify-between items-center pt-10">
                    <div className="flex items-center h-12 bg-white dark:bg-stone-800 rounded-xl overflow-hidden shadow-sm">
                      <motion.button 
                        whileHover={{ backgroundColor: "var(--stone-100)" }}
                        className="dark:hover:bg-stone-700 w-12 h-full flex items-center justify-center transition-colors"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        <Minus size={16} strokeWidth={3} />
                      </motion.button>
                      <span className="w-12 text-center text-lg font-black font-mono">{item.quantity}</span>
                      <motion.button 
                        whileHover={{ backgroundColor: "var(--stone-100)" }}
                        className="dark:hover:bg-stone-700 w-12 h-full flex items-center justify-center transition-colors"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        <Plus size={16} strokeWidth={3} />
                      </motion.button>
                    </div>
                    <motion.button 
                      whileHover={{ scale: 1.1, color: "#ef4444" }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => removeFromCart(item.id)}
                      className="text-xs font-black uppercase tracking-widest text-text-muted hover:text-red-500 transition-colors"
                    >
                      Remove_Item
                    </motion.button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="bg-white/40 dark:bg-black/40 backdrop-blur-3xl border-2 border-border-main p-10 space-y-10 h-fit sticky top-32 shadow-neo rounded-[2.5rem]">
            <h2 className="text-xs font-black uppercase tracking-[0.4em] border-b-2 border-border-main pb-6">Summary_Valuation</h2>
            <div className="space-y-6">
              <div className="flex justify-between text-sm font-bold uppercase tracking-tight">
                <span className="text-stone-400">Subtotal_Val</span>
                <span>${cartTotal}.00</span>
              </div>
              <div className="flex justify-between text-sm font-bold uppercase tracking-tight">
                <span className="text-stone-400">Logistics_Fee</span>
                <span className="text-brand">Complimentary</span>
              </div>
              <div className="pt-8 border-t-2 border-border-main flex justify-between items-end">
                <span className="text-xs font-black uppercase tracking-widest">Total Valuation</span>
                <span className="text-4xl font-black italic tracking-tighter">${cartTotal}.00</span>
              </div>
            </div>
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link 
                to="/checkout"
                className="w-full flex items-center justify-center bg-cart-accent text-white h-20 text-sm font-black uppercase tracking-widest shadow-neo transition-all rounded-2xl"
              >
                Secure Checkout
              </Link>
            </motion.div>
            <div className="flex items-center justify-center gap-4 opacity-10 grayscale pt-6">
              <History size={20} strokeWidth={3} />
              <Package size={20} strokeWidth={3} />
              <MapPin size={20} strokeWidth={3} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <Router>
      <ThemeProvider>
        <UserProvider>
          <CartProvider>
            <div className="min-h-screen flex flex-col bg-page-bg pt-28">
              <Header />
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/products" element={<ProductsPage />} />
                <Route path="/product/:id" element={<ProductDetailPage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/checkout" element={<CheckoutPage />} />
              </Routes>
              
              <Footer />
            </div>
          </CartProvider>
        </UserProvider>
      </ThemeProvider>
    </Router>
  );
}
