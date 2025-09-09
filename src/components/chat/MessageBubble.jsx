import React from 'react';
import { motion } from 'framer-motion';
import { Bot, User, Sparkles } from 'lucide-react';

const MessageBubble = ({ message }) => {
  const isUser = message.sender === 'user';
  
  return (
    <motion.div
      className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className={`flex items-start space-x-3 max-w-[75%] ${isUser ? 'flex-row-reverse space-x-reverse' : ''}`}>
        {/* 头像 */}
        <div className={`w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 ${
          isUser 
            ? 'bg-gradient-primary shadow-glow' 
            : 'bg-gradient-secondary shadow-glow'
        }`}>
          {isUser ? (
            <User className="text-white" size={18} />
          ) : (
            <div className="relative">
              <Bot className="text-white" size={18} />
              <Sparkles className="absolute -top-1 -right-1 text-yellow-300" size={10} />
            </div>
          )}
        </div>
        
        {/* 消息内容 */}
        <div className={`rounded-2xl px-5 py-3 ${
          isUser 
            ? 'glass-card bg-gradient-primary text-white' 
            : 'glass-card bg-white/10 text-white border border-white/20'
        }`}>
          <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
          
          {/* 时间戳 */}
          <div className={`text-xs mt-2 flex items-center space-x-1 ${
            isUser ? 'text-white/80' : 'text-white/60'
          }`}>
            <span>
              {new Date(message.timestamp).toLocaleTimeString('zh-CN', {
                hour: '2-digit',
                minute: '2-digit'
              })}
            </span>
            {!isUser && (
              <>
                <span>•</span>
                <span>AI 助手</span>
              </>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default MessageBubble;
