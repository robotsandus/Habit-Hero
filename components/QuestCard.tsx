import React, { useState } from 'react';
import { Quest } from '../types';
import { CheckCircle2, Circle, Flame, Sparkles, Pencil, Gift } from 'lucide-react';

interface QuestCardProps {
  quest: Quest;
  onComplete: (id: string) => void;
  onDelete: (id: string) => void;
  onAddNote?: (id: string) => void;
  goalIcon?: string;
  hasRewardChance?: boolean; // New prop
}

const QuestCard: React.FC<QuestCardProps> = ({ quest, onComplete, onDelete, onAddNote, goalIcon, hasRewardChance }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isCompleting, setIsCompleting] = useState(false);

  const handleComplete = () => {
    if (quest.completedToday) return;
    setIsCompleting(true);
    setTimeout(() => {
      onComplete(quest.id);
      setIsCompleting(false);
    }, 400);
  };

  const getDifficultyColor = (diff: string) => {
    switch (diff) {
      case 'easy': return 'text-green-600 bg-green-50 border border-green-100';
      case 'medium': return 'text-yellow-600 bg-yellow-50 border border-yellow-100';
      case 'hard': return 'text-red-600 bg-red-50 border border-red-100';
      default: return 'text-gray-500 bg-gray-50';
    }
  };

  const isCompleted = quest.completedToday;

  // Visual Styles
  const containerStyles = isCompleted
    ? 'bg-gray-50/80 border-gray-200 opacity-80'
    : 'bg-white border-transparent hover:border-indigo-100 hover:shadow-xl hover:-translate-y-1 hover:bg-gradient-to-br hover:from-white hover:to-indigo-50/30';

  const textStyle = isCompleted ? 'text-gray-400 line-through' : 'text-gray-800';

  return (
    <div 
      className={`relative group rounded-2xl p-5 shadow-sm transition-all duration-300 border-2 ${containerStyles}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex items-start gap-4">
        <button 
          onClick={handleComplete}
          disabled={isCompleted}
          className={`mt-1 transition-all duration-300 ${isCompleting ? 'scale-125 rotate-12' : 'hover:scale-110 active:scale-90'}`}
        >
          {isCompleted ? (
            <CheckCircle2 className="w-8 h-8 text-pastel-lavender/50" />
          ) : (
            <Circle className="w-8 h-8 text-gray-300 hover:text-pastel-purple hover:stroke-[2.5px] transition-colors" />
          )}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-start mb-1">
             <div className="flex flex-col">
                <h4 className={`text-lg font-bold ${textStyle} transition-colors truncate pr-2`}>{quest.title}</h4>
             </div>
             <span className={`px-2 py-0.5 rounded-lg text-[10px] font-bold uppercase tracking-wider whitespace-nowrap ${getDifficultyColor(quest.difficulty)}`}>
               {quest.difficulty}
             </span>
          </div>
          
          <p className={`text-sm ${isCompleted ? 'text-gray-300' : 'text-gray-500'} mb-3 line-clamp-2`}>
            {quest.description}
          </p>

          <div className={`flex items-center gap-4 text-xs font-semibold transition-colors ${isCompleted ? 'text-gray-300' : 'text-gray-400'}`}>
             <span className="flex items-center gap-1">
               <Sparkles className={`w-3 h-3 ${isCompleted ? 'text-gray-300' : 'text-yellow-400'}`} />
               {quest.xpReward} XP
             </span>
             {quest.streak > 0 && (
               <span className="flex items-center gap-1 text-orange-400">
                 <Flame className="w-3 h-3" />
                 {quest.streak}
               </span>
             )}
             
             {goalIcon && (
                 <span className="flex items-center gap-1 text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded ml-1" title="Linked Goal">
                     {goalIcon}
                 </span>
             )}
             
             {isCompleted && onAddNote && (
                 <button 
                    onClick={() => onAddNote(quest.id)}
                    className="flex items-center gap-1 text-pastel-lavender hover:text-pastel-purple transition-colors ml-auto"
                 >
                     <Pencil className="w-3 h-3" />
                     Detail
                 </button>
             )}
          </div>

          {/* Reward Indicator */}
          {!isCompleted && hasRewardChance && (
              <div className="mt-3 pt-3 border-t border-dashed border-gray-100 flex items-center gap-2 text-xs font-bold text-purple-600 animate-pulse">
                  <Gift className="w-3.5 h-3.5" />
                  <span>Reward Available: Mystery Item</span>
              </div>
          )}
        </div>
      </div>

      {!isCompleted && (
        <button 
          onClick={() => onDelete(quest.id)}
          className={`absolute top-2 right-2 p-2 text-gray-300 hover:text-red-400 hover:bg-red-50 rounded-full transition-all duration-200 ${isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2'}`}
          aria-label="Delete Quest"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
        </button>
      )}
    </div>
  );
};

export default QuestCard;