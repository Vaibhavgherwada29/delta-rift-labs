import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';
import { format } from 'date-fns';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function ChatWidget({ messages = [], onSendMessage, user, otherUser }) {
  const [input, setInput] = useState('');
  const [attachments, setAttachments] = useState([]);
  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (input.trim() || attachments.length > 0) {
      onSendMessage({
        text: input.trim(),
        attachments: [...attachments],
        timestamp: new Date().toISOString()
      });
      setInput('');
      setAttachments([]);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);
    const newAttachments = files.map(file => ({
      id: Math.random().toString(36).slice(2),
      name: file.name,
      type: file.type,
      size: file.size,
      url: URL.createObjectURL(file)
    }));
    setAttachments(prev => [...prev, ...newAttachments]);
  };

  const removeAttachment = (id) => {
    setAttachments(prev => prev.filter(att => att.id !== id));
  };

  const renderAttachment = (attachment) => {
    if (attachment.type.startsWith('image/')) {
      return (
        <img
          src={attachment.url}
          alt={attachment.name}
          className="w-16 h-16 object-cover rounded-lg"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://placehold.co/64x64/1a1a2e/eaeaea?text=Image';
          }}
        />
      );
    } else if (attachment.type.startsWith('video/')) {
      return (
        <video
          src={attachment.url}
          className="w-16 h-16 object-cover rounded-lg"
          controls={false}
        />
      );
    } else {
      return (
        <div className="w-16 h-16 bg-gray-800 rounded-lg flex items-center justify-center">
          <Icon name="File" className="w-6 h-6 text-gray-400" />
        </div>
      );
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#050506] text-white font-['Outfit']">
      <div className="flex items-center p-4 border-b border-gray-800">
        <div className="flex items-center space-x-3">
          <img
            src={otherUser?.avatar || "https://placehold.co/40x40/e2e8f0/64748b?text=User"}
            alt={otherUser?.name || 'User'}
            className="w-10 h-10 rounded-full object-cover"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://placehold.co/40x40/e2e8f0/64748b?text=User';
            }}
          />
          <div>
            <h3 className="font-semibold text-white">{otherUser?.name || 'Unknown User'}</h3>
            <p className="text-sm text-gray-400">{otherUser?.status || 'Online'}</p>
          </div>
        </div>
        <div className="ml-auto flex items-center space-x-2">
          <button className="p-2 rounded-full hover:bg-gray-800 transition-colors duration-300">
            <Icon name="Phone" className="w-5 h-5" />
          </button>
          <button className="p-2 rounded-full hover:bg-gray-800 transition-colors duration-300">
            <Icon name="Video" className="w-5 h-5" />
          </button>
          <button className="p-2 rounded-full hover:bg-gray-800 transition-colors duration-300">
            <Icon name="MoreVertical" className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <AnimatePresence>
          {messages.map((message, index) => {
            const isOwn = message.senderId === user?.id;
            const prevMessage = messages[index - 1];
            const showAvatar = !prevMessage || prevMessage.senderId !== message.senderId;
            
            return (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex ${isOwn ? 'flex-row-reverse' : 'flex-row'} items-end space-x-2 max-w-[70%]`}>
                  {!isOwn && showAvatar && (
                    <img
                      src={otherUser?.avatar || "https://placehold.co/32x32/e2e8f0/64748b?text=U"}
                      alt={otherUser?.name || 'User'}
                      className="w-8 h-8 rounded-full object-cover flex-shrink-0"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://placehold.co/32x32/e2e8f0/64748b?text=U';
                      }}
                    />
                  )}
                  {!isOwn && !showAvatar && <div className="w-8 h-8" />}
                  
                  <div className={`group relative ${isOwn ? 'items-end' : 'items-start'}`}>
                    <div className={`px-4 py-2 rounded-2xl ${
                      isOwn 
                        ? 'bg-[#5E6AD2] text-white' 
                        : 'bg-gray-800 text-gray-100'
                    }`}>
                      {message.text && (
                        <p className="text-sm whitespace-pre-wrap">{message.text}</p>
                      )}
                      
                      {message.attachments && message.attachments.length > 0 && (
                        <div className="mt-2 grid grid-cols-2 gap-2">
                          {message.attachments.map((att, i) => (
                            <div key={i} className="relative">
                              {renderAttachment(att)}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    
                    <p className="text-xs text-gray-500 mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {format(new Date(message.timestamp), 'HH:mm')}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
        <div ref={messagesEndRef} />
      </div>

      {attachments.length > 0 && (
        <div className="px-4 pt-4">
          <div className="flex flex-wrap gap-2">
            {attachments.map(attachment => (
              <div key={attachment.id} className="relative group">
                {renderAttachment(attachment)}
                <button
                  onClick={() => removeAttachment(attachment.id)}
                  className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                  <Icon name="X" className="w-4 h-4 text-white" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="p-4 border-t border-gray-800">
        <div className="flex items-end space-x-2">
          <button
            onClick={() => fileInputRef.current?.click()}
            className="p-2 rounded-full hover:bg-gray-800 transition-colors duration-300 flex-shrink-0"
          >
            <Icon name="Paperclip" className="w-5 h-5 text-gray-400" />
          </button>
          
          <div className="flex-1 relative">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type a message..."
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-2xl resize-none focus:outline-none focus:ring-2 focus:ring-[#5E6AD2] focus:border-transparent text-white placeholder-gray-500"
              rows={1}
              style={{ minHeight: '48px', maxHeight: '120px' }}
            />
          </div>
          
          <motion.button
            onClick={handleSend}
            disabled={!input.trim() && attachments.length === 0}
            className="p-3 rounded-full bg-[#5E6AD2] text-white disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Icon name="Send" className="w-5 h-5" />
          </motion.button>
        </div>
        
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/*,video/*,.pdf,.doc,.docx,.txt"
          onChange={handleFileSelect}
          className="hidden"
        />
      </div>
    </div>
  );
}