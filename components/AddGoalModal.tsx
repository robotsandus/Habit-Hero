import React, { useState } from 'react';
import { Target, X, Trophy, Grid, Plus, ChevronLeft, Check, ListChecks } from 'lucide-react';
import { PREDEFINED_GOALS } from './CharacterCreationModal';

interface AddGoalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (title: string, description: string, category: string, icon: string, predefinedQuests?: any[]) => void;
}

const EMOJI_OPTIONS = ['🏃', '💪', '🧠', '📚', '💰', '🎨', '🧘', '🥗', '🎸', '✈️', '🏠', '💻'];

const AddGoalModal: React.FC<AddGoalModalProps> = ({ isOpen, onClose, onAdd }) => {
  const [activeTab, setActiveTab] = useState<'custom' | 'browse'>('browse');
  const [selectedTemplate, setSelectedTemplate] = useState<typeof PREDEFINED_GOALS[0] | null>(null);
  
  // Custom Form State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('strength');
  const [selectedIcon, setSelectedIcon] = useState(EMOJI_OPTIONS[0]);

  if (!isOpen) return null;

  const handleSubmitCustom = () => {
    if (!title) return;
    onAdd(title, description, category, selectedIcon);
    resetForm();
    onClose();
  };

  const handleConfirmTemplate = () => {
    if (selectedTemplate) {
        onAdd(selectedTemplate.label, selectedTemplate.description || '', selectedTemplate.category, selectedTemplate.emoji, selectedTemplate.habits);
        onClose();
    }
  };

  const resetForm = () => {
      setTitle('');
      setDescription('');
      setSelectedIcon(EMOJI_OPTIONS[0]);
      setSelectedTemplate(null);
  };

  // If a template is selected, show the preview view
  if (selectedTemplate) {
      return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
            <div className="bg-white rounded-3xl w-full max-w-2xl h-[80vh] shadow-2xl animate-in fade-in zoom-in duration-300 overflow-hidden flex flex-col">
                {/* Preview Header */}
                <div className="bg-gray-50 border-b border-gray-100 p-6 flex items-center justify-between">
                    <button 
                        onClick={() => setSelectedTemplate(null)}
                        className="flex items-center gap-2 text-gray-500 font-bold text-sm hover:text-gray-800 transition-colors"
                    >
                        <ChevronLeft className="w-5 h-5" /> Back
                    </button>
                    <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full transition-colors text-gray-400">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-8">
                    <div className="text-center mb-8">
                        <div className="w-20 h-20 bg-gray-50 rounded-2xl flex items-center justify-center text-4xl mb-4 mx-auto shadow-sm border border-gray-100">
                            {selectedTemplate.emoji}
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900">{selectedTemplate.label}</h2>
                        <p className="text-gray-500 mt-2">{selectedTemplate.description}</p>
                    </div>

                    <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                         <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wide mb-4 flex items-center gap-2">
                            <ListChecks className="w-4 h-4" /> 
                            Campaign Quests ({selectedTemplate.habits.length})
                         </h3>
                         <div className="space-y-3">
                             {selectedTemplate.habits.map((habit, idx) => (
                                 <div key={idx} className="flex items-start gap-3 p-3 bg-white rounded-xl border border-gray-100">
                                     <div className="w-6 h-6 rounded-full bg-pastel-purple/10 flex items-center justify-center shrink-0 mt-0.5">
                                         <Check className="w-3 h-3 text-pastel-purple" />
                                     </div>
                                     <div>
                                         <div className="font-bold text-gray-800 text-sm">{habit.title}</div>
                                         <div className="text-xs text-gray-500">{habit.habit}</div>
                                     </div>
                                     <span className="ml-auto text-xs font-bold text-yellow-500">+{habit.xp} XP</span>
                                 </div>
                             ))}
                         </div>
                    </div>
                </div>

                <div className="p-6 border-t border-gray-100 bg-white">
                    <button 
                        onClick={handleConfirmTemplate}
                        className="w-full py-4 bg-gray-900 text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all text-lg flex items-center justify-center gap-2"
                    >
                        Start Campaign
                    </button>
                </div>
            </div>
        </div>
      );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-3xl w-full max-w-2xl p-0 shadow-2xl animate-in fade-in zoom-in duration-300 overflow-hidden flex flex-col max-h-[85vh]">
        
        {/* Header */}
        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <div className="flex items-center gap-3">
              <div className="bg-red-100 p-2 rounded-xl">
                  <Target className="w-6 h-6 text-red-500" />
              </div>
              <div>
                  <h2 className="text-xl font-bold text-gray-800">New Campaign</h2>
                  <p className="text-xs text-gray-500 font-medium">Define your next big achievement</p>
              </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-100 px-6 pt-2">
            <button 
                onClick={() => setActiveTab('browse')}
                className={`pb-3 px-4 text-sm font-bold border-b-2 transition-colors ${activeTab === 'browse' ? 'border-red-500 text-red-600' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
            >
                Browse Templates
            </button>
            <button 
                onClick={() => setActiveTab('custom')}
                className={`pb-3 px-4 text-sm font-bold border-b-2 transition-colors ${activeTab === 'custom' ? 'border-red-500 text-red-600' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
            >
                Custom Goal
            </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto">
            {activeTab === 'browse' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {PREDEFINED_GOALS.map((goal) => (
                        <button 
                            key={goal.id}
                            onClick={() => setSelectedTemplate(goal)}
                            className="flex flex-col items-center p-4 rounded-2xl border-2 border-gray-100 hover:border-red-200 hover:bg-red-50/30 transition-all group text-center"
                        >
                            <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center text-2xl mb-3 group-hover:scale-110 transition-transform shadow-sm">
                                {goal.emoji}
                            </div>
                            <h3 className="font-bold text-gray-800">{goal.label}</h3>
                            <p className="text-xs text-gray-500 mt-1 line-clamp-2">{goal.description}</p>
                            <div className="mt-3 text-[10px] font-bold uppercase text-gray-400 bg-gray-100 px-2 py-1 rounded">
                                {goal.habits.length} Quests Inside
                            </div>
                        </button>
                    ))}
                    <button 
                        onClick={() => setActiveTab('custom')}
                        className="flex flex-col items-center justify-center p-4 rounded-2xl border-2 border-dashed border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-all text-gray-400 hover:text-gray-600"
                    >
                        <Plus className="w-8 h-8 mb-2 opacity-50" />
                        <span className="font-bold text-sm">Create Custom</span>
                    </button>
                </div>
            ) : (
                <div className="space-y-4 max-w-md mx-auto">
                    <div>
                        <label className="block text-xs font-bold text-gray-400 mb-1 uppercase">Goal Title</label>
                        <input 
                        type="text" 
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="e.g. Run a Marathon"
                        className="w-full p-3 bg-gray-50 text-gray-900 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-2 focus:ring-red-400/20 outline-none font-bold placeholder:text-gray-300"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-gray-400 mb-1 uppercase">Description</label>
                        <textarea 
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="What do you want to achieve?"
                        className="w-full p-3 bg-gray-50 text-gray-900 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-2 focus:ring-red-400/20 outline-none text-sm placeholder:text-gray-300"
                        rows={3}
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-gray-400 mb-2 uppercase">Icon</label>
                        <div className="grid grid-cols-6 gap-2">
                        {EMOJI_OPTIONS.map(emoji => (
                            <button
                            key={emoji}
                            onClick={() => setSelectedIcon(emoji)}
                            className={`aspect-square flex items-center justify-center text-xl rounded-xl transition-all ${selectedIcon === emoji ? 'bg-red-100 ring-2 ring-red-400' : 'bg-gray-50 hover:bg-gray-100'}`}
                            >
                            {emoji}
                            </button>
                        ))}
                        </div>
                    </div>

                    <button 
                        onClick={handleSubmitCustom}
                        disabled={!title}
                        className="w-full py-3 px-4 bg-gray-900 text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all disabled:opacity-50 mt-4"
                    >
                        Create Goal
                    </button>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default AddGoalModal;