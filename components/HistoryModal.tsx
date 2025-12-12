import React, { useState } from 'react';
import { CompletedQuestLog } from '../types';
import { X, Calendar, Clock, Edit2, Save, CheckCircle2 } from 'lucide-react';

interface HistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  date: string;
  logs: CompletedQuestLog[];
  onUpdateNote: (logId: string, note: string) => void;
}

const HistoryModal: React.FC<HistoryModalProps> = ({ isOpen, onClose, date, logs, onUpdateNote }) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');

  if (!isOpen) return null;

  const formattedDate = new Date(date).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const handleStartEdit = (log: CompletedQuestLog) => {
    setEditingId(log.id);
    setEditValue(log.note || '');
  };

  const handleSave = (logId: string) => {
    onUpdateNote(logId, editValue);
    setEditingId(null);
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl animate-in fade-in zoom-in duration-300 overflow-hidden flex flex-col max-h-[85vh]">
        
        {/* Header */}
        <div className="bg-gray-50 p-6 border-b border-gray-100 flex justify-between items-center">
            <div>
                <div className="flex items-center gap-2 text-pastel-lavender font-bold uppercase text-xs tracking-wider mb-1">
                    <Calendar className="w-4 h-4" />
                    Daily Journal
                </div>
                <h2 className="text-2xl font-bold text-gray-800">{formattedDate}</h2>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full transition-colors text-gray-500">
                <X className="w-6 h-6" />
            </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1 space-y-4">
            {logs.length === 0 ? (
                <div className="text-center py-10 text-gray-400">
                    <p>No quests completed on this day.</p>
                </div>
            ) : (
                logs.map((log) => (
                    <div key={log.id} className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start mb-2">
                            <div className="flex items-center gap-2">
                                <CheckCircle2 className="w-5 h-5 text-green-500" />
                                <h3 className="font-bold text-gray-800">{log.title}</h3>
                            </div>
                            <span className="text-xs font-bold text-yellow-500 bg-yellow-50 px-2 py-1 rounded">+{log.xp} XP</span>
                        </div>
                        
                        <div className="flex items-center gap-2 text-xs text-gray-400 mb-3">
                            <Clock className="w-3 h-3" />
                            {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </div>

                        {/* Note Section */}
                        <div className="bg-gray-50 rounded-xl p-3 relative group">
                            {editingId === log.id ? (
                                <div className="space-y-2">
                                    <textarea 
                                        className="w-full bg-white border border-gray-200 rounded-lg p-2 text-sm focus:ring-2 focus:ring-pastel-purple/20 focus:border-pastel-purple outline-none"
                                        rows={3}
                                        value={editValue}
                                        onChange={(e) => setEditValue(e.target.value)}
                                        placeholder="Add details about this achievement..."
                                        autoFocus
                                    />
                                    <div className="flex justify-end gap-2">
                                        <button 
                                            onClick={() => setEditingId(null)}
                                            className="px-3 py-1 text-xs font-bold text-gray-500 hover:text-gray-700"
                                        >
                                            Cancel
                                        </button>
                                        <button 
                                            onClick={() => handleSave(log.id)}
                                            className="px-3 py-1 bg-gray-900 text-white text-xs font-bold rounded-lg flex items-center gap-1 hover:bg-gray-800"
                                        >
                                            <Save className="w-3 h-3" /> Save Note
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div onClick={() => handleStartEdit(log)} className="cursor-pointer">
                                    {log.note ? (
                                        <p className="text-sm text-gray-700 whitespace-pre-wrap">{log.note}</p>
                                    ) : (
                                        <p className="text-sm text-gray-400 italic">Add a note...</p>
                                    )}
                                    <button 
                                        className="absolute top-2 right-2 p-1 text-gray-400 opacity-0 group-hover:opacity-100 hover:text-gray-600 transition-all"
                                        title="Edit Note"
                                    >
                                        <Edit2 className="w-3 h-3" />
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                ))
            )}
        </div>
      </div>
    </div>
  );
};

export default HistoryModal;