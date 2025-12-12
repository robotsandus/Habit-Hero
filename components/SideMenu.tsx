import React from 'react';
import { X, RefreshCw, Trash2, Map } from 'lucide-react';
import { Hero } from '../types';

interface SideMenuProps {
  isOpen: boolean;
  onClose: () => void;
  hero: Hero;
  onRestart: () => void;
  onReset: () => void;
}

const SideMenu: React.FC<SideMenuProps> = ({ isOpen, onClose, hero, onRestart, onReset }) => {
  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-[90] transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />
      
      {/* Panel */}
      <div className={`fixed top-0 left-0 bottom-0 w-80 bg-white shadow-2xl z-[100] transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6 h-full flex flex-col">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-800">Menu</h2>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <X className="w-6 h-6 text-gray-500" />
            </button>
          </div>

          <div className="mb-8 flex flex-col items-center text-center">
             <div className="w-20 h-20 rounded-full bg-gray-100 mb-3 overflow-hidden border-2 border-gray-100 shadow-md">
                <img src={hero.avatarUrl} alt={hero.name} className="w-full h-full object-cover" />
             </div>
             <h3 className="font-bold text-lg text-gray-800">{hero.name}</h3>
             <p className="text-sm text-gray-500">{hero.class} • Lvl {hero.level}</p>
          </div>

          <div className="space-y-3">
             <button 
               onClick={() => { onClose(); onRestart(); }}
               className="w-full flex items-center gap-3 p-4 rounded-xl bg-gray-50 hover:bg-gray-100 text-gray-700 font-bold transition-colors text-left border border-gray-100 hover:border-blue-200"
             >
                <div className="bg-white p-2 rounded-lg shadow-sm text-blue-500">
                    <Map className="w-5 h-5" />
                </div>
                <div>
                    <div className="text-sm">Restart Journey</div>
                    <div className="text-[10px] text-gray-400 font-normal">Re-open initial goal selection</div>
                </div>
             </button>

             <button 
               onClick={() => { 
                   if(confirm("This will delete ALL progress, heroes, and artifacts. This action cannot be undone.")) { 
                       onReset(); 
                       onClose(); 
                   } 
               }}
               className="w-full flex items-center gap-3 p-4 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 font-bold transition-colors text-left border border-red-100 hover:border-red-200"
             >
                <div className="bg-white p-2 rounded-lg shadow-sm text-red-500">
                    <Trash2 className="w-5 h-5" />
                </div>
                <div>
                    <div className="text-sm">Reset Data</div>
                    <div className="text-[10px] text-red-400 font-normal">Clear history and start fresh</div>
                </div>
             </button>
          </div>

          <div className="mt-auto pt-6 border-t border-gray-100">
             <p className="text-xs text-gray-400 text-center">Habit Hero v1.1</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default SideMenu;
