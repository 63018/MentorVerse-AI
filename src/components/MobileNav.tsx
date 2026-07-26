import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sparkles, Map, Bot, Award, Compass } from 'lucide-react';

export const MobileNav: React.FC = () => {
  const location = useLocation();

  const items = [
    { label: 'Home', path: '/dashboard', icon: Sparkles },
    { label: 'Roadmap', path: '/roadmap', icon: Map },
    { label: 'AI Mentor', path: '/mentor', icon: Bot },
    { label: 'Progress', path: '/progress', icon: Award },
    { label: 'Explore', path: '/', icon: Compass },
  ];

  return (
    <div
      id="mobile-bottom-nav"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#050505]/95 backdrop-blur-xl border-t border-white/10 px-2 py-2 flex items-center justify-around shadow-2xl"
    >
      {items.map((item) => {
        const Icon = item.icon;
        const active = location.pathname === item.path;
        return (
          <Link
            key={item.path}
            to={item.path}
            className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all duration-200 ${
              active
                ? 'text-indigo-400 font-semibold'
                : 'text-white/40 hover:text-white'
            }`}
          >
            <Icon className={`w-5 h-5 ${active ? 'text-indigo-400' : 'text-white/40'}`} />
            <span className="text-[10px] mt-0.5 tracking-wider uppercase font-bold">{item.label}</span>
          </Link>
        );
      })}
    </div>
  );
};
