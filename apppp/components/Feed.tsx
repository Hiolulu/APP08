import React, { useState } from 'react';
import { Heart, MessageCircle, Share2, MoreHorizontal, Play, ArrowLeft, Send, Image as ImageIcon, X } from 'lucide-react';
import { MOCK_POSTS, MOCK_USERS, CURRENT_USER_ID, MOCK_COMMENTS } from '../constants';
import { Post, Comment } from '../types';

const Feed: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'recommend' | 'campus'>('recommend');
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);

  if (selectedPost) {
    return <PostDetail post={selectedPost} onBack={() => setSelectedPost(null)} />;
  }

  return (
    <div className="pb-24 min-h-full">
      {/* Feed Header - Sticky relative to scroll container */}
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-gray-100 px-4 pt-12 pb-3 flex justify-center items-center gap-6">
        <button 
          onClick={() => setActiveTab('campus')}
          className={`text-lg font-semibold transition-colors ${activeTab === 'campus' ? 'text-gray-900 border-b-2 border-blue-500' : 'text-gray-400'}`}
        >
          院系
        </button>
        <button 
          onClick={() => setActiveTab('recommend')}
          className={`text-lg font-semibold transition-colors ${activeTab === 'recommend' ? 'text-gray-900 border-b-2 border-blue-500' : 'text-gray-400'}`}
        >
          推荐
        </button>
      </div>

      {/* Feed Content */}
      <div className="max-w-2xl mx-auto pt-4 space-y-6 px-4 sm:px-0">
        {MOCK_POSTS.map((post) => (
          <PostCard key={post.id} post={post} onClick={() => setSelectedPost(post)} />
        ))}
      </div>
    </div>
  );
};

// Post Detail Component
const PostDetail: React.FC<{ post: Post; onBack: () => void }> = ({ post, onBack }) => {
    const user = MOCK_USERS[post.userId] || MOCK_USERS[CURRENT_USER_ID];
    const [comments, setComments] = useState<Comment[]>(MOCK_COMMENTS.filter(c => c.postId === post.id));
    const [inputText, setInputText] = useState('');
    const [attachedImage, setAttachedImage] = useState<string | null>(null);

    const handleSendComment = () => {
        if (!inputText.trim() && !attachedImage) return;

        const newComment: Comment = {
            id: Date.now().toString(),
            postId: post.id,
            userId: CURRENT_USER_ID,
            content: inputText,
            image: attachedImage || undefined,
            timestamp: '刚刚',
            likes: 0
        };

        setComments([...comments, newComment]);
        setInputText('');
        setAttachedImage(null);
        
        // Scroll to bottom logic could be added here
    };

    const handleAttachImage = () => {
        // Simulate image selection
        const randomImg = `https://api.fw1028.top/acg.php?return=img&id=${Date.now()}`;
        setAttachedImage(randomImg);
    };

    return (
        <div className="bg-white min-h-screen flex flex-col z-50">
            {/* Header */}
            <div className="sticky top-0 bg-white/95 backdrop-blur z-20 border-b border-gray-100 px-4 pt-12 pb-3 flex items-center">
                <button onClick={onBack} className="p-1 -ml-2 mr-2 text-gray-900 active:opacity-50">
                    <ArrowLeft size={24} />
                </button>
                <h1 className="text-lg font-bold">详情</h1>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto pb-24">
                {/* Original Post */}
                <div className="p-4 border-b border-gray-50">
                    <div className="flex items-center gap-3 mb-3">
                        <img src={user.avatar} className="w-10 h-10 rounded-full border border-gray-100 object-cover" alt="" />
                        <div>
                            <div className="font-semibold text-gray-900">{user.nickname}</div>
                            <div className="text-xs text-gray-400">{post.timestamp}</div>
                        </div>
                    </div>
                    <p className="text-gray-900 text-[16px] leading-relaxed mb-3 whitespace-pre-wrap">{post.content}</p>
                    
                    {post.type === 'image' && post.images && (
                        <div className={`grid gap-1 mb-4 ${post.images.length === 1 ? 'grid-cols-1' : 'grid-cols-2'}`}>
                            {post.images.map((img, idx) => (
                                <img key={idx} src={img} className="w-full rounded-xl" alt="" />
                            ))}
                        </div>
                    )}
                    
                    <div className="flex items-center gap-6 pt-2">
                        <div className="flex items-center gap-1.5 text-gray-500">
                             <Heart size={20} /> <span className="text-sm">{post.likes}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-gray-500">
                             <MessageCircle size={20} /> <span className="text-sm">{comments.length}</span>
                        </div>
                    </div>
                </div>

                {/* Comments Section */}
                <div className="p-4">
                    <h3 className="font-bold text-gray-900 mb-4">全部评论 ({comments.length})</h3>
                    <div className="space-y-6">
                        {comments.length === 0 && (
                            <div className="text-center text-gray-400 py-10">暂无评论，快来抢沙发~</div>
                        )}
                        {comments.map(comment => {
                            const cUser = MOCK_USERS[comment.userId] || { nickname: '未知用户', avatar: '' };
                            return (
                                <div key={comment.id} className="flex gap-3">
                                    <img src={cUser.avatar} className="w-8 h-8 rounded-full flex-shrink-0 object-cover" alt="" />
                                    <div className="flex-1">
                                        <div className="flex items-center justify-between mb-1">
                                            <span className="text-sm font-semibold text-gray-700">{cUser.nickname}</span>
                                            <div className="flex items-center gap-1 text-gray-400">
                                                <Heart size={14} />
                                                <span className="text-xs">{comment.likes || 0}</span>
                                            </div>
                                        </div>
                                        <p className="text-gray-800 text-sm mb-1">{comment.content}</p>
                                        {comment.image && (
                                            <img src={comment.image} className="w-32 h-32 object-cover rounded-lg mt-1 mb-1" alt="Comment attachment" />
                                        )}
                                        <div className="text-xs text-gray-400">{comment.timestamp} · 回复</div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Input Bar */}
            <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 px-4 py-3 pb-8 z-30 flex items-end gap-3">
                 {/* Image Preview */}
                 {attachedImage && (
                    <div className="absolute bottom-full left-4 mb-2">
                        <div className="relative">
                            <img src={attachedImage} className="w-20 h-20 object-cover rounded-lg border border-gray-200" alt="preview" />
                            <button 
                                onClick={() => setAttachedImage(null)}
                                className="absolute -top-2 -right-2 bg-gray-900 text-white rounded-full p-0.5"
                            >
                                <X size={12} />
                            </button>
                        </div>
                    </div>
                )}
                
                <button 
                    onClick={handleAttachImage}
                    className={`p-2 rounded-full transition-colors ${attachedImage ? 'text-blue-500 bg-blue-50' : 'text-gray-500 hover:bg-gray-100'}`}
                >
                    <ImageIcon size={24} />
                </button>
                <div className="flex-1 bg-gray-100 rounded-2xl px-4 py-2">
                    <textarea 
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        placeholder="说点什么..." 
                        className="w-full bg-transparent outline-none text-sm resize-none max-h-24 h-6"
                        rows={1}
                        style={{height: 'auto', minHeight: '24px'}}
                    />
                </div>
                <button 
                    onClick={handleSendComment}
                    disabled={!inputText.trim() && !attachedImage}
                    className={`p-2 rounded-full transition-all ${
                        inputText.trim() || attachedImage 
                        ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30' 
                        : 'bg-gray-100 text-gray-400'
                    }`}
                >
                    <Send size={20} />
                </button>
            </div>
        </div>
    );
};


const PostCard: React.FC<{ post: Post; onClick?: () => void }> = ({ post, onClick }) => {
  // Safe fallback to avoid crash
  const user = MOCK_USERS[post.userId] || MOCK_USERS[CURRENT_USER_ID];
  
  // Protect against still undefined user (shouldn't happen with correct constants)
  if (!user) return null;

  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(post.likes);

  const toggleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    setLiked(!liked);
    setLikeCount(liked ? likeCount - 1 : likeCount + 1);
  };

  return (
    <div 
        onClick={onClick}
        className="bg-white sm:rounded-3xl border-b sm:border border-gray-100 pb-4 overflow-hidden shadow-sm active:bg-gray-50 transition-colors cursor-pointer"
    >
      {/* Header */}
      <div className="px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full border border-gray-100 object-cover" />
          <div>
            <div className="font-semibold text-sm text-gray-900">{user.nickname}</div>
            <div className="text-xs text-gray-400 flex items-center gap-1">
              {post.timestamp} · {user.major}
            </div>
          </div>
        </div>
        <button className="text-gray-400 hover:bg-gray-50 p-2 rounded-full" onClick={e => e.stopPropagation()}>
            <MoreHorizontal size={20} />
        </button>
      </div>

      {/* Content */}
      <div className="px-4 pb-2">
        <p className="text-gray-800 text-[15px] leading-relaxed mb-3 whitespace-pre-wrap line-clamp-4">{post.content}</p>
      </div>

      {/* Media */}
      {post.type === 'image' && post.images && (
        <div className={`grid gap-1 px-4 mb-3 ${post.images.length === 1 ? 'grid-cols-1' : 'grid-cols-2'}`}>
          {post.images.map((img, idx) => (
            <img 
              key={idx} 
              src={img} 
              alt="Post content" 
              loading="lazy"
              className={`w-full h-64 object-cover rounded-xl ${post.images && post.images.length === 1 ? 'aspect-video' : 'aspect-square'}`} 
            />
          ))}
        </div>
      )}
      
      {post.type === 'video' && (
          <div className="px-4 mb-3 relative group">
              <div className="w-full h-72 bg-black rounded-xl flex items-center justify-center relative overflow-hidden">
                   <img src={`https://api.fw1028.top/game_wallpaper.php?return=img&id=${post.id}`} className="absolute inset-0 w-full h-full object-cover opacity-60" />
                   <div className="absolute inset-0 bg-black/20"></div>
                   <Play size={48} className="text-white opacity-90 fill-white relative z-10" />
                   <span className="absolute bottom-3 right-3 text-white text-xs bg-black/50 px-2 py-1 rounded-lg z-10">00:15</span>
              </div>
          </div>
      )}

      {/* Actions */}
      <div className="px-4 pt-1 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <button 
            onClick={toggleLike}
            className="flex items-center gap-1.5 active:scale-90 transition-transform"
          >
            <Heart size={24} className={liked ? "fill-red-500 text-red-500" : "text-gray-600"} />
            <span className={`text-sm font-medium ${liked ? 'text-red-500' : 'text-gray-600'}`}>{likeCount}</span>
          </button>
          
          <button className="flex items-center gap-1.5 active:scale-90 transition-transform">
            <MessageCircle size={24} className="text-gray-600" />
            <span className="text-sm font-medium text-gray-600">{post.comments}</span>
          </button>
          
          <button className="flex items-center gap-1.5 active:scale-90 transition-transform" onClick={e => e.stopPropagation()}>
            <Share2 size={24} className="text-gray-600" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Feed;