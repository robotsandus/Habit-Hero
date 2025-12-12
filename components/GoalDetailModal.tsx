import React from 'react';
import { Goal, Quest } from '../types';
import { X, Trophy, Plus, TrendingUp } from 'lucide-react';
import QuestCard from './QuestCard';

interface GoalDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  goal: Goal;
  quests: Quest[];
  onAddQuest: () => void;
  onCompleteQuest: (id: string) => void;
  onDeleteQuest: (id: string) => void;
  onDeleteGoal: (id: string) => void;
}

const GoalDetailModal: React.FC<GoalDetailModalProps> = ({ 
  isOpen, onClose, goal, quests, onAddQuest, onCompleteQuest, onDeleteQuest, onDeleteGoal 
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white rounded-3xl w-full max-w-2xl h-[80vh] shadow-2xl animate-in zoom-in fade-in duration-300 flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-gray-50 to-white p-6 border-b border-gray-100 flex justify-between items-start shrink-0">
          <div className="flex items-center gap-4">
             <div className="w-16 h-16 bg-white rounded-2xl shadow-sm border border-gray-100 flex items-center justify-center text-4xl">
                 {goal.icon}
             </div>
             <div>
                 <h2 className="text-2xl font-bold text-gray-800">{goal.title}</h2>
                 <p className="text-gray-500 text-sm">{goal.description || "No description provided."}</p>
                 <div className="flex items-center gap-3 mt-2 text-xs font-bold text-gray-400 uppercase tracking-wide">
                    <span className="flex items-center gap-1 text-yellow-600 bg-yellow-50 px-2 py-0.5 rounded">
                        <Trophy className="w-3 h-3" /> {goal.xpEarned} XP Earned
                    </span>
                    <span className="flex items-center gap-1 text-green-600 bg-green-50 px-2 py-0.5 rounded">
                        <TrendingUp className="w-3 h-3" /> {goal.questsCompleted} Completed
                    </span>
                 </div>
             </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Quest List */}
        <div className="flex-1 overflow-y-auto p-6 bg-gray-50/50">
            <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-gray-700">Linked Quests</h3>
                <button 
                    onClick={onAddQuest}
                    className="flex items-center gap-1 text-xs font-bold bg-gray-900 text-white px-3 py-1.5 rounded-lg hover:bg-gray-800 transition-all"
                >
                    <Plus className="w-3 h-3" /> Add Quest
                </button>
            </div>

            <div className="space-y-3">
                {quests.length === 0 ? (
                    <div className="text-center py-10 border-2 border-dashed border-gray-200 rounded-xl">
                        <p className="text-gray-400 text-sm">No active quests linked to this goal.</p>
                        <button onClick={onAddQuest} className="text-blue-500 font-bold text-sm mt-2 hover:underline">Create one now</button>
                    </div>
                ) : (
                    quests.map(quest => (
                        <QuestCard 
                            key={quest.id} 
                            quest={quest} 
                            onComplete={onCompleteQuest} 
                            onDelete={onDeleteQuest}
                            // Simplified View for inside modal
                        />
                    ))
                )}
            </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-100 bg-white flex justify-between items-center text-xs text-gray-400">
             <span>Started on {new Date(goal.createdAt).toLocaleDateString()}</span>
             <button 
                onClick={() => {
                    if (confirm("Delete this goal? Linked quests will remain but be unlinked.")) {
                        onDeleteGoal(goal.id);
                        onClose();
                    }
                }}
                className="text-red-400 hover:text-red-600 font-bold"
             >
                 Delete Goal
             </button>
        </div>
      </div>
    </div>
  );
};

export default GoalDetailModal;