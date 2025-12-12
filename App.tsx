import React, { useState, useEffect } from 'react';
import { Hero, Quest, HeroClass, GameState, HistoryLog, Artifact, QuestTemplate, CompletedQuestLog, Goal } from './types';
import HeroDisplay from './components/HeroDisplay';
import QuestCard from './components/QuestCard';
import AddQuestModal from './components/AddQuestModal';
import EditAvatarModal from './components/EditAvatarModal';
import GuildBoard from './components/GuildBoard';
import Treasury from './components/Treasury';
import RewardModal from './components/RewardModal';
import CharacterCreationModal from './components/CharacterCreationModal';
import { StatsChart } from './components/StatsChart';
import { CalendarHeatmap } from './components/CalendarHeatmap';
import HistoryModal from './components/HistoryModal';
import AddGoalModal from './components/AddGoalModal';
import GoalDetailModal from './components/GoalDetailModal';
import SideMenu from './components/SideMenu';
import ShareCardModal from './components/ShareCardModal';
import { Plus, Trophy, Award, Target, ChevronRight, Menu } from 'lucide-react';
import { generateMotivation } from './services/geminiService';

// --- INITIAL DATA ---

const INITIAL_HERO: Hero = {
  name: "Novice Traveler",
  class: HeroClass.WARRIOR,
  level: 1,
  xp: 0,
  maxXp: 100,
  health: 50,
  maxHealth: 50,
  gold: 0,
  avatarUrl: 'https://api.dicebear.com/9.x/adventurer/svg?seed=Felix'
};

const INITIAL_ARTIFACTS: Artifact[] = [
  // LANDMARKS
  {
    id: 'eiffel',
    name: 'The Iron Lady',
    description: 'A symbol of romance and engineering brilliance constructed for the 1889 Exposition Universelle.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Tour_Eiffel_Wikimedia_Commons_%28cropped%29.jpg/600px-Tour_Eiffel_Wikimedia_Commons_%28cropped%29.jpg',
    unlocked: false,
    type: 'landmark',
    rarity: 'rare',
    location: 'Paris, France'
  },
  {
    id: 'colosseum',
    name: 'The Grand Arena',
    description: 'The largest amphitheatre ever built, holding echoes of ancient gladiatorial battles.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/Colosseo_2020.jpg/600px-Colosseo_2020.jpg',
    unlocked: false,
    type: 'landmark',
    rarity: 'rare',
    location: 'Rome, Italy'
  },
  {
    id: 'machu_picchu',
    name: 'The Lost City',
    description: 'A 15th-century Inca citadel situated on a mountain ridge 2,430 metres above sea level.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/eb/Machu_Picchu%2C_Peru.jpg/600px-Machu_Picchu%2C_Peru.jpg',
    unlocked: false,
    type: 'landmark',
    rarity: 'legendary',
    location: 'Cusco Region, Peru'
  },
  
  // COMPANIONS (3D Style)
  {
    id: 'comp_dragon',
    name: 'Nebula Dragon',
    description: 'A small, friendly dragon forged from stardust. It glows when you complete difficult tasks.',
    imageUrl: 'https://img.freepik.com/premium-photo/cute-baby-dragon-fantasy-character-3d-render-illustration_971166-45543.jpg?w=740',
    unlocked: false,
    type: 'companion',
    rarity: 'mythic',
    location: 'Astral Plane'
  },
  {
    id: 'comp_owl',
    name: 'Clockwork Owl',
    description: 'A mechanical marvel that helps keep track of your daily streaks.',
    imageUrl: 'https://img.freepik.com/premium-photo/steampunk-owl-3d-rendering_1293322-293.jpg?w=740',
    unlocked: false,
    type: 'companion',
    rarity: 'legendary',
    location: 'Tinkerer\'s Workshop'
  },
  {
    id: 'comp_fox',
    name: 'Spirit Fox',
    description: 'A guide from the spirit realm that brings good fortune and focus.',
    imageUrl: 'https://img.freepik.com/premium-photo/cute-little-fox-autumn-forest-3d-rendering_492780-2342.jpg?w=740',
    unlocked: false,
    type: 'companion',
    rarity: 'rare',
    location: 'Enchanted Forest'
  },

  // COLORING PAGES
  {
    id: 'color_mandala',
    name: 'Zen Mandala',
    description: 'A complex geometric pattern. Coloring it reduces stress and restores Mana.',
    imageUrl: 'https://img.freepik.com/free-vector/hand-drawn-mandala-background_52683-42472.jpg?t=st=1725555555~exp=1725559155~hmac=fake_token', // Placeholder thumbnail
    unlocked: false,
    type: 'coloring',
    rarity: 'common',
    location: 'Mind Palace'
  },
  {
    id: 'color_tree',
    name: 'Tree of Life',
    description: 'An ancient tree design symbolizing growth and resilience.',
    imageUrl: 'https://img.freepik.com/free-vector/tree-life-coloring-page-design_53876-118456.jpg', // Placeholder
    unlocked: false,
    type: 'coloring',
    rarity: 'common',
    location: 'Druid Grove'
  }
];

// Helper to generate generic artifacts if run out
const generateRandomArtifacts = (count: number, startIndex: number): Artifact[] => {
    const newArtifacts: Artifact[] = [];
    const types = ['landmark', 'art', 'companion', 'coloring'] as const;
    const rarities = ['common', 'rare', 'legendary'] as const;

    for (let i = 0; i < count; i++) {
        const id = startIndex + i;
        const type = types[Math.floor(Math.random() * types.length)];
        const rarity = rarities[Math.floor(Math.random() * rarities.length)];
        
        // Placeholder images using a reliable service for demo
        const imgUrl = `https://placehold.co/600x400/EEE/31343C?text=Mystery+Item+${id}`;
        
        newArtifacts.push({
            id: `gen_artifact_${id}`,
            name: `Mystery Relic #${id}`,
            description: `A newly discovered artifact from the void. Its true power is yet to be revealed.`,
            imageUrl: imgUrl,
            unlocked: false,
            type: type,
            rarity: rarity,
            location: 'Unknown Realm'
        });
    }
    return newArtifacts;
};


export default function App() {
  const [hero, setHero] = useState<Hero>(() => {
    const saved = localStorage.getItem('habitHero_hero');
    return saved ? JSON.parse(saved) : INITIAL_HERO;
  });

  const [isSetupOpen, setIsSetupOpen] = useState(() => !localStorage.getItem('habitHero_hero'));

  const [quests, setQuests] = useState<Quest[]>(() => {
    const saved = localStorage.getItem('habitHero_quests');
    return saved ? JSON.parse(saved) : [];
  });

  const [goals, setGoals] = useState<Goal[]>(() => {
      const saved = localStorage.getItem('habitHero_goals');
      return saved ? JSON.parse(saved) : [];
  });

  const [history, setHistory] = useState<HistoryLog[]>(() => {
    const saved = localStorage.getItem('habitHero_history');
    return saved ? JSON.parse(saved) : [];
  });

  const [artifacts, setArtifacts] = useState<Artifact[]>(() => {
    const saved = localStorage.getItem('habitHero_artifacts');
    // Simple check to ensure we load INITIAL_ARTIFACTS properly if localStorage is empty
    return saved ? JSON.parse(saved) : INITIAL_ARTIFACTS;
  });

  // Ensure we have at least the initial artifacts if state is somehow empty
  useEffect(() => {
     if (artifacts.length === 0) setArtifacts(INITIAL_ARTIFACTS);
  }, []);

  const [isSideMenuOpen, setIsSideMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalInitialValues, setModalInitialValues] = useState<{
    habit: string;
    title: string;
    description: string;
    difficulty: 'easy' | 'medium' | 'hard';
    xp: number;
    category?: string;
    goalId?: string;
  } | null>(null);

  const [isAvatarModalOpen, setIsAvatarModalOpen] = useState(false);
  const [isAddGoalModalOpen, setIsAddGoalModalOpen] = useState(false);
  const [selectedGoalId, setSelectedGoalId] = useState<string | null>(null);

  const [rewardModalData, setRewardModalData] = useState<{isOpen: boolean, artifact: Artifact | null, xp: number}>({ isOpen: false, artifact: null, xp: 0 });
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  
  const [historyModalDate, setHistoryModalDate] = useState<string | null>(null);

  // Persist state
  useEffect(() => {
    localStorage.setItem('habitHero_hero', JSON.stringify(hero));
    localStorage.setItem('habitHero_quests', JSON.stringify(quests));
    localStorage.setItem('habitHero_goals', JSON.stringify(goals));
    localStorage.setItem('habitHero_history', JSON.stringify(history));
    localStorage.setItem('habitHero_artifacts', JSON.stringify(artifacts));
  }, [hero, quests, goals, history, artifacts]);

  const addXp = (amount: number) => {
    setHero(prev => {
      let xpMultiplier = 1;
      let goldMultiplier = 1;

      if (prev.class === HeroClass.MAGE) xpMultiplier = 1.2;
      if (prev.class === HeroClass.ROGUE) goldMultiplier = 1.25;
      if (prev.class === HeroClass.BARD) {
        xpMultiplier = 1.1;
        goldMultiplier = 1.1;
      }

      const finalXpAmount = Math.floor(amount * xpMultiplier);
      
      let newXp = prev.xp + finalXpAmount;
      let newLevel = prev.level;
      let newMaxXp = prev.maxXp;
      let leveledUp = false;

      if (newXp >= prev.maxXp) {
        newXp -= prev.maxXp;
        newLevel += 1;
        newMaxXp = Math.floor(prev.maxXp * 1.5);
        leveledUp = true;
        showToast(`LEVEL UP! Welcome to level ${newLevel}`);
      }

      const goldReward = leveledUp ? 50 : 10;
      const finalGoldAmount = Math.floor(goldReward * goldMultiplier);

      return {
        ...prev,
        level: newLevel,
        xp: newXp,
        maxXp: newMaxXp,
        gold: prev.gold + finalGoldAmount
      };
    });
    
    return Math.floor(amount * (hero.class === HeroClass.MAGE ? 1.2 : (hero.class === HeroClass.BARD ? 1.1 : 1)));
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // --- HANDLERS ---

  const handleCreateHero = (newHero: Hero, initialQuests: Quest[], initialGoals: Goal[]) => {
    setHero(newHero);
    setQuests([...quests, ...initialQuests]);
    setGoals([...goals, ...initialGoals]);
    setIsSetupOpen(false);
    showToast(`Welcome, ${newHero.class} ${newHero.name}!`);
  };

  const handleRestartJourney = () => {
      setIsSetupOpen(true);
  };

  const handleResetData = () => {
      localStorage.clear();
      setHero(INITIAL_HERO);
      setQuests([]);
      setGoals([]);
      setHistory([]);
      setArtifacts(INITIAL_ARTIFACTS);
      setIsSetupOpen(true);
      showToast("Data cleared. Starting fresh!");
  };

  const handleAddGoal = (title: string, description: string, category: string, icon: string, predefinedQuests?: any[]) => {
      const newGoalId = Date.now().toString();
      const newGoal: Goal = {
          id: newGoalId,
          title,
          description,
          category: category as any,
          icon,
          xpEarned: 0,
          questsCompleted: 0,
          createdAt: new Date().toISOString()
      };
      setGoals(prev => [...prev, newGoal]);

      if (predefinedQuests && predefinedQuests.length > 0) {
          const newQuests: Quest[] = predefinedQuests.map((h, idx) => ({
            id: `quest_${newGoalId}_${idx}`,
            originalHabit: h.habit,
            title: h.title,
            description: `${h.diff === 'weekly' ? 'Weekly' : 'Daily'} Task: ${h.habit}`,
            difficulty: h.diff as 'easy'|'medium'|'hard',
            xpReward: h.xp,
            streak: 0,
            completedToday: false,
            type: h.diff === 'weekly' ? 'weekly' : 'daily',
            colorTheme: 'indigo',
            goalId: newGoalId
        }));
        setQuests(prev => [...prev, ...newQuests]);
        showToast(`Campaign started with ${newQuests.length} quests!`);
      } else {
        showToast("Goal Created!");
      }
  };

  const handleDeleteGoal = (id: string) => {
      setGoals(prev => prev.filter(g => g.id !== id));
      setQuests(prev => prev.map(q => q.goalId === id ? { ...q, goalId: undefined } : q));
  };

  const handleAddQuest = (habit: string, title: string, description: string, difficulty: 'easy' | 'medium' | 'hard', xp: number, type: 'daily' | 'weekly' | 'hourly' | 'one-time', goalId?: string) => {
    const newQuest: Quest = {
      id: Date.now().toString(),
      originalHabit: habit,
      title,
      description,
      difficulty,
      xpReward: xp,
      streak: 0,
      completedToday: false,
      type: type,
      colorTheme: 'indigo',
      goalId
    };
    setQuests([...quests, newQuest]);
  };

  const handleSelectTemplate = (template: QuestTemplate) => {
    setModalInitialValues({
        habit: template.defaultHabit,
        title: template.title,
        description: template.description,
        difficulty: template.difficulty,
        xp: template.xp,
        category: template.category
    });
    setIsModalOpen(true);
  };

  const handleCompleteQuest = async (id: string) => {
    const quest = quests.find(q => q.id === id);
    if (!quest || quest.completedToday) return;

    setQuests(quests.map(q => 
      q.id === id ? { ...q, completedToday: true, streak: q.streak + 1 } : q
    ));

    const actualXpGained = addXp(quest.xpReward);
    
    if (quest.goalId) {
        setGoals(prev => prev.map(g => 
            g.id === quest.goalId ? { 
                ...g, 
                xpEarned: g.xpEarned + actualXpGained,
                questsCompleted: g.questsCompleted + 1
            } : g
        ));
    }

    const today = new Date().toISOString().split('T')[0];
    const newLogDetail: CompletedQuestLog = {
      id: crypto.randomUUID(),
      questId: quest.id,
      title: quest.title,
      xp: actualXpGained,
      timestamp: new Date().toISOString(),
      note: ''
    };

    setHistory(prevHist => {
      const existing = prevHist.find(h => h.date === today);
      if (existing) {
        return prevHist.map(h => h.date === today ? { 
          ...h, 
          xpGained: h.xpGained + actualXpGained, 
          questsCompleted: (h.questsCompleted || 0) + 1,
          details: [...(h.details || []), newLogDetail]
        } : h);
      }
      return [...prevHist, { 
        date: today, 
        xpGained: actualXpGained, 
        questsCompleted: 1,
        details: [newLogDetail] 
      }];
    });

    const lockedArtifacts = artifacts.filter(a => !a.unlocked);
    // Determine reward drop
    const shouldDropReward = lockedArtifacts.length > 0 && (Math.random() < 0.4 || quests.length === 1);

    if (shouldDropReward) {
        const reward = lockedArtifacts[Math.floor(Math.random() * lockedArtifacts.length)];
        
        // Update artifacts state: unlock this one
        setArtifacts(prev => {
            const updated = prev.map(a => a.id === reward.id ? { ...a, unlocked: true } : a);
            // Check if we need to generate more
            const remainingLocked = updated.filter(a => !a.unlocked).length;
            if (remainingLocked < 3) {
                // Generate 3 new ones
                const newItems = generateRandomArtifacts(3, updated.length + 1);
                showToast("New mystery artifacts appeared in Treasury!");
                return [...updated, ...newItems];
            }
            return updated;
        });

        setRewardModalData({ isOpen: true, artifact: reward, xp: quest.xpReward });
    } else {
        let bonusMsg = "";
        if (hero.class === HeroClass.MAGE) bonusMsg = " (XP Bonus!)";
        if (hero.class === HeroClass.BARD) bonusMsg = " (Bardic Inspiration!)";
        showToast(`Completed ${quest.title}! +${quest.xpReward} XP${bonusMsg}`);
    }

    if (Math.random() > 0.7) { 
       generateMotivation(hero.name, quest.title).then(msg => {
          console.log(msg);
       });
    }
  };

  const handleDeleteQuest = (id: string) => {
    if(confirm("Are you sure you want to abandon this quest?")) {
        setQuests(quests.filter(q => q.id !== id));
    }
  };

  const handleAvatarUpdate = (newUrl: string) => {
    setHero(prev => ({ ...prev, avatarUrl: newUrl }));
    showToast("Hero appearance updated!");
  };

  const handleUpdateNote = (logId: string, note: string) => {
    setHistory(prev => prev.map(day => {
        if (!day.details) return day;
        const updatedDetails = day.details.map(d => d.id === logId ? { ...d, note } : d);
        return { ...day, details: updatedDetails };
    }));
  };

  const handleAddNoteToQuest = (questId: string) => {
    const today = new Date().toISOString().split('T')[0];
    setHistoryModalDate(today);
  };
  
  const handleOpenGoalDetails = (goalId: string) => {
      setSelectedGoalId(goalId);
  };

  const lockedArtifactCount = artifacts.filter(a => !a.unlocked).length;

  return (
    <div className="min-h-screen pb-12 px-4 md:px-8 max-w-7xl mx-auto">
      <CharacterCreationModal 
        isOpen={isSetupOpen} 
        onComplete={handleCreateHero} 
      />

      <SideMenu 
          isOpen={isSideMenuOpen} 
          onClose={() => setIsSideMenuOpen(false)}
          hero={hero}
          onRestart={handleRestartJourney}
          onReset={handleResetData}
      />

      <header className="pt-8 pb-6 flex justify-between items-center">
        <div className="flex items-center gap-4">
           <button 
             onClick={() => setIsSideMenuOpen(true)} 
             className="p-2 bg-white hover:bg-gray-100 rounded-full shadow-sm border border-gray-100 text-gray-600 transition-colors"
           >
               <Menu className="w-6 h-6" />
           </button>
           <div>
               <h1 className="text-4xl font-extrabold text-pastel-lavender drop-shadow-sm tracking-tight hidden sm:block">Habit Hero</h1>
               <h1 className="text-2xl font-extrabold text-pastel-lavender drop-shadow-sm tracking-tight sm:hidden">Habit Hero</h1>
           </div>
        </div>
        <div className="bg-white p-2 rounded-2xl shadow-sm border border-gray-100 hidden sm:block">
           <img src="https://cdn-icons-png.flaticon.com/512/2566/2566468.png" alt="Dragon Icon" className="w-10 h-10 opacity-70" />
        </div>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-6 min-w-0">
          <HeroDisplay 
            hero={hero} 
            onEdit={() => setIsAvatarModalOpen(true)}
            onShare={() => setIsShareModalOpen(true)}
          />
          <Treasury artifacts={artifacts} />
          
          <div className="space-y-4">
             <StatsChart data={history} />
             <CalendarHeatmap 
                data={history} 
                onDayClick={(date) => setHistoryModalDate(date)}
             />
          </div>
        </div>

        <div className="lg:col-span-7 space-y-8 min-w-0">
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-pastel-lavender/20 overflow-hidden">
                <GuildBoard onSelectTemplate={handleSelectTemplate} />
            </div>

            <div>
                 <div className="flex justify-between items-end mb-4">
                    <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                    <Target className="w-6 h-6 text-red-400" />
                    Campaigns
                    </h2>
                    <button 
                        onClick={() => setIsAddGoalModalOpen(true)}
                        className="text-xs font-bold text-gray-500 hover:text-gray-800 flex items-center gap-1"
                    >
                        <Plus className="w-3 h-3" /> New Goal
                    </button>
                </div>
                
                {goals.length === 0 ? (
                    <div className="bg-white p-6 rounded-3xl border border-gray-100 text-center mb-8">
                        <p className="text-gray-400 text-sm mb-3">No active campaigns. Set a big goal to track your progress!</p>
                        <button onClick={() => setIsAddGoalModalOpen(true)} className="text-sm font-bold text-red-400 hover:text-red-500">Create Campaign</button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                        {goals.map(goal => (
                            <div 
                                key={goal.id} 
                                onClick={() => handleOpenGoalDetails(goal.id)}
                                className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-red-100 transition-all cursor-pointer group"
                            >
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="text-2xl">{goal.icon}</div>
                                    <div className="min-w-0">
                                        <h3 className="font-bold text-gray-800 truncate">{goal.title}</h3>
                                        <div className="text-[10px] font-bold uppercase text-gray-400 tracking-wider">
                                            {goal.questsCompleted} Quests Complete
                                        </div>
                                    </div>
                                    <ChevronRight className="w-4 h-4 text-gray-300 ml-auto group-hover:translate-x-1 transition-transform" />
                                </div>
                                <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden mt-2">
                                    <div 
                                        className="h-full bg-red-400 rounded-full" 
                                        style={{ width: `${Math.min(100, goal.questsCompleted * 5)}%` }} 
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <div>
                <div className="flex justify-between items-end mb-4">
                    <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                    <Award className="w-6 h-6 text-yellow-500" />
                    Active Quests
                    </h2>
                    <button 
                    onClick={() => {
                        setModalInitialValues(null);
                        setIsModalOpen(true);
                    }}
                    className="flex items-center gap-2 bg-gray-900 text-white px-4 py-2 rounded-xl font-bold hover:bg-gray-800 transition-all shadow-lg text-sm"
                    >
                    <Plus className="w-4 h-4" />
                    Custom Quest
                    </button>
                </div>

                <div className="grid gap-4">
                    {quests.length === 0 ? (
                    <div className="text-center py-12 bg-white rounded-3xl border-2 border-dashed border-gray-200">
                        <p className="text-gray-400 font-semibold text-lg">Your quest log is empty.</p>
                        <p className="text-gray-300 text-sm mt-1">Select a contract from the Guild Board above.</p>
                    </div>
                    ) : (
                    quests.map(quest => {
                        const goal = goals.find(g => g.id === quest.goalId);
                        return (
                            <QuestCard 
                            key={quest.id} 
                            quest={quest} 
                            onComplete={handleCompleteQuest} 
                            onDelete={handleDeleteQuest}
                            onAddNote={handleAddNoteToQuest}
                            goalIcon={goal?.icon}
                            hasRewardChance={lockedArtifactCount > 0}
                            />
                        );
                    })
                    )}
                </div>
            </div>
        </div>
      </main>

      <AddQuestModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onAdd={handleAddQuest}
        heroClass={hero.class}
        goals={goals}
        initialValues={modalInitialValues}
      />

      <AddGoalModal
        isOpen={isAddGoalModalOpen}
        onClose={() => setIsAddGoalModalOpen(false)}
        onAdd={handleAddGoal}
      />

      {selectedGoalId && (
          <GoalDetailModal
            isOpen={true}
            onClose={() => setSelectedGoalId(null)}
            goal={goals.find(g => g.id === selectedGoalId)!}
            quests={quests.filter(q => q.goalId === selectedGoalId)}
            onAddQuest={() => {
                setModalInitialValues({ 
                    habit: '', title: '', description: '', difficulty: 'medium', xp: 20, goalId: selectedGoalId 
                });
                setIsModalOpen(true);
            }}
            onCompleteQuest={handleCompleteQuest}
            onDeleteQuest={handleDeleteQuest}
            onDeleteGoal={handleDeleteGoal}
          />
      )}

      <EditAvatarModal 
        isOpen={isAvatarModalOpen}
        onClose={() => setIsAvatarModalOpen(false)}
        currentAvatar={hero.avatarUrl}
        onSave={handleAvatarUpdate}
      />
      
      {rewardModalData.artifact && (
          <RewardModal 
            isOpen={rewardModalData.isOpen}
            onClose={() => setRewardModalData(prev => ({ ...prev, isOpen: false }))}
            artifact={rewardModalData.artifact}
            xpGained={rewardModalData.xp}
          />
      )}

      {historyModalDate && (
          <HistoryModal
            isOpen={true}
            onClose={() => setHistoryModalDate(null)}
            date={historyModalDate}
            logs={history.find(h => h.date === historyModalDate)?.details || []}
            onUpdateNote={handleUpdateNote}
          />
      )}
      
      <ShareCardModal 
          isOpen={isShareModalOpen}
          onClose={() => setIsShareModalOpen(false)}
          hero={hero}
      />

      {toastMessage && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white px-6 py-3 rounded-full shadow-2xl animate-in slide-in-from-bottom-5 fade-in duration-300 z-50 font-bold flex items-center gap-2 pointer-events-none">
           <SparklesIcon />
           {toastMessage}
        </div>
      )}
    </div>
  );
}

const SparklesIcon = () => (
  <svg className="w-5 h-5 text-yellow-400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L14.35 9.65L22 12L14.35 14.35L12 22L9.65 14.35L2 12L9.65 9.65L12 2Z" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);