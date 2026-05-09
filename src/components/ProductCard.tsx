import React from 'react';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { Product } from '../types.ts';
import { Link } from 'react-router-dom';
import { useUser } from '../context/UserContext.tsx';
import { useCart } from '../context/CartContext.tsx';

interface ProductCardProps {
  product: Product;
  key?: string | number;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { toggleWishlist, isInWishlist } = useUser();
  const { addToCart } = useCart();
  const isWishlisted = isInWishlist(product.id);

  return (
    <div className="group relative bg-white/40 dark:bg-black/40 backdrop-blur-2xl border border-white/20 dark:border-white/10 p-4 rounded-[3rem] hover:shadow-neo transition-all duration-300">
      <div className="aspect-[4/3] overflow-hidden bg-stone-100 border border-border-main relative rounded-[2.5rem]">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute bottom-4 right-4 flex gap-2 sm:translate-y-12 sm:group-hover:translate-y-0 transition-transform duration-300">
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => toggleWishlist(product.id)}
            className={`w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center transition-all rounded-xl shadow-neo backdrop-blur-md ${
              isWishlisted 
                ? 'bg-brand text-white' 
                : 'bg-white/80 dark:bg-black/40 text-text-main border border-white/20 dark:border-white/10 hover:bg-white dark:hover:bg-black/60'
            }`}
          >
            <Heart size={16} strokeWidth={2.5} className={isWishlisted ? 'fill-current' : ''} />
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => addToCart(product)}
            className="w-9 h-9 sm:w-10 sm:h-10 bg-cart-accent text-white flex items-center justify-center hover:opacity-90 transition-all rounded-xl shadow-neo"
          >
            <ShoppingBag size={16} strokeWidth={2.5} />
          </motion.button>
        </div>
        <div className="absolute top-4 left-4">
          <span className="bg-border-main text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 italic rounded-full">
            {product.category}
          </span>
        </div>
      </div>

      <div className="pt-6 space-y-3">
        <div className="flex justify-between items-start gap-4">
          <Link to={`/product/${product.id}`} className="flex-1">
            <h3 className="font-black uppercase text-xl text-text-main tracking-tighter leading-tight group-hover:text-brand transition-colors">
              {product.name}
            </h3>
          </Link>
          <span className="font-mono font-bold text-lg">
            ${product.price}.00
          </span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={10} className={i < Math.floor(product.rating) ? "fill-brand text-brand" : "text-stone-200"} />
            ))}
            <span className="text-[10px] font-bold text-text-muted ml-2 uppercase">REVIEWS_{product.reviewsCount}</span>
          </div>
          <div className="text-[10px] font-bold uppercase opacity-40">Stock: 0{product.stock}</div>
        </div>
        <p className="text-xs font-bold text-text-muted uppercase tracking-tight leading-tight line-clamp-1">{product.description}</p>
        <div className="pt-4">
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Link 
              to={`/product/${product.id}`}
              className="w-full flex items-center justify-center h-10 bg-cart-accent text-white text-[10px] font-black uppercase tracking-widest hover:opacity-90 transition-all shadow-neo rounded-xl"
            >
              View Details
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
