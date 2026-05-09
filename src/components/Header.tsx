import React from 'react';
import { ShoppingCart, User, Heart, Menu, Search, X, Sun, Moon, LogOut, Upload } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.tsx';
import { useTheme } from '../context/ThemeContext.tsx';
import { useUser } from '../context/UserContext.tsx';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [isSearchOpen, setIsSearchOpen] = React.useState(false);
  const { cartCount } = useCart();
  const { theme, toggleTheme } = useTheme();
  const { user, login, logout } = useUser();

  const navLinks = [
    { name: 'Shop All', href: '/products' },
    { name: 'Collections', href: '/traditional' },
    { name: 'Wishlist', href: '/profile' },
  ];

  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-[1400px] bg-page-bg/80 backdrop-blur-xl border border-border-main h-20 flex items-center rounded-2xl shadow-neo transition-all duration-500">
      <div className="w-full px-6 sm:px-8 flex justify-between items-center">
        {/* Mobile Menu Button */}
        <div className="flex lg:hidden">
          <motion.button
            whileHover={{ scale: 1.1, backgroundColor: "var(--stone-100)" }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-text-main p-2 rounded-xl transition-colors"
            id="mobile-menu-toggle"
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </motion.button>
        </div>

        {/* Logo */}
        <div className="flex-shrink-0">
          <Link to="/" className="text-4xl font-black tracking-tighter uppercase italic group" id="header-logo">
            KINDSEW<span className="text-brand">.</span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className="text-xs font-bold uppercase tracking-widest hover:text-brand transition-colors relative"
            >
              {link.name}
            </Link>
          ))}
          {user?.role === 'superuser' && (
            <Link 
              to="/upload" 
              className="text-xs font-black uppercase tracking-widest text-brand border-2 border-brand px-4 py-2 rounded-xl hover:bg-brand hover:text-white transition-all flex items-center gap-2"
            >
              <Upload size={14} strokeWidth={3} />
              Upload_Node
            </Link>
          )}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-6">
          <div className="hidden lg:flex items-center mr-4">
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-brand/50">
              {theme === 'light' ? '// DAYLIGHT_MANIFEST' : '// NOCTURNAL_VAULT'}
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-4 mr-2">
            {!user ? (
              <>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => login('tigabkindsew@gmail.com', 'Tigab Kindsew')}
                  className="text-[10px] font-black uppercase tracking-widest px-4 py-2 bg-stone-100 dark:bg-stone-800 rounded-lg hover:bg-stone-200 dark:hover:bg-stone-700 transition-colors"
                >
                  Login
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => login('tigabkindsew@gmail.com', 'Tigab Kindsew')}
                  className="text-[10px] font-black uppercase tracking-widest px-4 py-2 bg-brand text-white rounded-lg hover:opacity-90 transition-all"
                >
                  Sign Up
                </motion.button>
              </>
            ) : (
              <div className="flex items-center gap-4">
                <div className="flex flex-col items-end">
                  <span className="text-[10px] font-bold uppercase opacity-50 tracking-tighter">Verified Auth</span>
                  <span className="text-xs font-black uppercase">{user.displayName}</span>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => logout()}
                  className="text-[10px] font-black uppercase tracking-widest px-0 py-2 hover:text-brand transition-colors flex items-center gap-1.5"
                >
                  <LogOut size={12} strokeWidth={3} />
                  Logout
                </motion.button>
              </div>
            )}
          </div>
          
          <div className="flex items-center gap-2">
            <motion.button 
              whileHover={{ scale: 1.1, backgroundColor: "var(--stone-100)" }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleTheme}
              className="hidden lg:flex w-10 h-10 items-center justify-center transition-colors rounded-xl text-text-main"
              id="theme-toggle"
            >
              {theme === 'light' ? <Moon size={18} strokeWidth={2.5} /> : <Sun size={18} strokeWidth={2.5} />}
            </motion.button>

            <motion.div 
              layout
              initial={{ width: 40 }}
              animate={{ width: isSearchOpen ? 280 : 40 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className={`h-10 flex items-center transition-colors rounded-xl overflow-hidden ${
                isSearchOpen ? 'border-2 border-brand bg-page-bg shadow-neo' : 'hover:bg-stone-100'
              }`}
            >
              <motion.button 
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="w-10 h-10 flex-shrink-0 flex items-center justify-center text-text-main"
                id="search-button"
              >
                {isSearchOpen ? <X size={18} strokeWidth={2.5} className="text-brand" /> : <Search size={18} strokeWidth={2.5} />}
              </motion.button>
              
              <AnimatePresence>
                {isSearchOpen && (
                  <motion.input
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    autoFocus
                    placeholder="SEARCH_CATALOG"
                    className="flex-1 bg-transparent border-none text-xs font-black uppercase tracking-widest outline-none px-2 placeholder:text-stone-300"
                  />
                )}
              </AnimatePresence>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Link 
                to="/cart" 
                className="w-10 h-10 flex items-center justify-center bg-cart-accent text-white hover:opacity-90 transition-all relative rounded-xl"
                id="cart-link"
              >
                <ShoppingCart size={18} strokeWidth={2.5} />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex items-center justify-center bg-brand text-white text-[10px] font-black w-5 h-5 rounded-lg border-2 border-page-bg">
                    {cartCount}
                  </span>
                )}
              </Link>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="hidden lg:block"
            >
              <Link 
                to="/profile" 
                className="w-10 h-10 bg-border-main text-white flex items-center justify-center font-black text-sm hover:bg-brand transition-colors rounded-xl"
                id="profile-link"
              >
                U
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-28 left-4 right-4 z-40 bg-page-bg/95 backdrop-blur-2xl border-2 border-border-main rounded-3xl p-8 sm:p-10 shadow-neo lg:hidden max-h-[calc(100vh-8rem)] overflow-y-auto"
            id="mobile-menu-container"
          >
            <div className="space-y-8 text-center relative">
              {user && (
                <button
                  onClick={() => {
                    logout();
                    setIsMenuOpen(false);
                  }}
                  className="absolute top-0 right-0 p-2 text-stone-400 hover:text-brand transition-colors flex items-center gap-2"
                >
                  <span className="text-[10px] font-black uppercase tracking-widest">Exit</span>
                  <LogOut size={18} strokeWidth={3} />
                </button>
              )}
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="block text-4xl sm:text-5xl font-black uppercase tracking-tighter hover:text-brand"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}

              {user?.role === 'superuser' && (
                <Link
                  to="/upload"
                  className="block text-4xl sm:text-5xl font-black uppercase tracking-tighter text-brand"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Direct_Upload
                </Link>
              )}

              <div className="pt-8 border-t border-border-main/10 flex flex-col gap-6">
                <div className="grid grid-cols-2 gap-4">
                  {/* mobile theme toggle */}
                  <div className="flex flex-col items-center gap-2">
                    <span className="text-[10px] font-black uppercase tracking-widest opacity-40">Appearance</span>
                    <button 
                      onClick={toggleTheme}
                      className="w-full h-16 flex items-center justify-center bg-stone-100 dark:bg-stone-800 rounded-2xl text-text-main border border-border-main/10 shadow-sm"
                    >
                      {theme === 'light' ? <Moon size={24} strokeWidth={2.5} /> : <Sun size={24} strokeWidth={2.5} />}
                    </button>
                  </div>

                  {/* mobile profile link */}
                  <div className="flex flex-col items-center gap-2">
                    <span className="text-[10px] font-black uppercase tracking-widest opacity-40">Profile</span>
                    <Link 
                      to="/profile" 
                      onClick={() => setIsMenuOpen(false)}
                      className="w-full h-16 bg-border-main text-white flex items-center justify-center font-black text-2xl rounded-2xl shadow-neo"
                    >
                      U
                    </Link>
                  </div>
                </div>

                {!user ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <button
                      onClick={() => {
                        login('tigabkindsew@gmail.com', 'Tigab Kindsew');
                        setIsMenuOpen(false);
                      }}
                      className="w-full py-5 text-sm font-black uppercase tracking-widest bg-stone-100 dark:bg-stone-800 rounded-xl"
                    >
                      Login
                    </button>
                    <button
                      onClick={() => {
                        login('tigabkindsew@gmail.com', 'Tigab Kindsew');
                        setIsMenuOpen(false);
                      }}
                      className="w-full py-5 text-sm font-black uppercase tracking-widest bg-brand text-white rounded-xl shadow-neo"
                    >
                      Sign Up
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="text-center space-y-1">
                      <p className="text-[10px] font-black uppercase tracking-widest opacity-40">Active Session</p>
                      <p className="text-sm font-black uppercase text-brand">{user.displayName}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
