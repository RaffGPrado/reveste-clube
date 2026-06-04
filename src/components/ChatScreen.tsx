import React, { useState } from 'react';
import { Search, Send, Image as ImageIcon, MapPin, Phone, Video, MoreVertical, ChevronLeft } from 'lucide-react';

const ChatScreen: React.FC = () => {
  const [selectedChat, setSelectedChat] = useState<number | null>(1);
  const [message, setMessage] = useState('');

  const chats = [
    {
      id: 1,
      name: 'Ana Silva',
      avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg',
      lastMessage: 'A blusa chegou perfeita! Obrigada 😊',
      time: '10:30',
      unread: 0,
      online: true,
      item: 'Blusa Vintage'
    },
    {
      id: 2,
      name: 'Maria Santos',
      avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg',
      lastMessage: 'Quando você pode enviar a jaqueta?',
      time: '09:15',
      unread: 2,
      online: false,
      item: 'Jaqueta Jeans'
    },
    {
      id: 3,
      name: 'Julia Costa',
      avatar: 'https://images.pexels.com/photos/762020/pexels-photo-762020.jpeg',
      lastMessage: 'Posso ver mais fotos do vestido?',
      time: 'Ontem',
      unread: 1,
      online: true,
      item: 'Vestido Floral'
    }
  ];

  const messages = [
    { id: 1, senderId: 1, text: 'Oi! Tenho interesse na blusa vintage.', time: '09:30', type: 'text' },
    { id: 2, senderId: 'me', text: 'Oi Ana! Sim, está em excelente estado.', time: '09:32', type: 'text' },
    { id: 3, senderId: 1, text: 'Perfeita! Aceito a troca.', time: '10:30', type: 'text' },
  ];

  const selectedChatData = chats.find(chat => chat.id === selectedChat);

  return (
    <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden flex h-[calc(100vh-8rem)] md:h-[calc(100vh-4rem)]">
      {/* Sidebar de Chats */}
      <div className={`${selectedChat ? 'hidden md:flex' : 'flex'} w-full md:w-80 lg:w-96 flex-col border-r border-gray-100`}>
        <div className="p-6 border-b border-gray-50">
          <h1 className="text-2xl font-black text-gray-900 mb-4">Mensagens</h1>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Buscar conversas..."
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {chats.map((chat) => (
            <button
              key={chat.id}
              onClick={() => setSelectedChat(chat.id)}
              className={`w-full flex items-center space-x-3 p-4 rounded-[1.5rem] transition-all ${
                selectedChat === chat.id ? 'bg-emerald-50' : 'hover:bg-gray-50'
              }`}
            >
              <div className="relative shrink-0">
                <img src={chat.avatar} alt={chat.name} className="w-12 h-12 rounded-full object-cover" />
                {chat.online && <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>}
              </div>
              <div className="flex-1 text-left min-w-0">
                <div className="flex justify-between items-start">
                  <span className="font-bold text-gray-900 truncate">{chat.name}</span>
                  <span className="text-[10px] text-gray-400 font-bold uppercase">{chat.time}</span>
                </div>
                <p className="text-xs text-gray-500 truncate">{chat.lastMessage}</p>
              </div>
              {chat.unread > 0 && (
                <div className="w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center shrink-0">
                  <span className="text-[10px] text-white font-black">{chat.unread}</span>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Janela de Chat */}
      <div className={`${!selectedChat ? 'hidden md:flex' : 'flex'} flex-1 flex-col bg-gray-50/30`}>
        {selectedChatData ? (
          <>
            <div className="p-4 md:p-6 bg-white border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <button onClick={() => setSelectedChat(null)} className="md:hidden p-2 -ml-2">
                  <ChevronLeft className="w-6 h-6 text-gray-400" />
                </button>
                <img src={selectedChatData.avatar} alt="" className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <h2 className="font-black text-gray-900 leading-tight">{selectedChatData.name}</h2>
                  <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-wider">Troca: {selectedChatData.item}</p>
                </div>
              </div>
              <div className="flex items-center space-x-1 md:space-x-3">
                <button className="p-2 text-gray-400 hover:text-emerald-500 transition-colors"><Phone className="w-5 h-5" /></button>
                <button className="p-2 text-gray-400 hover:text-emerald-500 transition-colors"><Video className="w-5 h-5" /></button>
                <button className="p-2 text-gray-400 hover:text-emerald-500 transition-colors"><MoreVertical className="w-5 h-5" /></button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.senderId === 'me' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[75%] px-5 py-3 rounded-2xl ${
                    msg.senderId === 'me'
                      ? 'bg-emerald-500 text-white rounded-tr-none shadow-md shadow-emerald-100'
                      : 'bg-white text-gray-800 rounded-tl-none border border-gray-100'
                  }`}>
                    <p className="text-sm font-medium">{msg.text}</p>
                    <span className={`text-[10px] mt-1 block ${msg.senderId === 'me' ? 'text-emerald-100' : 'text-gray-400'} font-bold`}>
                      {msg.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 md:p-6 bg-white border-t border-gray-100">
              <div className="flex items-center space-x-3">
                <button className="p-2 text-gray-400 hover:text-emerald-500 transition-colors"><ImageIcon className="w-5 h-5" /></button>
                <div className="flex-1 relative">
                  <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Escreva sua mensagem..."
                    className="w-full pl-4 pr-12 py-3 bg-gray-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-emerald-500 transition-all"
                  />
                  <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-emerald-500 text-white rounded-xl hover:bg-emerald-600 transition-colors">
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-10 space-y-4">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center">
              <MessageCircle className="w-10 h-10 text-gray-200" />
            </div>
            <h3 className="text-xl font-black text-gray-900">Suas Conversas</h3>
            <p className="text-gray-500 max-w-xs">Selecione uma conversa ao lado para começar a negociar seus tesouros!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatScreen;
