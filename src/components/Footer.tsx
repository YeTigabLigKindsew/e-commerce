import React from 'react';
import { Github, Youtube, Twitter, Globe, Music, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useTheme } from '../context/ThemeContext.tsx';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { theme } = useTheme();

  const socialLinks = [
    { name: 'Github', icon: Github, href: '#', color: 'hover:text-white' },
    { name: 'Google', icon: Globe, href: '#', color: 'hover:text-blue-400' },
    { name: 'Youtube', icon: Youtube, href: '#', color: 'hover:text-red-500' },
    { name: 'Twitter', icon: Twitter, href: '#', color: 'hover:text-sky-400' },
    { name: 'TikTok', icon: Music, href: '#', color: 'hover:text-pink-500' },
  ];

  const footerLinks = [
    {
      title: 'Collections',
      links: ['Traditional Kemis', 'Modern Fusion', 'Artisanal Jewelry', 'The Archive']
    },
    {
      title: 'Provenance',
      links: ['Our Story', 'Master Weavers', 'Ethiopian Heritage', 'Global Impact']
    },
    {
      title: 'Service',
      links: ['Global Shipping', 'Size Guide', 'Member Benefits', 'Trace Logistics']
    },
    {
      title: 'Legal',
      links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Accessibility']
    }
  ];

  return (
    <footer className="bg-text-main text-page-bg pt-32 pb-16 border-t border-border-main overflow-hidden relative" id="main-footer">
      {/* Decorative Background Text */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 text-[20vw] font-black uppercase italic opacity-[0.02] whitespace-nowrap pointer-events-none">
        {theme === 'light' ? 'KINDSEW_MARKET' : 'VAULT_PROTOCOL'}
      </div>

      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 mb-24">
          <div className="space-y-12">
            <div className="space-y-6">
              <div className="text-6xl font-black italic tracking-tighter uppercase">
                {theme === 'light' ? 'KINDSEW' : 'THE_VAULT'}<span className="text-brand">.</span>
              </div>
              <p className="text-xl font-bold uppercase tracking-tight leading-tight max-w-md opacity-60">
                {theme === 'light' 
                  ? 'Honoring traditional craftsmanship through global distribution. We bridge the gap between master Ethiopian weavers.'
                  : 'Preserving ancestral weaving techniques in a digital landscape. A secure gateway to Ethiopian artisanal excellence.'}
              </p>
            </div>

            <div className="flex flex-wrap gap-6">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-12 h-12 flex items-center justify-center bg-page-bg/5 border border-page-bg/10 rounded-xl transition-all ${social.color}`}
                  aria-label={social.name}
                >
                  <social.icon size={20} strokeWidth={2.5} />
                </motion.a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-12 sm:gap-6">
            {footerLinks.map((section) => (
              <div key={section.title} className="space-y-8">
                <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-brand">{section.title}</h4>
                <ul className="space-y-4">
                  {section.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-xs font-bold uppercase tracking-widest opacity-40 hover:opacity-100 hover:text-brand transition-all flex items-center gap-1 group">
                        {link}
                        <ArrowUpRight size={10} className="opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-16 border-t border-page-bg/10 flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex flex-wrap justify-center gap-8 text-[10px] font-black uppercase tracking-[0.4em] opacity-40">
            <span>Direct_Ship</span>
            <span>Verified_Auth</span>
            <span>Curated_Heritage</span>
            <span>Global_Logistics</span>
          </div>
          
          <div className="flex flex-col items-center md:items-end gap-2">
            <p className="text-[10px] font-bold uppercase tracking-widest opacity-40">
              &copy; {currentYear} KINDSEW_MARKET_GRP // PDC_VAULT_001
            </p>
            <div className="flex gap-4 text-[8px] font-bold uppercase tracking-[0.2em] opacity-20">
              <span>Lng // 38.7578</span>
              <span>Lat // 9.0227</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
