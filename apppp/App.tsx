import React, { useState } from 'react';
import { Home, MessageCircle, Compass, User } from 'lucide-react';
import Auth from './components/Auth';
import Feed from './components/Feed';
import Forum from './components/Forum';
import Chat from './components/Chat';
import Profile from './components/Profile';
import Admin from './components/Admin';
import { User as UserType } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<UserType | null>(null);
  const [activeTab, setActiveTab] = useState<'feed' | 'forum' | 'chat' | 'profile'>('feed');
  const [showAdmin, setShowAdmin] = useState(false);

  // If not logged in, show Auth screen
  if (!user) {
    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-50">
            <div className="w-full max-w-md bg-white min-h-screen relative shadow-2xl overflow-hidden">
                <Auth onLogin={setUser} />
            </div>
        </div>
    );
  }

  // Main App Layout
  return (
    <div className="flex justify-center min-h-screen bg-[#f2f2f7]">
        {/* Mobile Container - No Border, Full Height on Mobile, Centered on Desktop */}
        <div className="w-full max-w-md bg-white min-h-screen relative shadow-xl flex flex-col">
          
            {/* Scrollable Content Area */}
            <div className="flex-1 overflow-y-auto scrollbar-hide bg-gray-50 relative">
                {showAdmin ? (
                    <Admin onClose={() => setShowAdmin(false)} />
                ) : (
                    <>
                        {activeTab === 'feed' && <Feed />}
                        {activeTab === 'forum' && <Forum />}
                        {activeTab === 'chat' && <Chat />}
                        {activeTab === 'profile' && <Profile onLogout={() => setUser(null)} onOpenAdmin={() => setShowAdmin(true)} />}
                    </>
                )}
            </div>

            {/* iOS Style Bottom Tab Bar - Absolute within the device frame */}
            {!showAdmin && (
                <div className="absolute bottom-0 left-0 w-full bg-white/95 backdrop-blur-xl border-t border-gray-200 pb-safe-bottom pt-2 px-6 flex justify-between items-center z-50 h-[84px] pb-6">
                    <TabButton 
                    icon={<Home size={26} strokeWidth={activeTab === 'feed' ? 2.5 : 2} />} 
                    label="动态" 
                    isActive={activeTab === 'feed'} 
                    onClick={() => setActiveTab('feed')} 
                    />
                    <TabButton 
                    icon={<Compass size={26} strokeWidth={activeTab === 'forum' ? 2.5 : 2} />} 
                    label="论坛" 
                    isActive={activeTab === 'forum'} 
                    onClick={() => setActiveTab('forum')} 
                    />
                    <TabButton 
                    icon={<MessageCircle size={26} strokeWidth={activeTab === 'chat' ? 2.5 : 2} />} 
                    label="消息" 
                    isActive={activeTab === 'chat'} 
                    onClick={() => setActiveTab('chat')} 
                    />
                    <TabButton 
                    icon={<User size={26} strokeWidth={activeTab === 'profile' ? 2.5 : 2} />} 
                    label="我的" 
                    isActive={activeTab === 'profile'} 
                    onClick={() => setActiveTab('profile')} 
                    />
                </div>
            )}
        </div>
    </div>
  );
};

interface TabButtonProps {
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
}

const TabButton: React.FC<TabButtonProps> = ({ icon, label, isActive, onClick }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center justify-center w-16 transition-all duration-200 ${isActive ? 'text-blue-500 scale-105' : 'text-gray-400 hover:text-gray-600'}`}
  >
    <div className="mb-1">{icon}</div>
    <span className="text-[10px] font-medium tracking-wide">{label}</span>
  </button>
);

export default App;