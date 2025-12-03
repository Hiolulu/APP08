import React, { useState } from 'react';
import { Search, PlusCircle, Mic, Image as ImageIcon, Smile, Send } from 'lucide-react';
import { MOCK_CHATS, MOCK_USERS, MOCK_CURRENT_USER } from '../constants';
import { ChatSession, Message } from '../types';

const Chat: React.FC = () => {
  const [selectedChat, setSelectedChat] = useState<string | null>(null);

  if (selectedChat) {
    return <ChatDetail chatId={selectedChat} onBack={() => setSelectedChat(null)} />;
  }

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Chat List Header */}
      <div className="sticky top-0 z-10 bg-white/90 backdrop-blur border-b border-gray-100 px-4 pt-12 pb-3 flex justify-between items-center">
        <h1 className="text-xl font-bold">消息 ({MOCK_CHATS.length})</h1>
        <button><PlusCircle className="text-blue-500" /></button>
      </div>
      
      <div className="px-4 py-2">
         <div className="bg-gray-100 rounded-xl flex items-center px-3 py-2">
             <Search size={16} className="text-gray-400 mr-2" />
             <input placeholder="搜索" className="bg-transparent outline-none text-sm w-full" />
         </div>
      </div>

      <div className="mt-2">
        {MOCK_CHATS.map(chat => {
            const partner = MOCK_USERS[chat.partnerId];
            return (
                <div key={chat.id} onClick={() => setSelectedChat(chat.id)} className="flex items-center px-4 py-3 hover:bg-gray-50 active:bg-gray-100 cursor-pointer">
                    <div className="relative">
                        <img src={partner.avatar} className="w-12 h-12 rounded-lg object-cover" alt="" />
                        {chat.unreadCount > 0 && (
                            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full border border-white">
                                {chat.unreadCount}
                            </span>
                        )}
                    </div>
                    <div className="ml-3 flex-1 border-b border-gray-50 pb-3 mb-[-12px]">
                        <div className="flex justify-between items-center mb-1">
                            <h3 className="font-semibold text-gray-900">{partner.name}</h3>
                            <span className="text-xs text-gray-400">{chat.timestamp}</span>
                        </div>
                        <p className="text-sm text-gray-500 line-clamp-1">{chat.lastMessage}</p>
                    </div>
                </div>
            );
        })}
      </div>
    </div>
  );
};

const ChatDetail: React.FC<{ chatId: string, onBack: () => void }> = ({ chatId, onBack }) => {
    const session = MOCK_CHATS.find(c => c.id === chatId);
    const partner = session ? MOCK_USERS[session.partnerId] : MOCK_USERS['101'];
    const [text, setText] = useState('');
    const [messages, setMessages] = useState<Message[]>([
        { id: 'm1', senderId: partner.id, receiverId: MOCK_CURRENT_USER.id, content: session?.lastMessage || 'Hello', timestamp: '10:45', type: 'text' },
        { id: 'm0', senderId: MOCK_CURRENT_USER.id, receiverId: partner.id, content: '上节课的笔记记得发我哈', timestamp: '10:44', type: 'text' }
    ]);

    const handleSend = () => {
        if (!text.trim()) return;
        const newMsg: Message = {
            id: Date.now().toString(),
            senderId: MOCK_CURRENT_USER.id,
            receiverId: partner.id,
            content: text,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit'}),
            type: 'text'
        };
        setMessages([...messages, newMsg]);
        setText('');
    };

    return (
        <div className="flex flex-col h-screen bg-[#F2F2F7]">
            {/* Header */}
            <div className="bg-white/90 backdrop-blur pt-12 pb-3 px-4 flex items-center justify-between border-b border-gray-200 sticky top-0 z-20">
                <button onClick={onBack} className="text-blue-500 text-lg flex items-center">
                    <span className="text-2xl mr-1">‹</span> 消息
                </button>
                <span className="font-semibold text-gray-900">{partner.name}</span>
                <button className="text-blue-500"><PlusCircle size={24} /></button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map(msg => {
                    const isMe = msg.senderId === MOCK_CURRENT_USER.id;
                    return (
                        <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                            {!isMe && <img src={partner.avatar} className="w-8 h-8 rounded-full mr-2 self-end" />}
                            <div className={`max-w-[70%] px-4 py-2 rounded-2xl text-[15px] ${
                                isMe 
                                ? 'bg-blue-500 text-white rounded-br-sm' 
                                : 'bg-white text-gray-900 rounded-bl-sm'
                            } shadow-sm`}>
                                {msg.content}
                            </div>
                        </div>
                    )
                })}
            </div>

            {/* Input Area */}
            <div className="bg-white border-t border-gray-200 px-3 py-2 pb-6 flex items-end gap-3">
                <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full"><Mic size={24} /></button>
                <div className="flex-1 bg-gray-100 rounded-2xl flex items-center px-2 py-1">
                    <input 
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        className="bg-transparent w-full outline-none px-2 py-1 max-h-24" 
                        placeholder="发消息..."
                    />
                    <button className="p-1 text-gray-400"><Smile size={20} /></button>
                </div>
                <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full"><ImageIcon size={24} /></button>
                {text.length > 0 && (
                     <button onClick={handleSend} className="p-2 text-blue-500 hover:bg-blue-50 rounded-full"><Send size={24} /></button>
                )}
            </div>
        </div>
    )
}

export default Chat;
