import React, { useState } from 'react';
import { Search, Send, MoreVertical, Phone, Video, Image as ImageIcon, Smile, ArrowLeft } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const ChatScreen: React.FC = () => {
  const { chats, sendChatMessage, markChatAsRead } = useAppContext();
  const [selectedChatId, setSelectedChatId] = useState<number | null>(null);
  const [newMessage, setNewMessage] = useState('');
  const [searchTerm, setSearchName] = useState('');

  const selectedChat = chats.find(c => c.id === selectedChatId);

  const handleSelectChat = (id: number) => {
    setSelectedChatId(id);
    markChatAsRead(id);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedChatId) return;

    sendChatMessage(selectedChatId, newMessage);
    setNewMessage('');
  };

  const filteredChats = chats.filter(c => 
    c.userName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="h-[calc(100vh-120px)] md:h-[calc(100vh-64px)] bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden flex">
      
      {/* Sidebar de Conversas */}
      <div className={`${selectedChatId ? 'hidden md:flex' : 'flex'} w-full md:w-80 lg:w-96 flex-col border-r border-gray-100`}>
        <div className="p-6 space-y-4">
          <h1 className="text-2xl font-black text-navy">Mensagens</h1>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-graphite/60 w-5 h-5" />
            <input
              type="text"
              placeholder="Buscar conversas..."
              className="w-full pl-10 pr-4 py-3 bg-offwhite border-none rounded-2xl focus:ring-2 focus:ring-olive transition-all text-sm font-medium"
              value={searchTerm}
              onChange={e => setSearchName(e.target.value)}
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {filteredChats.map(chat => (
            <button
              key={chat.id}
              onClick={() => handleSelectChat(chat.id)}
              className={`w-full p-4 flex items-center gap-4 transition-colors hover:bg-olive/5 ${selectedChatId === chat.id ? 'bg-olive/10' : ''}`}
            >
              <div className="relative flex-shrink-0">
                <img src={chat.userAvatar} className="w-14 h-14 rounded-2xl object-cover" alt={chat.userName} />
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
              </div>
              <div className="flex-1 text-left min-w-0">
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-bold text-navy truncate">{chat.userName}</h3>
                  <span className="text-[10px] font-black text-graphite/60 uppercase">{chat.time}</span>
                </div>
                <p className={`text-sm truncate ${chat.unread && chat.unread > 0 ? 'text-navy font-bold' : 'text-graphite/60 font-medium'}`}>
                  {chat.lastMessage}
                </p>
              </div>
              {chat.unread && chat.unread > 0 ? (
                <div className="w-5 h-5 bg-olive rounded-full flex items-center justify-center">
                  <span className="text-[10px] text-white font-black">{chat.unread}</span>
                </div>
              ) : null}
            </button>
          ))}
        </div>
      </div>

      {/* Área do Chat */}
      <div className={`${!selectedChatId ? 'hidden md:flex' : 'flex'} flex-1 flex-col bg-offwhite`}>
        {selectedChat ? (
          <>
            {/* Header do Chat */}
            <div className="p-4 bg-white border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button onClick={() => setSelectedChatId(null)} className="md:hidden p-2 hover:bg-gray-50 rounded-xl">
                  <ArrowLeft className="w-6 h-6 text-navy" />
                </button>
                <img src={selectedChat.userAvatar} className="w-10 h-10 rounded-xl object-cover" alt="Avatar" />
                <div>
                  <h3 className="font-bold text-navy leading-none">{selectedChat.userName}</h3>
                  <span className="text-[10px] text-green-500 font-black uppercase tracking-widest">Online</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 text-graphite/60 hover:text-olive transition-colors"><Phone className="w-5 h-5" /></button>
                <button className="p-2 text-graphite/60 hover:text-olive transition-colors"><Video className="w-5 h-5" /></button>
                <button className="p-2 text-graphite/60 hover:text-graphite/80"><MoreVertical className="w-5 h-5" /></button>
              </div>
            </div>

            {/* Mensagens */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {selectedChat.messages.map(msg => (
                <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[75%] px-4 py-3 rounded-2xl shadow-sm space-y-1 ${
                    msg.sender === 'me' 
                      ? 'bg-navy text-white rounded-tr-none' 
                      : 'bg-white text-navy rounded-tl-none border border-gray-100'
                  }`}>
                    <p className="text-sm font-medium leading-relaxed">{msg.text}</p>
                    <p className={`text-[10px] text-right font-bold uppercase opacity-60`}>{msg.time}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Input de Mensagem */}
            <div className="p-4 bg-white border-t border-gray-100">
              <form onSubmit={handleSendMessage} className="flex items-center gap-3">
                <div className="flex gap-1">
                  <button type="button" className="p-2 text-graphite/60 hover:text-olive"><ImageIcon className="w-6 h-6" /></button>
                  <button type="button" className="p-2 text-graphite/60 hover:text-olive"><Smile className="w-6 h-6" /></button>
                </div>
                <input
                  type="text"
                  placeholder="Digite sua mensagem..."
                  className="flex-1 bg-gray-50 border-none rounded-2xl px-5 py-3 focus:ring-2 focus:ring-olive transition-all font-medium"
                  value={newMessage}
                  onChange={e => setNewMessage(e.target.value)}
                />
                <button 
                  type="submit"
                  disabled={!newMessage.trim()}
                  className="w-12 h-12 bg-olive text-white rounded-2xl flex items-center justify-center hover:bg-olive/90 transition-all shadow-lg shadow-olive/10 disabled:opacity-50"
                >
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-12 space-y-4">
            <div className="w-24 h-24 bg-white rounded-[2rem] flex items-center justify-center shadow-xl shadow-olive/10">
              <Send className="w-10 h-10 text-olive" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-black text-navy">Seu Chat ReVeste Clube</h2>
              <p className="text-graphite max-w-xs font-medium">Escolha uma conversa ao lado para combinar os detalhes da sua próxima troca!</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatScreen;
