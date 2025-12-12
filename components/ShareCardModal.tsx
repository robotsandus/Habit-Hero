import React, { useRef } from 'react';
import { Hero, HeroClass } from '../types';
import { X, Download, Share2 } from 'lucide-react';

interface ShareCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  hero: Hero;
}

const ShareCardModal: React.FC<ShareCardModalProps> = ({ isOpen, onClose, hero }) => {
  const svgRef = useRef<SVGSVGElement>(null);

  if (!isOpen) return null;

  const handleDownload = () => {
    if (!svgRef.current) return;
    const svgData = new XMLSerializer().serializeToString(svgRef.current);
    const blob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `HabitHero-${hero.name.replace(/\s+/g, '-')}.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const colors = {
    [HeroClass.WARRIOR]: { bg: '#FEF2F2', accent: '#EF4444', text: '#991B1B' },
    [HeroClass.MAGE]: { bg: '#EFF6FF', accent: '#3B82F6', text: '#1E40AF' },
    [HeroClass.ROGUE]: { bg: '#ECFDF5', accent: '#10B981', text: '#065F46' },
    [HeroClass.BARD]: { bg: '#FAF5FF', accent: '#A855F7', text: '#6B21A8' },
  };

  const theme = colors[hero.class] || colors[HeroClass.WARRIOR];

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white rounded-3xl w-full max-w-2xl p-6 shadow-2xl animate-in fade-in zoom-in duration-300">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
             <Share2 className="w-6 h-6 text-pastel-lavender" />
             Share Your Hero
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="flex flex-col items-center gap-6">
            <div className="border border-gray-200 shadow-lg rounded-xl overflow-hidden">
                {/* 560x280 SVG Card */}
                <svg 
                    ref={svgRef}
                    width="560" 
                    height="280" 
                    viewBox="0 0 560 280" 
                    xmlns="http://www.w3.org/2000/svg"
                    style={{ backgroundColor: '#FEF9E7' }} // Pastel cream background
                >
                    {/* Background Pattern */}
                    <rect width="560" height="280" fill="#FEF9E7" />
                    <rect x="0" y="0" width="140" height="280" fill={theme.bg} />
                    <circle cx="560" cy="0" r="100" fill={theme.accent} opacity="0.1" />
                    <circle cx="0" cy="280" r="80" fill={theme.accent} opacity="0.1" />

                    {/* Logo */}
                    <text x="540" y="30" fontFamily="sans-serif" fontSize="14" fontWeight="bold" fill="#9CA3AF" textAnchor="end">HABIT HERO</text>

                    {/* Avatar Circle */}
                    <circle cx="70" cy="100" r="50" fill="white" stroke={theme.accent} strokeWidth="4" />
                    <image href={hero.avatarUrl} x="20" y="50" height="100" width="100" clipPath="inset(0% round 50px)" />
                    
                    {/* Class Badge */}
                    <rect x="30" y="160" width="80" height="24" rx="12" fill={theme.accent} />
                    <text x="70" y="177" fontFamily="sans-serif" fontSize="12" fontWeight="bold" fill="white" textAnchor="middle" style={{textTransform: 'uppercase'}}>{hero.class}</text>

                    {/* Content Right */}
                    <g transform="translate(160, 60)">
                        <text x="0" y="0" fontFamily="sans-serif" fontSize="32" fontWeight="800" fill="#1F2937">{hero.name}</text>
                        <text x="0" y="25" fontFamily="sans-serif" fontSize="16" fontWeight="600" fill="#6B7280">Level {hero.level} Adventurer</text>

                        {/* XP Bar */}
                        <g transform="translate(0, 45)">
                            <text x="0" y="-8" fontFamily="sans-serif" fontSize="12" fontWeight="bold" fill="#9CA3AF">XP Progress</text>
                            <rect x="0" y="0" width="360" height="12" rx="6" fill="#E5E7EB" />
                            <rect x="0" y="0" width={Math.max(12, 360 * (hero.xp / hero.maxXp))} height="12" rx="6" fill={theme.accent} />
                            <text x="360" y="-8" fontFamily="sans-serif" fontSize="12" fontWeight="bold" fill="#6B7280" textAnchor="end">{hero.xp} / {hero.maxXp}</text>
                        </g>

                        {/* Stats Grid */}
                        <g transform="translate(0, 90)">
                            {/* Health */}
                            <g>
                                <rect x="0" y="0" width="110" height="60" rx="8" fill="white" stroke="#FEE2E2" strokeWidth="2" />
                                <text x="55" y="20" fontFamily="sans-serif" fontSize="10" fontWeight="bold" fill="#EF4444" textAnchor="middle" style={{textTransform: 'uppercase'}}>Health</text>
                                <text x="55" y="45" fontFamily="sans-serif" fontSize="20" fontWeight="800" fill="#1F2937" textAnchor="middle">{hero.health}/{hero.maxHealth}</text>
                            </g>
                            
                            {/* Gold */}
                            <g transform="translate(125, 0)">
                                <rect x="0" y="0" width="110" height="60" rx="8" fill="white" stroke="#FEF3C7" strokeWidth="2" />
                                <text x="55" y="20" fontFamily="sans-serif" fontSize="10" fontWeight="bold" fill="#D97706" textAnchor="middle" style={{textTransform: 'uppercase'}}>Gold</text>
                                <text x="55" y="45" fontFamily="sans-serif" fontSize="20" fontWeight="800" fill="#1F2937" textAnchor="middle">{hero.gold}</text>
                            </g>

                             {/* Streak */}
                             <g transform="translate(250, 0)">
                                <rect x="0" y="0" width="110" height="60" rx="8" fill="white" stroke="#DBEAFE" strokeWidth="2" />
                                <text x="55" y="20" fontFamily="sans-serif" fontSize="10" fontWeight="bold" fill="#3B82F6" textAnchor="middle" style={{textTransform: 'uppercase'}}>Streak</text>
                                <text x="55" y="45" fontFamily="sans-serif" fontSize="20" fontWeight="800" fill="#1F2937" textAnchor="middle">Active</text>
                            </g>
                        </g>
                    </g>
                    
                    {/* Footer Url */}
                    <text x="540" y="265" fontFamily="sans-serif" fontSize="10" fontWeight="bold" fill="#D1D5DB" textAnchor="end">habithero.app</text>
                </svg>
            </div>
            
            <p className="text-sm text-gray-500 text-center max-w-md">
                This card is 560px x 280px (2:1 ratio), perfect for sharing on social media.
            </p>

            <button 
                onClick={handleDownload}
                className="w-full max-w-sm py-3 px-6 bg-gray-900 text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
            >
                <Download className="w-5 h-5" />
                Download Card (SVG)
            </button>
        </div>
      </div>
    </div>
  );
};

export default ShareCardModal;