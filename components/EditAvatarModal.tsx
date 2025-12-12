import React, { useState } from 'react';
import { X, Check, Link as LinkIcon } from 'lucide-react';

interface EditAvatarModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentAvatar: string;
  onSave: (newAvatarUrl: string) => void;
}

const PREDEFINED_AVATARS = [
  'https://api.dicebear.com/9.x/adventurer/svg?seed=Felix',
  'https://api.dicebear.com/9.x/adventurer/svg?seed=Aneka',
  'https://api.dicebear.com/9.x/adventurer/svg?seed=Zoey',
  'https://api.dicebear.com/9.x/adventurer/svg?seed=Nala',
  'https://api.dicebear.com/9.x/adventurer/svg?seed=Christopher',
  'https://api.dicebear.com/9.x/adventurer/svg?seed=Nolan',
  'https://api.dicebear.com/9.x/adventurer/svg?seed=Midnight',
  'https://api.dicebear.com/9.x/adventurer/svg?seed=Jack',
];

const EditAvatarModal: React.FC<EditAvatarModalProps> = ({ isOpen, onClose, currentAvatar, onSave }) => {
  const [selectedAvatar, setSelectedAvatar] = useState(currentAvatar);
  const [customUrl, setCustomUrl] = useState('');
  const [useCustomUrl, setUseCustomUrl] = useState(false);

  if (!isOpen) return null;

  const handleSave = () => {
    if (useCustomUrl && customUrl) {
      onSave(customUrl);
    } else {
      onSave(selectedAvatar);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-3xl w-full max-w-md p-6 shadow-2xl animate-in fade-in zoom-in duration-300">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Choose Avatar</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="space-y-6">
          {/* Predefined Grid */}
          <div>
            <label className="block text-sm font-bold text-gray-500 mb-3 uppercase">Adventurers</label>
            <div className="grid grid-cols-4 gap-3">
              {PREDEFINED_AVATARS.map((url) => (
                <button
                  key={url}
                  onClick={() => {
                    setSelectedAvatar(url);
                    setUseCustomUrl(false);
                  }}
                  className={`relative rounded-xl overflow-hidden border-2 transition-all ${
                    selectedAvatar === url && !useCustomUrl 
                      ? 'border-pastel-purple ring-2 ring-pastel-purple/30 scale-105' 
                      : 'border-transparent hover:border-gray-200'
                  }`}
                >
                  <img src={url} alt="Avatar option" className="w-full h-full bg-gray-50" />
                  {selectedAvatar === url && !useCustomUrl && (
                    <div className="absolute inset-0 bg-pastel-purple/20 flex items-center justify-center">
                      <div className="bg-white rounded-full p-1 shadow-sm">
                        <Check className="w-3 h-3 text-pastel-purple" />
                      </div>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-gray-200" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-2 text-gray-500 font-bold">Or</span>
            </div>
          </div>

          {/* Custom URL */}
          <div>
            <label className="block text-sm font-bold text-gray-500 mb-2 uppercase">Custom Image URL</label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input 
                  type="text" 
                  value={customUrl}
                  onChange={(e) => {
                    setCustomUrl(e.target.value);
                    setUseCustomUrl(true);
                  }}
                  placeholder="https://..."
                  className={`w-full pl-10 pr-4 py-3 bg-gray-50 rounded-xl border focus:border-pastel-purple focus:ring-4 focus:ring-pastel-purple/20 transition-all outline-none text-sm ${useCustomUrl ? 'border-pastel-purple' : 'border-gray-200'}`}
                />
              </div>
            </div>
          </div>
          
          {/* Preview if custom */}
          {useCustomUrl && customUrl && (
             <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100">
                <div className="w-10 h-10 rounded-full bg-white border border-gray-200 overflow-hidden shrink-0">
                    <img src={customUrl} alt="Preview" className="w-full h-full object-cover" onError={(e) => (e.currentTarget.src = 'https://via.placeholder.com/150?text=?')} />
                </div>
                <div className="text-xs text-gray-500 font-medium">
                    Preview of your custom avatar
                </div>
             </div>
          )}

          <button 
            onClick={handleSave}
            className="w-full py-3 px-4 bg-gray-900 text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all"
          >
            Update Profile
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditAvatarModal;