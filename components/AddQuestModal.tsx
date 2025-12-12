import React, { useState, useEffect } from 'react';
import { HeroClass, Goal } from '../types';
import { gamifyHabit } from '../services/geminiService';
import { Wand2, Loader2, X, Repeat, CalendarCheck, BookOpen, Brain, Map, Palette, Dumbbell, Zap, Sun, Clock, Calendar, Target, Lock } from 'lucide-react';

interface AddQuestModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (habit: string, title: string, description: string, difficulty: 'easy' | 'medium' | 'hard', xp: number, type: 'daily' | 'weekly' | 'hourly' | 'one-time', goalId?: string) => void;
  heroClass: HeroClass;
  goals?: Goal[];
  initialValues?: {
    habit: string;
    title: string;
    description: string;
    difficulty: 'easy' | 'medium' | 'hard';
    xp: number;
    category?: string;
    goalId?: string;
  } | null;
}

type CategoryType = 'custom' | 'reading' | 'meditation' | 'fitness' | 'outdoors' | 'creative' | 'ritual';

const AddQuestModal: React.FC<AddQuestModalProps> = ({ isOpen, onClose, onAdd, heroClass, goals = [], initialValues }) => {
  const [habitInput, setHabitInput] = useState('');
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');
  const [questType, setQuestType] = useState<'daily' | 'weekly' | 'hourly' | 'one-time'>('daily');
  const [category, setCategory] = useState<CategoryType>('custom');
  const [selectedGoalId, setSelectedGoalId] = useState<string>('');
  
  // Dynamic Fields State
  const [bookTitle, setBookTitle] = useState('');
  const [bookProgress, setBookProgress] = useState('');
  const [meditationStyle, setMeditationStyle] = useState('mindfulness');
  const [location, setLocation] = useState('');
  const [duration, setDuration] = useState('');
  const [creativeMedium, setCreativeMedium] = useState('');

  const [isLoading, setIsLoading] = useState(false);
  const [generatedQuest, setGeneratedQuest] = useState<{ title: string; description: string } | null>(null);

  const reset = () => {
    setHabitInput('');
    setDifficulty('easy');
    setQuestType('daily');
    setCategory('custom');
    setGeneratedQuest(null);
    setBookTitle('');
    setBookProgress('');
    setMeditationStyle('mindfulness');
    setLocation('');
    setDuration('');
    setCreativeMedium('');
    setSelectedGoalId('');
  };

  useEffect(() => {
    if (initialValues) {
        setHabitInput(initialValues.habit);
        setDifficulty(initialValues.difficulty);
        setQuestType('daily');
        if (initialValues.goalId) setSelectedGoalId(initialValues.goalId);
        
        setGeneratedQuest({
            title: initialValues.title,
            description: initialValues.description
        });
        
        // Infer category logic...
        if (initialValues.category === 'wisdom' && initialValues.habit.toLowerCase().includes('read')) setCategory('reading');
        else if (initialValues.category === 'spirit' && initialValues.habit.toLowerCase().includes('meditate')) setCategory('meditation');
        else if (initialValues.habit.toLowerCase().includes('walk') || initialValues.habit.toLowerCase().includes('run')) setCategory('outdoors');
        else if (initialValues.habit.toLowerCase().includes('paint') || initialValues.habit.toLowerCase().includes('music')) setCategory('creative');
        else if (initialValues.category === 'ritual') setCategory('ritual');
        else setCategory('custom');
    } else {
        reset();
    }
  }, [initialValues, isOpen]);

  if (!isOpen) return null;

  const handleGamify = async () => {
    if (!habitInput && category === 'custom') return;
    
    // Build the habit text based on category if custom input is empty
    let finalHabitText = habitInput;
    if (!finalHabitText) {
        if (category === 'reading') finalHabitText = `Read ${bookTitle || 'a book'}`;
        if (category === 'meditation') finalHabitText = `Meditate (${meditationStyle})`;
        if (category === 'outdoors') {
             const loc = location || 'outside';
             const time = duration ? ` for ${duration}` : '';
             finalHabitText = `Go to ${loc}${time}`;
        }
        if (category === 'creative') finalHabitText = `Practice ${creativeMedium || 'art'}`;
        if (category === 'ritual') finalHabitText = `Morning Ritual`;
    }

    setIsLoading(true);
    // Note: We cast questType to 'daily' or 'one-time' for Gemini service compatibility if strictly typed there, 
    // or assume service handles it stringly. The original service takes 'daily' | 'one-time'. 
    // For now, we map frequencies to 'daily' for AI generation context purposes.
    const serviceType = questType === 'one-time' ? 'one-time' : 'daily';
    
    const result = await gamifyHabit(finalHabitText, heroClass, difficulty, serviceType, {
        category,
        bookTitle,
        bookProgress,
        meditationStyle,
        location,
        duration,
        creativeMedium
    });

    setGeneratedQuest({
      title: result.title,
      description: result.description
    });
    setHabitInput(finalHabitText); // Sync input
    setIsLoading(false);
  };

  const handleSave = () => {
    const title = generatedQuest ? generatedQuest.title : habitInput;
    let desc = generatedQuest ? generatedQuest.description : 'A task for your journey.';
    if (!generatedQuest) {
        if (questType === 'daily') desc = 'A regular daily task.';
        if (questType === 'weekly') desc = 'A task to complete once a week.';
        if (questType === 'hourly') desc = 'A recurring hourly task.';
        if (questType === 'one-time') desc = 'A one-time adventure.';
    }
    
    // Calculate XP based on difficulty
    let xp = 10;
    if (difficulty === 'medium') xp = 20;
    if (difficulty === 'hard') xp = 35;

    onAdd(habitInput, title, desc, difficulty, xp, questType, selectedGoalId || undefined);
    reset();
    onClose();
  };

  const categories: { id: CategoryType; label: string; icon: React.ReactNode }[] = [
      { id: 'custom', label: 'Custom', icon: <Zap className="w-4 h-4" /> },
      { id: 'reading', label: 'Reading', icon: <BookOpen className="w-4 h-4" /> },
      { id: 'meditation', label: 'Meditate', icon: <Brain className="w-4 h-4" /> },
      { id: 'fitness', label: 'Fitness', icon: <Dumbbell className="w-4 h-4" /> },
      { id: 'outdoors', label: 'Outdoors', icon: <Map className="w-4 h-4" /> },
      { id: 'creative', label: 'Creative', icon: <Palette className="w-4 h-4" /> },
      { id: 'ritual', label: 'Rituals', icon: <Sun className="w-4 h-4" /> },
  ];

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-3xl w-full max-w-lg p-6 shadow-2xl animate-in fade-in zoom-in duration-300 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">New Adventure</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="space-y-6">
          
          {/* Category Selector */}
          <div>
            <label className="block text-xs font-bold text-gray-400 mb-2 uppercase tracking-wide">Category</label>
            <div className="flex flex-wrap gap-2">
                {categories.map(cat => (
                    <button
                        key={cat.id}
                        onClick={() => {
                            setCategory(cat.id);
                            if (cat.id !== 'custom' && habitInput === '') {
                                // Clear generated if switching categories
                                setGeneratedQuest(null);
                            }
                        }}
                        className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-bold transition-all border ${
                            category === cat.id 
                            ? 'bg-pastel-purple/10 border-pastel-purple text-purple-700' 
                            : 'bg-white border-gray-200 text-gray-500 hover:border-gray-300'
                        }`}
                    >
                        {cat.icon}
                        {cat.label}
                    </button>
                ))}
            </div>
          </div>

          {/* Dynamic Fields */}
          <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 space-y-4">
              
              {/* Fields for Reading, Meditation, etc. (omitted for brevity, assume same as before) */}
              {category === 'reading' && (
                  <div className="grid grid-cols-2 gap-4 animate-in slide-in-from-top-2">
                      <div className="col-span-2">
                          <label className="block text-xs font-bold text-gray-400 mb-1 uppercase">Book Title</label>
                          <input type="text" value={bookTitle} onChange={(e) => setBookTitle(e.target.value)} placeholder="e.g. The Hobbit" className="w-full p-3 bg-white text-gray-800 rounded-xl border border-gray-200 focus:border-pastel-purple focus:ring-2 focus:ring-pastel-purple/20 outline-none text-sm font-medium" />
                      </div>
                      <div className="col-span-2">
                          <label className="block text-xs font-bold text-gray-400 mb-1 uppercase">Where are you?</label>
                          <input type="text" value={bookProgress} onChange={(e) => setBookProgress(e.target.value)} placeholder="e.g. Chapter 4, Page 120" className="w-full p-3 bg-white text-gray-800 rounded-xl border border-gray-200 focus:border-pastel-purple focus:ring-2 focus:ring-pastel-purple/20 outline-none text-sm font-medium" />
                      </div>
                  </div>
              )}
              {category === 'meditation' && (
                  <div className="grid grid-cols-2 gap-4 animate-in slide-in-from-top-2">
                      <div className="col-span-2">
                          <label className="block text-xs font-bold text-gray-400 mb-1 uppercase">Style / Technique</label>
                          <select value={meditationStyle} onChange={(e) => setMeditationStyle(e.target.value)} className="w-full p-3 bg-white text-gray-800 rounded-xl border border-gray-200 focus:border-pastel-purple focus:ring-2 focus:ring-pastel-purple/20 outline-none text-sm font-medium">
                              <option value="mindfulness">Mindfulness</option>
                              <option value="guided">Guided</option>
                              <option value="breathing">Breathing</option>
                              <option value="zen">Zen</option>
                          </select>
                      </div>
                  </div>
              )}
               {category === 'outdoors' && (
                  <div className="space-y-4 animate-in slide-in-from-top-2">
                      <div>
                        <label className="block text-xs font-bold text-gray-400 mb-1 uppercase">Location / Route</label>
                        <input type="text" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="e.g. Central Park" className="w-full p-3 bg-white text-gray-800 rounded-xl border border-gray-200 focus:border-pastel-purple focus:ring-2 focus:ring-pastel-purple/20 outline-none text-sm font-medium"/>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-400 mb-1 uppercase">Duration</label>
                        <input type="text" value={duration} onChange={(e) => setDuration(e.target.value)} placeholder="e.g. 30 minutes" className="w-full p-3 bg-white text-gray-800 rounded-xl border border-gray-200 focus:border-pastel-purple focus:ring-2 focus:ring-pastel-purple/20 outline-none text-sm font-medium"/>
                      </div>
                  </div>
              )}
              {category === 'creative' && (
                   <div className="animate-in slide-in-from-top-2">
                   <label className="block text-xs font-bold text-gray-400 mb-1 uppercase">Instrument / Medium</label>
                   <input type="text" value={creativeMedium} onChange={(e) => setCreativeMedium(e.target.value)} placeholder="e.g. Guitar, Watercolor" className="w-full p-3 bg-white text-gray-800 rounded-xl border border-gray-200 focus:border-pastel-purple focus:ring-2 focus:ring-pastel-purple/20 outline-none text-sm font-medium"/>
               </div>
              )}
              {category === 'ritual' && (
                  <div className="p-3 bg-yellow-50 rounded-xl border border-yellow-100 text-xs text-yellow-800 font-medium animate-in slide-in-from-top-2">
                     Daily rituals are the foundation of your power.
                  </div>
              )}


              {/* Main Habit Input */}
              <div>
                <label className="block text-xs font-bold text-gray-400 mb-1 uppercase">
                    {category === 'custom' ? 'Core Task' : 'Or describe specific task'}
                </label>
                <input 
                type="text" 
                value={habitInput}
                onChange={(e) => setHabitInput(e.target.value)}
                placeholder={category === 'reading' ? "Read 10 pages..." : category === 'meditation' ? "Meditate for 10m..." : "e.g. Clean the garage"}
                className="w-full p-3 bg-white text-gray-800 rounded-xl border border-gray-200 focus:border-pastel-purple focus:ring-2 focus:ring-pastel-purple/20 transition-all outline-none font-medium"
                />
              </div>

              {/* Goal Selection */}
              {goals.length > 0 && (
                  <div className="animate-in slide-in-from-top-2">
                    <label className="block text-xs font-bold text-gray-400 mb-1 uppercase">Link to Goal (Optional)</label>
                    <div className="relative">
                        {initialValues?.goalId ? (
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        ) : (
                            <Target className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        )}
                        <select
                            value={selectedGoalId}
                            onChange={(e) => setSelectedGoalId(e.target.value)}
                            disabled={!!initialValues?.goalId}
                            className={`w-full pl-9 p-3 bg-white text-gray-800 rounded-xl border border-gray-200 outline-none text-sm font-medium appearance-none ${initialValues?.goalId ? 'bg-gray-100 text-gray-500 cursor-not-allowed' : 'focus:border-pastel-purple focus:ring-2 focus:ring-pastel-purple/20'}`}
                        >
                            <option value="">No specific goal</option>
                            {goals.map(g => (
                                <option key={g.id} value={g.id}>{g.icon} {g.title}</option>
                            ))}
                        </select>
                        {initialValues?.goalId && (
                            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-gray-400 uppercase tracking-wider bg-gray-200 px-2 py-0.5 rounded">
                                Locked
                            </span>
                        )}
                    </div>
                  </div>
              )}

          </div>

          <div className="flex flex-col gap-4">
             {/* Quest Type - EXPANDED */}
            <div className="">
                <label className="block text-xs font-bold text-gray-400 mb-2 uppercase">Frequency</label>
                <div className="grid grid-cols-4 gap-2 bg-gray-100 p-1 rounded-xl">
                    <button onClick={() => setQuestType('hourly')} className={`py-2 rounded-lg font-bold text-[10px] flex flex-col items-center gap-1 transition-all ${questType === 'hourly' ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
                        <Clock className="w-3 h-3" /> Hourly
                    </button>
                    <button onClick={() => setQuestType('daily')} className={`py-2 rounded-lg font-bold text-[10px] flex flex-col items-center gap-1 transition-all ${questType === 'daily' ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
                        <Sun className="w-3 h-3" /> Daily
                    </button>
                    <button onClick={() => setQuestType('weekly')} className={`py-2 rounded-lg font-bold text-[10px] flex flex-col items-center gap-1 transition-all ${questType === 'weekly' ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
                        <Calendar className="w-3 h-3" /> Weekly
                    </button>
                    <button onClick={() => setQuestType('one-time')} className={`py-2 rounded-lg font-bold text-[10px] flex flex-col items-center gap-1 transition-all ${questType === 'one-time' ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
                        <CalendarCheck className="w-3 h-3" /> One-Time
                    </button>
                </div>
            </div>

            {/* Difficulty */}
            <div className="">
                <label className="block text-xs font-bold text-gray-400 mb-2 uppercase">Difficulty</label>
                <div className="flex gap-1 bg-gray-100 p-1 rounded-xl">
                {(['easy', 'medium', 'hard'] as const).map((d) => (
                    <button
                    key={d}
                    onClick={() => setDifficulty(d)}
                    className={`flex-1 py-2 rounded-lg font-bold text-xs capitalize transition-all ${difficulty === d ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                    >
                    {d}
                    </button>
                ))}
                </div>
            </div>
          </div>

          {/* AI Generation Preview */}
          {generatedQuest && (
            <div className="bg-pastel-sky/30 p-4 rounded-xl border border-pastel-sky/50 animate-in slide-in-from-top-4 relative group">
              <h3 className="font-bold text-sky-800 mb-1 outline-none focus:border-b border-sky-400" contentEditable suppressContentEditableWarning onBlur={(e) => setGeneratedQuest({...generatedQuest, title: e.currentTarget.textContent || ''})}>{generatedQuest.title}</h3>
              <p className="text-sm text-sky-700 outline-none focus:border-b border-sky-400" contentEditable suppressContentEditableWarning onBlur={(e) => setGeneratedQuest({...generatedQuest, description: e.currentTarget.textContent || ''})}>{generatedQuest.description}</p>
              <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 text-[10px] text-sky-600 font-bold bg-white/50 px-2 rounded cursor-help">Click text to edit</div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 mt-4">
            <button 
              onClick={handleGamify}
              disabled={isLoading || (!habitInput && category === 'custom' && !bookTitle && !location)}
              className="flex-1 flex items-center justify-center gap-2 py-3 px-4 bg-gradient-to-r from-pastel-purple to-pastel-pink text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:hover:translate-y-0"
            >
              {isLoading ? <Loader2 className="animate-spin w-5 h-5" /> : <Wand2 className="w-5 h-5" />}
              {generatedQuest ? 'Regenerate' : 'Gamify It!'}
            </button>
            {generatedQuest && (
               <button 
               onClick={handleSave}
               className="flex-1 py-3 px-4 bg-gray-800 text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all"
             >
               Accept
             </button>
            )}
            {!generatedQuest && (
                <button 
                onClick={handleSave}
                disabled={!habitInput && category === 'custom'}
                className="px-6 py-3 bg-gray-200 text-gray-600 font-bold rounded-xl hover:bg-gray-300 transition-all"
                >
                Skip AI
                </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddQuestModal;