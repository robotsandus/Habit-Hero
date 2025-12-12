import React from 'react';
import { Artifact } from '../types';
import { X, Star, Share2 } from 'lucide-react';

interface RewardModalProps {
  isOpen: boolean;
  onClose: () => void;
  artifact: Artifact;
  xpGained: number;
}

const RewardModal: React.FC<RewardModalProps> = ({ isOpen, onClose, artifact, xpGained }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
      <div className="bg-white rounded-3xl w-full max-w-sm p-1 overflow-hidden shadow-2xl animate-in zoom-in fade-in duration-300 relative">
        {/* Confetti Background Effect (CSS-based simple dots) */}
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]"></div>

        <div className="relative bg-gradient-to-b from-pastel-cream to-white rounded-[20px] p-6 text-center border border-white/50">
           <button onClick={onClose} className="absolute top-4 right-4 p-2 hover:bg-black/5 rounded-full transition-colors">
              <X className="w-5 h-5 text-gray-400" />
           </button>

           <div className="mb-6">
              <span className="inline-block px-3 py-1 rounded-full bg-yellow-100 text-yellow-700 text-xs font-bold uppercase tracking-wide mb-4 animate-bounce">
                  Quest Complete!
              </span>
              <h2 className="text-3xl font-black text-gray-800 mb-1">+{xpGained} XP</h2>
              <p className="text-gray-500 text-sm">You are growing stronger.</p>
           </div>

           {/* Reward Card */}
           <div className="bg-white rounded-2xl p-4 shadow-lg border border-yellow-100 mb-6 transform rotate-1 hover:rotate-0 transition-transform duration-300">
              <div className="w-full h-40 rounded-xl overflow-hidden mb-4 relative bg-gray-100">
                  <img src={artifact.imageUrl} alt={artifact.name} className="w-full h-full object-cover" />
                  <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-2 py-1 rounded-full">
                      {artifact.type === 'landmark' ? 'Landmark' : 'Artifact'}
                  </div>
              </div>
              <h3 className="text-lg font-bold text-gray-800">{artifact.name}</h3>
              <p className="text-xs text-gray-500 mt-1">{artifact.description}</p>
           </div>

           <button 
             onClick={onClose}
             className="w-full py-3 px-4 bg-gradient-to-r from-pastel-purple to-pastel-pink text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
           >
             <Star className="w-4 h-4 fill-white" />
             Claim Reward
           </button>
        </div>
      </div>
    </div>
  );
};

export default RewardModal;