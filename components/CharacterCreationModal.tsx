import React, { useState, useMemo, useEffect } from 'react';
import { Hero, HeroClass, Quest, Goal } from '../types';
import { 
  Shield, Zap, Heart, Music, Wand2, Sword, Coins, 
  ArrowRight, Check, X, Plus, ChevronRight,
  Dumbbell, Footprints, BookOpen, Brain, Leaf, 
  PiggyBank, Briefcase, Code, Palette, PenTool, 
  Sun, Home, PhoneOff, Phone, 
  BedDouble, GlassWater, Trophy, GraduationCap, Laptop, Sparkles, ChevronLeft, Target
} from 'lucide-react';

interface CharacterCreationModalProps {
  isOpen: boolean;
  onComplete: (hero: Hero, initialQuests: Quest[], initialGoals: Goal[]) => void;
}

// --- CONSTANTS & DATA ---

const CLASSES = [
  {
    id: HeroClass.WARRIOR,
    name: 'Warrior',
    description: 'A master of combat with high endurance.',
    icon: <Sword className="w-6 h-6" />,
    stats: { health: 75, xpBonus: 0, goldBonus: 0 },
    bonus: 'Start with +25 Max Health',
    color: 'bg-red-50 text-red-700 border-red-200'
  },
  {
    id: HeroClass.MAGE,
    name: 'Mage',
    description: 'A scholar seeking knowledge and wisdom.',
    icon: <Wand2 className="w-6 h-6" />,
    stats: { health: 40, xpBonus: 0.20, goldBonus: 0 },
    bonus: '+20% XP Gain from all sources',
    color: 'bg-blue-50 text-blue-700 border-blue-200'
  },
  {
    id: HeroClass.ROGUE,
    name: 'Rogue',
    description: 'A cunning adventurer with an eye for treasure.',
    icon: <Coins className="w-6 h-6" />,
    stats: { health: 50, xpBonus: 0, goldBonus: 0.25 },
    bonus: '+25% Gold Gain',
    color: 'bg-emerald-50 text-emerald-700 border-emerald-200'
  },
  {
    id: HeroClass.BARD,
    name: 'Bard',
    description: 'A charismatic performer who learns quickly.',
    icon: <Music className="w-6 h-6" />,
    stats: { health: 45, xpBonus: 0.10, goldBonus: 0.10 },
    bonus: '+10% XP and +10% Gold',
    color: 'bg-purple-50 text-purple-700 border-purple-200'
  }
];

export const PREDEFINED_GOALS = [
    // Health & Fitness
    { 
        id: 'g_run', label: 'Run a Marathon', category: 'strength', icon: <Footprints />, emoji: '🏃',
        description: 'Train your endurance and speed to complete a 42km run.',
        habits: [
            { title: 'Base Miles', description: 'Run 3km at easy pace.', habit: 'Run 3km', xp: 25, diff: 'medium' },
            { title: 'Long Run', description: 'Weekly endurance test.', habit: 'Run 10km', xp: 50, diff: 'hard' },
            { title: 'Limber Up', description: 'Dynamic stretching routine.', habit: 'Stretch 10m', xp: 10, diff: 'easy' },
            { title: 'Hydration Station', description: 'Drink water post-run.', habit: 'Drink 500ml Water', xp: 5, diff: 'easy' },
            { title: 'Core Strength', description: 'Planks and situps.', habit: 'Core Workout 15m', xp: 20, diff: 'medium' },
            { title: 'Recovery Sleep', description: 'Get 8 hours rest.', habit: 'Sleep 8h', xp: 20, diff: 'medium' },
            { title: 'Protein Loading', description: 'Eat high protein meal.', habit: 'Healthy Meal', xp: 15, diff: 'easy' },
            { title: 'Gear Check', description: 'Prep running gear.', habit: 'Prep Clothes', xp: 5, diff: 'easy' }
        ]
    },
    { 
        id: 'g_muscle', label: 'Build Muscle', category: 'strength', icon: <Dumbbell />, emoji: '💪',
        description: 'Sculpt your physique through resistance training and nutrition.',
        habits: [
            { title: 'Iron Temple', description: 'Heavy lifting session.', habit: 'Gym Workout 45m', xp: 35, diff: 'hard' },
            { title: 'Protein Shake', description: 'Fuel the gains.', habit: 'Drink Protein', xp: 10, diff: 'easy' },
            { title: 'Calorie Surplus', description: 'Track macros.', habit: 'Track Food', xp: 15, diff: 'medium' },
            { title: 'Creatine Monolith', description: 'Take supplements.', habit: 'Take Creatine', xp: 5, diff: 'easy' },
            { title: 'Leg Day', description: 'Do not skip it.', habit: 'Squats/Deadlifts', xp: 40, diff: 'hard' },
            { title: 'Mobility', description: 'Foam rolling.', habit: 'Foam Roll 10m', xp: 10, diff: 'easy' },
            { title: 'Rest Day', description: 'Active recovery.', habit: 'Walk 20m', xp: 10, diff: 'easy' },
            { title: 'Sleep of Giants', description: 'Maximize HGH.', habit: 'Sleep 8h', xp: 20, diff: 'medium' }
        ]
    },
    
    // Wisdom & Study
    { 
        id: 'g_code', label: 'Master Coding', category: 'wisdom', icon: <Code />, emoji: '💻',
        description: 'Become a digital wizard by mastering algorithms and building projects.',
        habits: [
            { title: 'Code Kata', description: 'Solve one algorithm.', habit: 'LeetCode Problem', xp: 20, diff: 'medium' },
            { title: 'Builder', description: 'Work on side project.', habit: 'Code Project 1h', xp: 30, diff: 'hard' },
            { title: 'Documentation', description: 'Read the manual.', habit: 'Read Docs 15m', xp: 10, diff: 'easy' },
            { title: 'Tutorial Watch', description: 'Learn new stack.', habit: 'Watch Tutorial', xp: 15, diff: 'medium' },
            { title: 'Git Commit', description: 'Push code daily.', habit: 'Commit to Github', xp: 10, diff: 'easy' },
            { title: 'Touch Typing', description: 'Improve speed.', habit: 'Typing Test', xp: 5, diff: 'easy' },
            { title: 'Code Review', description: 'Read others code.', habit: 'Read Open Source', xp: 15, diff: 'medium' },
            { title: 'Debug Session', description: 'Fix one bug.', habit: 'Fix Bug', xp: 25, diff: 'hard' }
        ]
    },
    { 
        id: 'g_lang', label: 'Learn Language', category: 'wisdom', icon: <Brain />, emoji: '🗣️',
        description: 'Unlock new worlds by learning to speak a foreign tongue.',
        habits: [
            { title: 'Duolingo', description: 'Keep the owl happy.', habit: 'Duolingo 15m', xp: 10, diff: 'easy' },
            { title: 'Flashcards', description: 'Anki review.', habit: 'Review 20 cards', xp: 15, diff: 'medium' },
            { title: 'Listening', description: 'Podcast/Audio.', habit: 'Listen 20m', xp: 15, diff: 'medium' },
            { title: 'Speaking', description: 'Talk to self/partner.', habit: 'Speak 5m', xp: 20, diff: 'hard' },
            { title: 'Grammar', description: 'Study rules.', habit: 'Textbook 1 chapter', xp: 25, diff: 'hard' },
            { title: 'Journaling', description: 'Write in target lang.', habit: 'Write 3 sentences', xp: 15, diff: 'medium' },
            { title: 'Vocab Hunt', description: 'Learn 5 new words.', habit: '5 New Words', xp: 10, diff: 'easy' },
            { title: 'Media Consumption', description: 'Watch show/movie.', habit: 'Watch Episode', xp: 15, diff: 'medium' }
        ]
    },

    // Career & Wealth
    { 
        id: 'g_career', label: 'Career Growth', category: 'wisdom', icon: <Briefcase />, emoji: '💼',
        description: 'Climb the professional ladder and achieve your ambitions.',
        habits: [
            { title: 'Deep Work', description: 'Distraction free block.', habit: 'Focus Work 90m', xp: 30, diff: 'hard' },
            { title: 'Networking', description: 'Reach out to one person.', habit: 'Send Message/Email', xp: 15, diff: 'medium' },
            { title: 'Skill Up', description: 'Online course.', habit: 'Course 30m', xp: 20, diff: 'medium' },
            { title: 'Inbox Zero', description: 'Clear communications.', habit: 'Clear Email', xp: 10, diff: 'easy' },
            { title: 'Planning', description: 'Set tomorrow\'s agenda.', habit: 'Plan Day', xp: 10, diff: 'easy' },
            { title: 'LinkedIn', description: 'Post or engage.', habit: 'Social Engage', xp: 5, diff: 'easy' },
            { title: 'Reading', description: 'Industry news.', habit: 'Read News 15m', xp: 10, diff: 'easy' },
            { title: 'Mentorship', description: 'Help or be helped.', habit: 'Seek/Give Feedback', xp: 20, diff: 'hard' }
        ]
    },
    { 
        id: 'g_finance', label: 'Financial Freedom', category: 'wisdom', icon: <PiggyBank />, emoji: '💰',
        description: 'Master your money and build lasting wealth.',
        habits: [
            { title: 'Expense Tracking', description: 'Log every penny.', habit: 'Log Expenses', xp: 10, diff: 'easy' },
            { title: 'No Spend Day', description: 'Keep the wallet closed.', habit: 'Spend $0', xp: 25, diff: 'hard' },
            { title: 'Pack Lunch', description: 'Avoid takeout.', habit: 'Bring Lunch', xp: 15, diff: 'medium' },
            { title: 'Invest', description: 'Auto-transfer savings.', habit: 'Check Investments', xp: 5, diff: 'easy' },
            { title: 'Budget Review', description: 'Weekly checkin.', habit: 'Review Budget', xp: 15, diff: 'medium' },
            { title: 'Side Hustle', description: 'Work on extra income.', habit: 'Hustle 1h', xp: 25, diff: 'hard' },
            { title: 'Read Finance', description: 'Learn markets.', habit: 'Read Market News', xp: 10, diff: 'easy' },
            { title: 'Cancel Sub', description: 'Audit subscriptions.', habit: 'Audit Bills', xp: 20, diff: 'one-time' }
        ]
    },

    // Life & Spirit
    { 
        id: 'g_mind', label: 'Mindfulness', category: 'spirit', icon: <Sun />, emoji: '🧘',
        description: 'Find inner peace and clarity in a chaotic world.',
        habits: [
            { title: 'Meditate', description: 'Focus on breath.', habit: 'Meditate 10m', xp: 15, diff: 'medium' },
            { title: 'Gratitude', description: 'Write 3 things.', habit: 'Gratitude Log', xp: 10, diff: 'easy' },
            { title: 'Nature Walk', description: 'Disconnect.', habit: 'Walk Outside 20m', xp: 15, diff: 'easy' },
            { title: 'No Phone', description: 'Morning routine.', habit: 'No Phone 1st Hour', xp: 20, diff: 'medium' },
            { title: 'Journal', description: 'Brain dump.', habit: 'Journal 1 Page', xp: 15, diff: 'medium' },
            { title: 'Kindness', description: 'Do one good deed.', habit: 'Random Act of Kindness', xp: 20, diff: 'medium' },
            { title: 'Breathing', description: 'Box breathing.', habit: 'Breathwork 5m', xp: 5, diff: 'easy' },
            { title: 'Visualization', description: 'See your success.', habit: 'Visualize 5m', xp: 10, diff: 'easy' }
        ]
    },
    { 
        id: 'g_art', label: 'Creative Life', category: 'spirit', icon: <Palette />, emoji: '🎨',
        description: 'Unleash your inner artist and express yourself.',
        habits: [
            { title: 'Daily Sketch', description: 'Put pen to paper.', habit: 'Sketch 15m', xp: 15, diff: 'easy' },
            { title: 'Writing', description: 'Word count goal.', habit: 'Write 500 words', xp: 25, diff: 'hard' },
            { title: 'Read Fiction', description: 'Fuel imagination.', habit: 'Read 1 Chapter', xp: 15, diff: 'medium' },
            { title: 'Practice Craft', description: 'Hone skills.', habit: 'Practice 30m', xp: 20, diff: 'medium' },
            { title: 'Artist Date', description: 'Solo excursion.', habit: 'Visit Gallery/Park', xp: 30, diff: 'weekly' },
            { title: 'Share Work', description: 'Post online.', habit: 'Post Creation', xp: 20, diff: 'hard' },
            { title: 'Study Master', description: 'Analyze a pro.', habit: 'Study Reference', xp: 10, diff: 'easy' },
            { title: 'Brainstorm', description: 'Idea generation.', habit: 'List 10 Ideas', xp: 10, diff: 'easy' }
        ]
    }
];

// --- COMPONENT ---

const CharacterCreationModal: React.FC<CharacterCreationModalProps> = ({ isOpen, onComplete }) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  
  // Step 1 State: Goals
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);

  // Step 2 State: Identity
  const [name, setName] = useState('');
  const [selectedClass, setSelectedClass] = useState<HeroClass | null>(null);

  // Step 3 State: Review
  // We include sourceGoalId to track which goal generated which habit
  const [customHabits, setCustomHabits] = useState<{id: string, title: string, habit: string, xp: number, diff: string, type: 'daily'|'weekly'|'one-time', sourceGoalId?: string}[]>([]);
  const [newHabitInput, setNewHabitInput] = useState('');

  // Reset state when opened
  useEffect(() => {
    if (isOpen) {
        setStep(1);
        setSelectedGoals([]);
        setName('');
        setSelectedClass(null);
        setCustomHabits([]);
        setNewHabitInput('');
    }
  }, [isOpen]);

  // Generate initial habits when entering Step 3
  useMemo(() => {
    if (step === 3 && customHabits.length === 0) {
        const generated: any[] = [];
        
        selectedGoals.forEach(gId => {
            const goal = PREDEFINED_GOALS.find(g => g.id === gId);
            if (goal) {
                // Add all habits from this goal
                goal.habits.forEach((h, idx) => {
                    generated.push({
                        id: `gen_${Date.now()}_${gId}_${idx}`,
                        title: h.title,
                        habit: h.habit,
                        xp: h.xp,
                        diff: h.diff,
                        type: h.diff === 'weekly' ? 'weekly' : 'daily',
                        sourceGoalId: gId
                    });
                });
            }
        });
        setCustomHabits(generated);
    }
  }, [step, selectedGoals]);

  if (!isOpen) return null;

  // -- HANDLERS --

  const handleNextStep = () => {
    if (step === 1 && selectedGoals.length > 0) setStep(2);
    else if (step === 2 && name && selectedClass) setStep(3);
  };

  const handleBack = () => {
    if (step > 1) setStep(prev => (prev - 1) as 1 | 2);
  };

  const toggleGoal = (id: string) => {
    setSelectedGoals(prev => 
        prev.includes(id) ? prev.filter(g => g !== id) : [...prev, id]
    );
  };

  const removeHabit = (id: string) => {
    setCustomHabits(prev => prev.filter(h => h.id !== id));
  };

  const addCustomHabit = () => {
    if (!newHabitInput.trim()) return;
    setCustomHabits(prev => [
        ...prev, 
        {
            id: `custom_${Date.now()}`,
            title: 'Custom Quest',
            habit: newHabitInput,
            xp: 15,
            diff: 'medium',
            type: 'daily'
        }
    ]);
    setNewHabitInput('');
  };

  const handleFinish = () => {
    if (!name || !selectedClass) return;

    const classData = CLASSES.find(c => c.id === selectedClass)!;
    
    // 1. Create Hero
    const newHero: Hero = {
      name: name,
      class: selectedClass,
      level: 1,
      xp: 0,
      maxXp: 100,
      health: classData.stats.health,
      maxHealth: classData.stats.health,
      gold: 0,
      avatarUrl: `https://api.dicebear.com/9.x/adventurer/svg?seed=${name}`
    };

    // 2. Create Goals
    const generatedGoals: Goal[] = [];
    const goalIdMap: Record<string, string> = {}; // Map predefined ID (e.g. 'g_run') to new unique ID

    selectedGoals.forEach(gId => {
        const template = PREDEFINED_GOALS.find(p => p.id === gId);
        if (template) {
            const newGoalId = Date.now().toString() + Math.random().toString(36).substr(2, 5);
            goalIdMap[gId] = newGoalId;
            generatedGoals.push({
                id: newGoalId,
                title: template.label,
                description: template.description,
                category: template.category as any,
                icon: template.emoji,
                xpEarned: 0,
                questsCompleted: 0,
                createdAt: new Date().toISOString()
            });
        }
    });

    // 3. Create Quests (linked to goals)
    const initialQuests: Quest[] = customHabits.map((h, idx) => {
        let linkedGoalId = undefined;
        if (h.sourceGoalId && goalIdMap[h.sourceGoalId]) {
            linkedGoalId = goalIdMap[h.sourceGoalId];
        }

        return {
            id: `quest_${Date.now()}_${idx}`,
            originalHabit: h.habit,
            title: h.title,
            description: `${h.type === 'weekly' ? 'Weekly' : 'Daily'} Task: ${h.habit}`,
            difficulty: h.diff as 'easy'|'medium'|'hard',
            xpReward: h.xp,
            streak: 0,
            completedToday: false,
            type: h.type as any,
            colorTheme: 'indigo',
            goalId: linkedGoalId
        };
    });

    onComplete(newHero, initialQuests, generatedGoals);
  };

  // --- RENDERS ---

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-gray-900/90 backdrop-blur-sm">
      <div className="bg-white rounded-3xl w-full max-w-5xl h-[85vh] shadow-2xl flex overflow-hidden">
        
        {/* Sidebar / Progress */}
        <div className="w-16 md:w-64 bg-gray-50 border-r border-gray-100 flex flex-col py-8 items-center md:items-start md:px-8 shrink-0">
            <div className="mb-10 text-center md:text-left">
                <div className="w-10 h-10 bg-yellow-400 rounded-xl flex items-center justify-center shadow-md mb-2 mx-auto md:mx-0">
                    <Shield className="w-6 h-6 text-yellow-900" />
                </div>
                <h1 className="hidden md:block text-2xl font-extrabold text-gray-800 tracking-tight leading-none">Habit<br/>Hero</h1>
            </div>

            <div className="space-y-6 w-full">
                <StepIndicator step={1} current={step} label="Ambitions" icon={<Target className="w-4 h-4" />} />
                <StepIndicator step={2} current={step} label="Identity" icon={<Shield className="w-4 h-4" />} />
                <StepIndicator step={3} current={step} label="Your Quests" icon={<ScrollIcon />} />
            </div>

            <div className="mt-auto hidden md:block">
                <p className="text-xs text-gray-400 leading-relaxed">
                    "Every great journey begins with a single step."
                </p>
            </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0 bg-white">
            
            {/* Header */}
            <div className="p-6 md:p-8 border-b border-gray-100 flex justify-between items-center">
                <div>
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
                        {step === 1 && "What do you seek?"}
                        {step === 2 && "Who are you, Traveler?"}
                        {step === 3 && "Your Adventure Begins"}
                    </h2>
                    <p className="text-gray-500 font-medium">
                        {step === 1 && "Select your primary goals (choose at least 1)."}
                        {step === 2 && "Create your hero identity."}
                        {step === 3 && "Review and customize your initial quests."}
                    </p>
                </div>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-6 md:p-8">
                
                {/* STEP 1: GOALS */}
                {step === 1 && (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        {PREDEFINED_GOALS.map((goal) => {
                            const isSelected = selectedGoals.includes(goal.id);
                            return (
                                <button
                                    key={goal.id}
                                    onClick={() => toggleGoal(goal.id)}
                                    className={`flex flex-col items-center justify-center p-4 rounded-2xl border-2 text-center transition-all duration-200 ${
                                        isSelected 
                                        ? 'border-pastel-purple bg-pastel-purple/10 shadow-inner' 
                                        : 'border-gray-100 hover:border-pastel-purple/50 hover:shadow-md bg-white'
                                    }`}
                                >
                                    <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 transition-colors ${
                                        isSelected ? 'bg-pastel-purple text-white' : 'bg-gray-50 text-gray-400'
                                    }`}>
                                        {React.cloneElement(goal.icon as React.ReactElement<any>, { className: "w-6 h-6" })}
                                    </div>
                                    <span className={`font-bold text-sm ${isSelected ? 'text-purple-900' : 'text-gray-600'}`}>
                                        {goal.label}
                                    </span>
                                    {isSelected && (
                                        <div className="absolute top-2 right-2">
                                            <div className="w-5 h-5 bg-pastel-purple rounded-full flex items-center justify-center text-white">
                                                <Check className="w-3 h-3" />
                                            </div>
                                        </div>
                                    )}
                                </button>
                            );
                        })}
                    </div>
                )}

                {/* STEP 2: IDENTITY */}
                {step === 2 && (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div>
                            <label className="block text-xs font-bold text-gray-400 mb-2 uppercase tracking-wide">Hero Name</label>
                            <input 
                                type="text" 
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Enter your name..."
                                className="w-full md:w-1/2 p-4 bg-gray-50 text-gray-800 rounded-xl border-2 border-gray-200 focus:border-yellow-400 focus:ring-4 focus:ring-yellow-400/20 outline-none font-bold text-lg transition-all"
                                autoFocus
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-gray-400 mb-4 uppercase tracking-wide">Choose Class</label>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {CLASSES.map((c) => (
                                <button
                                    key={c.id}
                                    onClick={() => setSelectedClass(c.id)}
                                    className={`relative p-5 rounded-2xl border-2 text-left transition-all duration-300 group hover:-translate-y-1 ${
                                    selectedClass === c.id 
                                    ? `border-gray-800 ring-2 ring-gray-800/10 shadow-xl bg-white` 
                                    : 'border-gray-100 bg-gray-50 hover:border-gray-300 hover:shadow-md'
                                    }`}
                                >
                                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${c.color}`}>
                                    {c.icon}
                                    </div>
                                    <h3 className="text-lg font-bold text-gray-800 mb-1">{c.name}</h3>
                                    <p className="text-xs text-gray-500 mb-3 leading-relaxed">{c.description}</p>
                                    <div className="inline-block bg-gray-900 text-white text-[10px] font-bold px-2 py-1 rounded">
                                    {c.bonus}
                                    </div>
                                </button>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* STEP 3: REVIEW */}
                {step === 3 && (
                     <div className="max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 mb-6 flex gap-3 items-start">
                             <div className="bg-blue-100 p-2 rounded-full shrink-0">
                                 <Sparkles className="w-5 h-5 text-blue-500" />
                             </div>
                             <div>
                                 <h4 className="font-bold text-blue-900 text-sm">Quest Log Generated</h4>
                                 <p className="text-xs text-blue-700 mt-1">
                                     We've crafted these habits based on your goals. You can remove any you don't like or add your own specific ones below.
                                 </p>
                             </div>
                        </div>

                        <div className="space-y-3 mb-8">
                            {customHabits.map((habit) => (
                                <div key={habit.id} className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-2xl shadow-sm hover:border-gray-300 transition-colors">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500">
                                            <Shield className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-800">{habit.title}</h4>
                                            <p className="text-xs text-gray-500 font-medium">{habit.habit}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <span className="text-xs font-bold text-gray-400 bg-gray-100 px-2 py-1 rounded uppercase">{habit.type}</span>
                                        <span className="text-xs font-bold text-yellow-500 bg-yellow-50 px-2 py-1 rounded">+{habit.xp} XP</span>
                                        <button 
                                            onClick={() => removeHabit(habit.id)}
                                            className="p-2 hover:bg-red-50 hover:text-red-500 rounded-full text-gray-300 transition-colors"
                                        >
                                            <X className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                            {customHabits.length === 0 && (
                                <div className="text-center p-8 border-2 border-dashed border-gray-200 rounded-2xl text-gray-400 text-sm">
                                    No quests selected. Add one below!
                                </div>
                            )}
                        </div>

                        {/* Add Custom Input */}
                        <div className="flex gap-2 items-center bg-gray-50 p-2 rounded-2xl border border-gray-200 focus-within:border-gray-400 focus-within:ring-4 focus-within:ring-gray-100 transition-all">
                             <input 
                                type="text" 
                                value={newHabitInput}
                                onChange={(e) => setNewHabitInput(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && addCustomHabit()}
                                placeholder="Type a custom habit..."
                                className="flex-1 bg-transparent border-none outline-none px-4 py-2 text-sm font-bold text-gray-800 placeholder:font-normal"
                             />
                             <button 
                                onClick={addCustomHabit}
                                disabled={!newHabitInput.trim()}
                                className="bg-gray-900 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                             >
                                <Plus className="w-4 h-4" />
                                Add
                             </button>
                        </div>
                     </div>
                )}
            </div>

            {/* Footer / Actions */}
            <div className="p-6 md:p-8 border-t border-gray-100 flex justify-between items-center bg-gray-50/50">
                {step > 1 ? (
                    <button 
                        onClick={handleBack}
                        className="px-6 py-3 text-gray-500 font-bold hover:text-gray-800 transition-colors flex items-center gap-2"
                    >
                        <ChevronLeft className="w-5 h-5" /> Back
                    </button>
                ) : (
                    <div></div> // Spacer
                )}

                <button 
                    onClick={step === 3 ? handleFinish : handleNextStep}
                    disabled={
                        (step === 1 && selectedGoals.length === 0) || 
                        (step === 2 && (!name || !selectedClass))
                    }
                    className="px-8 py-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold text-lg rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:hover:translate-y-0 disabled:shadow-none flex items-center gap-2"
                >
                    {step === 3 ? (
                        <>Begin Adventure <ArrowRight className="w-5 h-5" /></>
                    ) : (
                        <>Next Step <ChevronRight className="w-5 h-5" /></>
                    )}
                </button>
            </div>
        </div>

      </div>
    </div>
  );
};

// Helper components
const StepIndicator = ({ step, current, label, icon }: { step: number, current: number, label: string, icon: React.ReactNode }) => (
    <div className={`flex items-center gap-3 w-full px-2 md:px-0 ${step === current ? 'opacity-100' : 'opacity-40'}`}>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all ${
            step === current 
            ? 'bg-gray-900 text-white shadow-lg scale-110' 
            : step < current 
                ? 'bg-green-500 text-white' 
                : 'bg-gray-200 text-gray-500'
        }`}>
            {step < current ? <Check className="w-4 h-4" /> : icon}
        </div>
        <span className={`hidden md:block text-sm font-bold ${step === current ? 'text-gray-900' : 'text-gray-500'}`}>{label}</span>
    </div>
);

const ScrollIcon = () => (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M19 20H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
        <path d="M17 21v-8" />
        <polyline points="17 21 17 13 7 13 7 21" />
    </svg>
)

export default CharacterCreationModal;
