import React, { useState } from 'react';
import { Artifact } from '../types';
import { Lock, Landmark, Box, Brush, Cat, Check } from 'lucide-react';
import ColoringModal from './ColoringModal';

interface TreasuryProps {
  artifacts: Artifact[];
}

const Treasury: React.FC<TreasuryProps> = ({ artifacts }) => {
  const [activeTab, setActiveTab] = useState<'collection' | 'companions' | 'studio'>('collection');
  const [showCollectedOnly, setShowCollectedOnly] = useState(false);
  const [selectedColoringArtifact, setSelectedColoringArtifact] = useState<Artifact | null>(null);

  const filteredArtifacts = artifacts.filter(a => {
      // Tab filter
      const typeMatch = (() => {
          if (activeTab === 'collection') return a.type === 'landmark' || a.type === 'art';
          if (activeTab === 'companions') return a.type === 'companion';
          if (activeTab === 'studio') return a.type === 'coloring';
          return false;
      })();
      
      // Collected filter
      if (showCollectedOnly && !a.unlocked) return false;
      
      return typeMatch;
  });

  const unlockedCount = filteredArtifacts.filter(a => a.unlocked).length;

  return (
    <>
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 min-h-[500px] flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
            <Box className="w-5 h-5 text-pastel-pink" />
            Treasury
        </h3>
        <div className="flex items-center gap-2">
             <button 
                onClick={() => setShowCollectedOnly(!showCollectedOnly)}
                className={`text-[10px] font-bold px-2 py-1 rounded-full border transition-colors ${showCollectedOnly ? 'bg-green-100 text-green-700 border-green-200' : 'bg-gray-50 text-gray-400 border-gray-100'}`}
             >
                 {showCollectedOnly ? 'Showing Collected' : 'Show All'}
             </button>
             <span className="text-xs font-bold bg-pastel-cream text-yellow-700 px-3 py-1 rounded-full border border-yellow-100">
                {unlockedCount} / {filteredArtifacts.length}
            </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex p-1 bg-gray-50 rounded-xl mb-6">
          <button 
            onClick={() => setActiveTab('collection')}
            className={`flex-1 py-2 text-xs font-bold uppercase tracking-wide rounded-lg transition-all flex items-center justify-center gap-2 ${activeTab === 'collection' ? 'bg-white shadow text-gray-800' : 'text-gray-400 hover:text-gray-600'}`}
          >
              <Landmark className="w-4 h-4" /> World
          </button>
          <button 
            onClick={() => setActiveTab('companions')}
            className={`flex-1 py-2 text-xs font-bold uppercase tracking-wide rounded-lg transition-all flex items-center justify-center gap-2 ${activeTab === 'companions' ? 'bg-white shadow text-gray-800' : 'text-gray-400 hover:text-gray-600'}`}
          >
              <Cat className="w-4 h-4" /> Companions
          </button>
          <button 
            onClick={() => setActiveTab('studio')}
            className={`flex-1 py-2 text-xs font-bold uppercase tracking-wide rounded-lg transition-all flex items-center justify-center gap-2 ${activeTab === 'studio' ? 'bg-white shadow text-gray-800' : 'text-gray-400 hover:text-gray-600'}`}
          >
              <Brush className="w-4 h-4" /> Studio
          </button>
      </div>

      <div className="grid grid-cols-2 gap-4 content-start">
        {filteredArtifacts.length === 0 && (
            <div className="col-span-2 text-center py-10 text-gray-400 text-sm">
                {showCollectedOnly ? "No collected items yet." : "No items in this category yet. Keep questing!"}
            </div>
        )}
        {filteredArtifacts.map((artifact) => (
          <div 
            key={artifact.id} 
            className={`relative group aspect-[4/3] rounded-2xl overflow-hidden border-2 transition-all duration-500 bg-white ${artifact.unlocked ? 'border-yellow-200 shadow-md' : 'border-gray-200 border-dashed'}`}
          >
            {/* Image Layer */}
            <div className="w-full h-full bg-gray-50 relative">
                 <img 
                    src={artifact.imageUrl} 
                    alt={artifact.name} 
                    onError={(e) => {
                        e.currentTarget.style.display = 'none';
                    }}
                    // Removed grayscale and opacity to make locked items clear
                    className={`w-full h-full object-cover transition-transform duration-700 ${artifact.unlocked ? 'group-hover:scale-110' : ''}`} 
                />
            </div>
            
            {/* Status Overlays */}
            {!artifact.unlocked ? (
                // Locked State Overlay
                <div className="absolute inset-0 bg-black/20 backdrop-blur-[1px] flex flex-col items-center justify-center p-4 text-center">
                    <div className="bg-black/60 p-2 rounded-full mb-2 backdrop-blur-md">
                        <Lock className="w-4 h-4 text-white" />
                    </div>
                </div>
            ) : (
                // Unlocked Checkmark (Subtle)
                <div className="absolute top-2 right-2 bg-green-500 text-white p-1 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
                     <Check className="w-3 h-3" />
                </div>
            )}

            {/* Content Info (Always visible at bottom) */}
            <div className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-3 pt-6`}>
               <div className="flex items-end justify-between gap-1">
                 <div className="min-w-0 flex-1 text-left">
                    <h4 className="text-white text-xs font-bold truncate">
                        {artifact.name}
                    </h4>
                    <div className="flex items-center gap-1.5 mt-0.5">
                        <span className={`text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded-sm ${artifact.unlocked ? 'bg-yellow-400 text-yellow-900' : 'bg-gray-700 text-gray-300'}`}>
                            {artifact.rarity}
                        </span>
                    </div>
                 </div>
               </div>
               
               {/* Action Button for Coloring */}
               {artifact.type === 'coloring' && artifact.unlocked && (
                   <button 
                     onClick={(e) => {
                         e.stopPropagation();
                         setSelectedColoringArtifact(artifact);
                     }}
                     className="absolute bottom-3 right-3 bg-white text-gray-900 p-2 rounded-full shadow-lg hover:scale-110 transition-transform"
                     title="Open in Studio"
                   >
                       <Brush className="w-3 h-3" />
                   </button>
               )}
            </div>
          </div>
        ))}
      </div>
    </div>
    
    {selectedColoringArtifact && (
        <ColoringModal 
            isOpen={true} 
            onClose={() => setSelectedColoringArtifact(null)} 
            artifact={selectedColoringArtifact} 
        />
    )}
    </>
  );
};

export default Treasury;