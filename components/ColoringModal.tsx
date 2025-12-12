import React, { useState } from 'react';
import { X, Palette, Download, RefreshCw } from 'lucide-react';
import { Artifact } from '../types';

interface ColoringModalProps {
  isOpen: boolean;
  onClose: () => void;
  artifact: Artifact;
}

const PALETTE = [
  '#ef4444', // Red
  '#f97316', // Orange
  '#eab308', // Yellow
  '#22c55e', // Green
  '#06b6d4', // Cyan
  '#3b82f6', // Blue
  '#a855f7', // Purple
  '#ec4899', // Pink
  '#78716c', // Stone
  '#1c1917', // Black
  '#ffffff', // White
];

// A simple geometric mandala SVG component that accepts click handlers
const MandalaSVG = ({ 
  colors, 
  onFill 
}: { 
  colors: Record<string, string>, 
  onFill: (id: string) => void 
}) => {
  const paths = [
    { id: 'c1', d: "M100,100 L100,0 A100,100 0 0,1 170.7,29.3 L100,100 Z" },
    { id: 'c2', d: "M100,100 L170.7,29.3 A100,100 0 0,1 200,100 L100,100 Z" },
    { id: 'c3', d: "M100,100 L200,100 A100,100 0 0,1 170.7,170.7 L100,100 Z" },
    { id: 'c4', d: "M100,100 L170.7,170.7 A100,100 0 0,1 100,200 L100,100 Z" },
    { id: 'c5', d: "M100,100 L100,200 A100,100 0 0,1 29.3,170.7 L100,100 Z" },
    { id: 'c6', d: "M100,100 L29.3,170.7 A100,100 0 0,1 0,100 L100,100 Z" },
    { id: 'c7', d: "M100,100 L0,100 A100,100 0 0,1 29.3,29.3 L100,100 Z" },
    { id: 'c8', d: "M100,100 L29.3,29.3 A100,100 0 0,1 100,0 L100,100 Z" },
    // Inner star
    { id: 's1', d: "M100,100 L100,50 L135,100 Z" },
    { id: 's2', d: "M100,100 L135,100 L100,135 Z" },
    { id: 's3', d: "M100,100 L100,135 L65,100 Z" },
    { id: 's4', d: "M100,100 L65,100 L100,50 Z" }
  ];

  return (
    <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-xl">
       <circle cx="100" cy="100" r="98" fill="white" stroke="#1f2937" strokeWidth="2" />
       {paths.map(p => (
         <path 
           key={p.id}
           d={p.d}
           fill={colors[p.id] || 'white'}
           stroke="#1f2937"
           strokeWidth="1.5"
           onClick={() => onFill(p.id)}
           className="cursor-pointer hover:opacity-90 transition-opacity"
         />
       ))}
       <circle cx="100" cy="100" r="10" fill={colors['center'] || 'white'} stroke="#1f2937" strokeWidth="2" onClick={() => onFill('center')} className="cursor-pointer"/>
    </svg>
  );
};

const ColoringModal: React.FC<ColoringModalProps> = ({ isOpen, onClose, artifact }) => {
  const [selectedColor, setSelectedColor] = useState(PALETTE[0]);
  const [fills, setFills] = useState<Record<string, string>>({});

  if (!isOpen) return null;

  const handleFill = (id: string) => {
    setFills(prev => ({ ...prev, [id]: selectedColor }));
  };

  const handleDownload = () => {
    alert("In a full version, this would download your masterpiece!");
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="bg-white rounded-3xl w-full max-w-4xl h-[85vh] shadow-2xl flex overflow-hidden animate-in fade-in zoom-in duration-300">
        
        {/* Sidebar Controls */}
        <div className="w-64 bg-gray-50 border-r border-gray-100 p-6 flex flex-col shrink-0">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <Palette className="w-5 h-5 text-pastel-purple" />
              Studio
            </h2>
            <p className="text-sm text-gray-500">{artifact.name}</p>
          </div>

          <div className="flex-1 overflow-y-auto">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-3 block">Palette</label>
            <div className="grid grid-cols-4 gap-3">
              {PALETTE.map(color => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`w-10 h-10 rounded-full border-2 transition-all ${selectedColor === color ? 'border-gray-800 scale-110 shadow-md' : 'border-transparent hover:scale-105'}`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>

          <div className="mt-auto space-y-3 pt-6 border-t border-gray-200">
             <button 
               onClick={() => setFills({})}
               className="w-full py-2 px-4 rounded-xl text-sm font-bold text-gray-600 bg-white border border-gray-200 hover:bg-gray-50 flex items-center justify-center gap-2"
             >
               <RefreshCw className="w-4 h-4" /> Reset
             </button>
             <button 
               onClick={handleDownload}
               className="w-full py-3 px-4 rounded-xl text-sm font-bold text-white bg-gray-900 hover:bg-gray-800 flex items-center justify-center gap-2"
             >
               <Download className="w-4 h-4" /> Save Art
             </button>
          </div>
        </div>

        {/* Canvas Area */}
        <div className="flex-1 bg-gray-100/50 p-8 flex items-center justify-center relative">
           <button onClick={onClose} className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-sm hover:bg-gray-100 transition-colors z-10">
              <X className="w-5 h-5 text-gray-500" />
           </button>
           
           <div className="w-full max-w-md aspect-square bg-white shadow-2xl rounded-xl p-8 transform transition-transform hover:scale-[1.02]">
              {/* If we had multiple SVGs, we'd switch here based on artifact ID */}
              <MandalaSVG colors={fills} onFill={handleFill} />
           </div>
        </div>

      </div>
    </div>
  );
};

export default ColoringModal;
