import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { ArrowLeft, Users, FileText, AlertTriangle } from 'lucide-react';

const data = [
  { name: '周一', dau: 4000, posts: 2400 },
  { name: '周二', dau: 3000, posts: 1398 },
  { name: '周三', dau: 2000, posts: 9800 },
  { name: '周四', dau: 2780, posts: 3908 },
  { name: '周五', dau: 1890, posts: 4800 },
  { name: '周六', dau: 2390, posts: 3800 },
  { name: '周日', dau: 3490, posts: 4300 },
];

interface AdminProps {
  onClose: () => void;
}

const Admin: React.FC<AdminProps> = ({ onClose }) => {
  return (
    <div className="bg-slate-50 font-sans text-slate-900 pb-12">
      {/* Top Bar - Sticky inside container */}
      <div className="bg-white shadow-sm px-4 py-3 flex items-center justify-between sticky top-0 z-20">
        <div className="flex items-center gap-3">
            <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full">
                <ArrowLeft size={24} />
            </button>
            <h1 className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
                后台管理
            </h1>
        </div>
        <div className="text-xs text-gray-500 text-right">
            <div>管理员: LJQ</div>
            <div>2403210228</div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        
        {/* Stats Grid - Mobile optimized */}
        <div className="grid grid-cols-2 gap-3">
            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                <div className="flex items-center gap-2 text-blue-600 mb-1">
                    <Users size={16} />
                    <span className="font-semibold text-xs">日活</span>
                </div>
                <div className="text-2xl font-bold">12.4k</div>
                <div className="text-green-500 text-[10px]">↑ 12%</div>
            </div>
             <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                <div className="flex items-center gap-2 text-purple-600 mb-1">
                    <FileText size={16} />
                    <span className="font-semibold text-xs">发帖</span>
                </div>
                <div className="text-2xl font-bold">3,892</div>
                <div className="text-green-500 text-[10px]">↑ 5%</div>
            </div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-orange-600">
                    <AlertTriangle size={18} />
                    <span className="font-semibold text-sm">待审核内容</span>
                </div>
                <span className="text-xl font-bold text-red-500">42 <span className="text-xs font-normal text-gray-400">条</span></span>
            </div>
        </div>

        {/* Charts - Compact height */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 h-64">
            <h3 className="font-bold text-sm mb-2">本周流量趋势</h3>
            <ResponsiveContainer width="100%" height="90%">
                <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="name" fontSize={10} />
                    <YAxis fontSize={10} width={30} />
                    <Tooltip />
                    <Line type="monotone" dataKey="dau" stroke="#3b82f6" strokeWidth={2} dot={{r:3}} />
                </LineChart>
            </ResponsiveContainer>
        </div>
        
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 h-64">
            <h3 className="font-bold text-sm mb-2">板块活跃度</h3>
            <ResponsiveContainer width="100%" height="90%">
                <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="name" fontSize={10} />
                    <YAxis fontSize={10} width={30} />
                    <Tooltip cursor={{fill: '#f8fafc'}} />
                    <Bar dataKey="posts" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
        </div>

        {/* User Management Table - Simplified for Mobile */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="px-4 py-3 border-b border-gray-100 font-bold text-sm">
                新用户审核
            </div>
            <div className="divide-y divide-gray-100">
                <div className="flex items-center justify-between px-4 py-3 text-sm">
                    <div>
                        <div className="font-medium">User_999</div>
                        <div className="text-xs text-gray-400">应用物理学</div>
                    </div>
                    <button className="text-blue-600 text-xs bg-blue-50 px-3 py-1 rounded-full">查看</button>
                </div>
                <div className="flex items-center justify-between px-4 py-3 text-sm">
                    <div>
                        <div className="font-medium">GamerX</div>
                        <div className="text-xs text-gray-400">信息与计算科学</div>
                    </div>
                    <button className="text-blue-600 text-xs bg-blue-50 px-3 py-1 rounded-full">审核</button>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;