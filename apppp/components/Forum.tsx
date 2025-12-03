import React, { useState } from 'react';
import { MessageSquare, Flame, Search, Plus, Filter, ThumbsUp } from 'lucide-react';
import { MOCK_THREADS, MOCK_USERS } from '../constants';
import { ForumThread } from '../types';

const Forum: React.FC = () => {
  const categories = ['全部', '校园生活', '学习交流', '实验室', '二手交易'];
  const [activeCat, setActiveCat] = useState('全部');

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white/90 backdrop-blur border-b border-gray-100 px-4 pt-12 pb-3">
        <div className="flex justify-between items-center mb-4">
            <h1 className="text-2xl font-bold text-gray-900">论坛</h1>
            <button className="bg-blue-500 text-white p-2 rounded-full shadow-lg shadow-blue-500/30 active:scale-90 transition-transform">
                <Plus size={24} />
            </button>
        </div>
        
        {/* Search */}
        <div className="relative mb-4">
            <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
            <input 
                type="text" 
                placeholder="搜索帖子、话题..." 
                className="w-full bg-gray-100 rounded-xl pl-10 pr-4 py-2.5 outline-none text-sm"
            />
        </div>

        {/* Categories */}
        <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-hide">
            {categories.map(cat => (
                <button
                    key={cat}
                    onClick={() => setActiveCat(cat)}
                    className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                        activeCat === cat 
                        ? 'bg-gray-900 text-white' 
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                >
                    {cat}
                </button>
            ))}
        </div>
      </div>

      {/* Thread List */}
      <div className="divide-y divide-gray-100">
        {MOCK_THREADS.map(thread => (
            <ThreadItem key={thread.id} thread={thread} />
        ))}
        {/* Mock more content */}
        {[1,2,3].map(i => (
             <div key={i} className="p-4 animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-3 bg-gray-100 rounded w-1/2"></div>
             </div>
        ))}
      </div>
    </div>
  );
};

const ThreadItem: React.FC<{ thread: ForumThread }> = ({ thread }) => {
    const author = MOCK_USERS[thread.authorId] || { nickname: '匿名用户' };
    
    return (
        <div className="p-4 active:bg-gray-50 transition-colors cursor-pointer">
            <div className="flex items-start gap-3">
                <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                        {thread.isTop && (
                            <span className="bg-red-50 text-red-500 text-[10px] px-1.5 py-0.5 rounded border border-red-100 font-medium">置顶</span>
                        )}
                        <h3 className="text-[16px] font-bold text-gray-900 leading-tight line-clamp-2">{thread.title}</h3>
                    </div>
                    <p className="text-gray-500 text-sm line-clamp-2 mb-2">{thread.content}</p>
                    
                    <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-2 text-xs text-gray-400">
                            <span className="font-medium text-gray-600">{author.nickname}</span>
                            <span>•</span>
                            <span>{thread.timestamp}</span>
                        </div>
                        <div className="flex items-center gap-4 text-gray-400 text-xs">
                             <span className="flex items-center gap-1"><MessageSquare size={12} /> {thread.replies}</span>
                             <span className="flex items-center gap-1"><Flame size={12} /> {thread.views}</span>
                        </div>
                    </div>
                </div>
                
                {thread.category === 'Trade' && (
                     <div className="w-20 h-20 bg-gray-100 rounded-lg flex-shrink-0 overflow-hidden">
                         <img src={`https://api.fw1028.top/game_wallpaper.php?return=img&id=${thread.id}`} className="w-full h-full object-cover" alt="" />
                     </div>
                )}
            </div>
        </div>
    )
}

export default Forum;