import React from 'react';
import { Hero, HeroClass } from '../types';
import { Shield, Zap, Heart, Star, Pencil, Share2 } from 'lucide-react';

interface HeroDisplayProps {
  hero: Hero;
  onEdit?: () => void;
  onShare?: () => void;
}

const HeroDisplay: React.FC<HeroDisplayProps> = ({ hero, onEdit, onShare }) => {
  const progressPercent = Math.min(100, (hero.xp / hero.maxXp) * 100);

  const getClassColor = (hClass: HeroClass) => {
    switch (hClass) {
      case HeroClass.WARRIOR: return 'bg-red-100 text-red-600 border-red-200';
      case HeroClass.MAGE: return 'bg-blue-100 text-blue-600 border-blue-200';
      case HeroClass.ROGUE: return 'bg-emerald-100 text-emerald-600 border-emerald-200';
      case HeroClass.BARD: return 'bg-purple-100 text-purple-600 border-purple-200';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  const classStyle = getClassColor(hero.class);

  return (
    <div className="bg-white rounded-3xl p-6 shadow-xl border-4 border-white relative overflow-hidden">
      <div className={`absolute top-0 left-0 w-full h-24 ${classStyle} opacity-20`}></div>
      
      {/* Share Button (Top Right) */}
      {onShare && (
          <button 
            onClick={onShare}
            className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur-sm rounded-full shadow-sm hover:bg-white text-gray-400 hover:text-pastel-purple transition-colors z-20"
            title="Share Hero Card"
          >
              <Share2 className="w-5 h-5" />
          </button>
      )}
      
      <div className="relative z-10 flex flex-col md:flex-row items-center gap-6">
        {/* Avatar */}
        <div className="relative group cursor-pointer" onClick={onEdit}>
          <div className="w-28 h-28 rounded-full border-4 border-white shadow-lg overflow-hidden bg-gray-200 relative">
            <img 
              src={hero.avatarUrl} 
              alt={hero.name} 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            {onEdit && (
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Pencil className="w-8 h-8 text-white drop-shadow-md" />
                </div>
            )}
          </div>
          <div className="absolute -bottom-2 -right-2 bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded-full shadow border-2 border-white z-10">
            Lvl {hero.level}
          </div>
        </div>

        {/* Stats */}
        <div className="flex-1 w-full text-center md:text-left">
          <div className="flex flex-col md:flex-row md:items-center gap-2 mb-2 justify-center md:justify-start">
            <h2 className="text-2xl font-bold text-gray-800">{hero.name}</h2>
            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide border ${classStyle}`}>
              {hero.class}
            </span>
            {onEdit && (
                <button 
                onClick={onEdit} 
                className="md:hidden text-gray-400 hover:text-gray-600 p-1"
                aria-label="Edit Avatar"
                >
                    <Pencil className="w-4 h-4" />
                </button>
            )}
          </div>

          {/* XP Bar */}
          <div className="mb-4">
            <div className="flex justify-between text-xs text-gray-500 mb-1 font-semibold">
              <span>XP Progress</span>
              <span>{Math.floor(hero.xp)} / {hero.maxXp} XP</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-4 overflow-hidden border border-gray-100">
              <div 
                className="h-full bg-gradient-to-r from-pastel-purple to-pastel-pink transition-all duration-700 ease-out"
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>
          </div>

          {/* Stat Grid */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-red-50 p-2 rounded-xl flex flex-col items-center border border-red-100">
              <Heart className="w-5 h-5 text-red-400 mb-1" />
              <span className="text-xs text-gray-400 font-bold uppercase">Health</span>
              <span className="text-sm font-bold text-gray-700">{hero.health}/{hero.maxHealth}</span>
            </div>
            <div className="bg-yellow-50 p-2 rounded-xl flex flex-col items-center border border-yellow-100">
              <Star className="w-5 h-5 text-yellow-500 mb-1" />
              <span className="text-xs text-gray-400 font-bold uppercase">Gold</span>
              <span className="text-sm font-bold text-gray-700">{hero.gold}</span>
            </div>
             <div className="bg-blue-50 p-2 rounded-xl flex flex-col items-center border border-blue-100">
              <Zap className="w-5 h-5 text-blue-400 mb-1" />
              <span className="text-xs text-gray-400 font-bold uppercase">Streak</span>
              <span className="text-sm font-bold text-gray-700">Active</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroDisplay;