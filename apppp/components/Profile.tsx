import React from 'react';
import { Settings, ChevronRight, Bell, Shield, Moon, LogOut, FileText, UserCircle, QrCode } from 'lucide-react';
import { MOCK_CURRENT_USER } from '../constants';
import { UserRole } from '../types';

interface ProfileProps {
  onLogout: () => void;
  onOpenAdmin: () => void;
}

const Profile: React.FC<ProfileProps> = ({ onLogout, onOpenAdmin }) => {
  return (
    <div className="bg-[#F2F2F7] min-h-full pb-28">
      {/* Profile Header */}
      <div className="bg-white pt-16 pb-6 px-4 mb-6">
        <div className="flex items-center justify-between mb-6">
           <h1 className="text-3xl font-bold">我的</h1>
           <div className="flex gap-4">
               <QrCode className="text-gray-900" />
               <Settings className="text-gray-900" />
           </div>
        </div>
        
        <div className="flex items-center gap-4">
            <img src={MOCK_CURRENT_USER.avatar} alt="avatar" className="w-20 h-20 rounded-full object-cover border-2 border-white shadow-sm" />
            <div className="flex-1">
                <h2 className="text-xl font-bold text-gray-900">{MOCK_CURRENT_USER.nickname}</h2>
                <p className="text-gray-500 text-sm">学号：{MOCK_CURRENT_USER.studentId}</p>
                <p className="text-gray-400 text-xs mt-1">{MOCK_CURRENT_USER.bio}</p>
            </div>
            <ChevronRight className="text-gray-300" />
        </div>
        
        <div className="flex mt-6 justify-around text-center">
             <div>
                 <div className="font-bold text-lg">142</div>
                 <div className="text-xs text-gray-400">关注</div>
             </div>
             <div>
                 <div className="font-bold text-lg">3.2k</div>
                 <div className="text-xs text-gray-400">粉丝</div>
             </div>
             <div>
                 <div className="font-bold text-lg">892</div>
                 <div className="text-xs text-gray-400">获赞</div>
             </div>
        </div>
      </div>

      {/* Admin Entry for LJQ */}
      {MOCK_CURRENT_USER.role === UserRole.ADMIN && (
          <div className="bg-white mb-6">
              <div 
                onClick={onOpenAdmin}
                className="flex items-center justify-between px-4 py-3 active:bg-gray-50 cursor-pointer text-blue-600"
              >
                  <span className="font-medium">进入后台管理系统</span>
                  <ChevronRight size={16} className="text-gray-300" />
              </div>
          </div>
      )}

      {/* Grouped Lists */}
      <div className="space-y-6">
        <div className="bg-white">
            <ListItem icon={<Bell size={20} className="text-red-500" />} label="通知设置" />
            <ListItem icon={<Shield size={20} className="text-blue-500" />} label="隐私与安全" border={false} />
        </div>

        <div className="bg-white">
            <ListItem icon={<UserCircle size={20} className="text-green-500" />} label="个人资料" />
            <ListItem icon={<Moon size={20} className="text-indigo-500" />} label="通用设置" />
            <ListItem icon={<FileText size={20} className="text-gray-500" />} label="关于信院论坛" border={false} />
        </div>

        <div className="bg-white mt-6 mb-8">
            <button onClick={onLogout} className="w-full text-center py-3 text-red-500 font-medium active:bg-gray-50">
                退出登录
            </button>
        </div>
      </div>
    </div>
  );
};

const ListItem: React.FC<{ icon: React.ReactNode, label: string, border?: boolean }> = ({ icon, label, border = true }) => (
    <div className="flex items-center pl-4 active:bg-gray-50 cursor-pointer">
        <div className="py-3 pr-3">{icon}</div>
        <div className={`flex-1 flex items-center justify-between py-3 pr-4 ${border ? 'border-b border-gray-100' : ''}`}>
            <span className="text-[15px] text-gray-900">{label}</span>
            <ChevronRight size={16} className="text-gray-300" />
        </div>
    </div>
);

export default Profile;