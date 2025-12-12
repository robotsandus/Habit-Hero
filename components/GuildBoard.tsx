import React from 'react';
import { QuestTemplate } from '../types';
import { Sword, Scroll, Zap, Heart, Droplets, BookOpen, Dumbbell, Moon, Feather, Music, Map, Palette, Telescope } from 'lucide-react';

interface GuildBoardProps {
  onSelectTemplate: (template: QuestTemplate) => void;
}

const TEMPLATES: QuestTemplate[] = [
  {
    title: "Potion of Vitality",
    description: "Consume 2L of water to restore hydration levels.",
    defaultHabit: "Drink 2L Water",
    category: "health",
    xp: 15,
    iconName: "Droplets",
    difficulty: "easy"
  },
  {
    title: "Scholar's Study",
    description: "Read ancient texts for 15 minutes to increase Intelligence.",
    defaultHabit: "Read 15 mins",
    category: "wisdom",
    xp: 20,
    iconName: "BookOpen",
    difficulty: "medium"
  },
  {
    title: "Warrior's Drill",
    description: "Perform physical training to boost Strength.",
    defaultHabit: "30 min Workout",
    category: "strength",
    xp: 35,
    iconName: "Dumbbell",
    difficulty: "hard"
  },
  {
    title: "Monk's Silence",
    description: "Meditate to calm the mind and restore Mana.",
    defaultHabit: "Meditate 10 mins",
    category: "spirit",
    xp: 15,
    iconName: "Moon",
    difficulty: "easy"
  },
  {
    title: "Bard's Practice",
    description: "Practice your instrument to charm the masses.",
    defaultHabit: "Music Practice",
    category: "wisdom",
    xp: 20,
    iconName: "Music",
    difficulty: "medium"
  },
  {
    title: "Artisan's Canvas",
    description: "Create art to express the soul.",
    defaultHabit: "Painting/Drawing",
    category: "spirit",
    xp: 20,
    iconName: "Palette",
    difficulty: "medium"
  },
  {
    title: "Cartographer's Walk",
    description: "Scout the neighborhood to map uncharted territories.",
    defaultHabit: "30 min Walk",
    category: "strength",
    xp: 25,
    iconName: "Map",
    difficulty: "medium"
  },
  {
    title: "Star Gazer",
    description: "Study the constellations to unlock cosmic secrets.",
    defaultHabit: "Astronomy",
    category: "wisdom",
    xp: 15,
    iconName: "Telescope",
    difficulty: "easy"
  }
];

const getIcon = (name: string) => {
  switch(name) {
    case 'Droplets': return <Droplets className="w-6 h-6" />;
    case 'BookOpen': return <BookOpen className="w-6 h-6" />;
    case 'Dumbbell': return <Dumbbell className="w-6 h-6" />;
    case 'Moon': return <Moon className="w-6 h-6" />;
    case 'Feather': return <Feather className="w-6 h-6" />;
    case 'Music': return <Music className="w-6 h-6" />;
    case 'Map': return <Map className="w-6 h-6" />;
    case 'Palette': return <Palette className="w-6 h-6" />;
    case 'Telescope': return <Telescope className="w-6 h-6" />;
    default: return <Sword className="w-6 h-6" />;
  }
};

const getCategoryColor = (cat: string) => {
  switch(cat) {
    case 'health': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
    case 'wisdom': return 'bg-blue-100 text-blue-700 border-blue-200';
    case 'strength': return 'bg-red-100 text-red-700 border-red-200';
    case 'spirit': return 'bg-purple-100 text-purple-700 border-purple-200';
    default: return 'bg-gray-100 text-gray-700';
  }
};

const GuildBoard: React.FC<GuildBoardProps> = ({ onSelectTemplate }) => {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2 mb-2">
        <Scroll className="w-5 h-5 text-gray-400" />
        <h3 className="text-gray-500 font-bold uppercase text-xs tracking-wider">Guild Contracts (Quick Add)</h3>
      </div>
      
      <div className="flex gap-4 overflow-x-auto py-4 px-2 snap-x scrollbar-hide">
        {TEMPLATES.map((template, idx) => (
          <button
            key={idx}
            onClick={() => onSelectTemplate(template)}
            className="flex-shrink-0 w-48 snap-center bg-white rounded-2xl p-4 border-2 border-gray-100 shadow-sm hover:shadow-md hover:border-pastel-purple hover:-translate-y-1 transition-all text-left group"
          >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-3 ${getCategoryColor(template.category)} group-hover:scale-110 transition-transform`}>
              {getIcon(template.iconName)}
            </div>
            <h4 className="font-bold text-gray-800 text-sm mb-1">{template.title}</h4>
            <p className="text-xs text-gray-400 line-clamp-2">{template.description}</p>
            <div className="mt-3 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase bg-gray-100 px-2 py-1 rounded text-gray-500">{template.category}</span>
              <span className="text-xs font-bold text-yellow-500">+{template.xp} XP</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default GuildBoard;