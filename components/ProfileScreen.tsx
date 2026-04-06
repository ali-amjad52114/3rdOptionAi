import React, { useState } from 'react';
import { User } from '../types';

interface ProfileScreenProps {
  user: User;
  onSave: (user: User) => void;
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ user, onSave }) => {
  const [name, setName] = useState(user.name);
  const [plan, setPlan] = useState(user.plan);
  const [avatar, setAvatar] = useState(user.avatar);
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    onSave({ name, plan, avatar });
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const avatars = [
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Bob",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Charon"
  ];

  return (
    <div className="flex-1 w-full max-w-4xl mx-auto px-6 py-12 overflow-y-auto animate-fade-in">
      <h1 className="text-4xl font-bold text-main mb-2">Profile Settings</h1>
      <p className="text-muted mb-10">Manage your account preferences and subscription.</p>

      <div className="grid gap-8">
        {/* Profile Card */}
        <div className="bg-surface border border-border-base rounded-2xl p-8">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="flex flex-col items-center gap-4">
              <div className="size-32 rounded-full border-4 border-border-base overflow-hidden bg-app">
                <img src={avatar} alt="Avatar" className="w-full h-full object-cover" />
              </div>
              <div className="flex gap-2">
                {avatars.map((url, i) => (
                  <button 
                    key={i}
                    onClick={() => setAvatar(url)}
                    className={`size-8 rounded-full border border-border-base overflow-hidden hover:scale-110 transition-transform ${avatar === url ? 'ring-2 ring-primary' : ''}`}
                  >
                    <img src={url} alt="option" />
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1 space-y-6 w-full">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-muted">Display Name</label>
                  <input 
                    type="text" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="bg-app border border-border-base rounded-lg px-4 py-3 text-main focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-muted">Plan Status</label>
                  <select 
                    value={plan}
                    onChange={(e) => setPlan(e.target.value)}
                    className="bg-app border border-border-base rounded-lg px-4 py-3 text-main focus:border-primary focus:ring-1 focus:ring-primary"
                  >
                    <option value="Free Tier">Free Tier</option>
                    <option value="Pro Plan">Pro Plan</option>
                    <option value="Enterprise">Enterprise</option>
                  </select>
                </div>
              </div>
              
              <div className="pt-4 border-t border-border-base flex justify-end">
                <button 
                  onClick={handleSave}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${isSaved ? 'bg-green-500 text-white' : 'bg-primary hover:bg-blue-600 text-white'}`}
                >
                  {isSaved ? (
                    <>
                      <span className="material-symbols-outlined">check</span>
                      Saved!
                    </>
                  ) : (
                    <>
                      <span className="material-symbols-outlined">save</span>
                      Save Changes
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Stats / Usage */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           <div className="bg-surface border border-border-base rounded-2xl p-6">
             <div className="flex items-center gap-3 mb-2">
               <span className="material-symbols-outlined text-primary">psychology</span>
               <h3 className="text-main font-bold">Dilemmas Solved</h3>
             </div>
             <p className="text-3xl font-black text-main">12</p>
           </div>
           <div className="bg-surface border border-border-base rounded-2xl p-6">
             <div className="flex items-center gap-3 mb-2">
               <span className="material-symbols-outlined text-green-500">bookmark</span>
               <h3 className="text-main font-bold">Saved Strategies</h3>
             </div>
             <p className="text-3xl font-black text-main">5</p>
           </div>
           <div className="bg-surface border border-border-base rounded-2xl p-6">
             <div className="flex items-center gap-3 mb-2">
               <span className="material-symbols-outlined text-orange-500">bolt</span>
               <h3 className="text-main font-bold">Credits Remaining</h3>
             </div>
             <p className="text-3xl font-black text-main">Unlimited</p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileScreen;