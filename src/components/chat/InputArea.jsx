import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, Paperclip, Smile, Zap } from 'lucide-react';

const InputArea = ({ onSendMessage, isLoading }) => {
  const [message, setMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const textareaRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim() && !isLoading) {
      onSendMessage(message.trim());
      setMessage('');
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const handleInputChange = (e) => {
    setMessage(e.target.value);
    setIsTyping(e.target.value.length > 0);
  };

  // 自动调整文本框高度
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
    }
  }, [message]);

  return (
    <form onSubmit={handleSubmit} className="flex items-end space-x-4">
      {/* 附件按钮 */}
      <motion.button
        type="button"
        className="p-3 text-white/60 hover:text-white hover:bg-white/10 rounded-xl transition-all duration-300"
        disabled={isLoading}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <Paperclip size={20} />
      </motion.button>

      {/* 输入框 */}
      <div className="flex-1 relative">
        <textarea
          ref={textareaRef}
          value={message}
          onChange={handleInputChange}
          onKeyPress={handleKeyPress}
          placeholder="输入您的消息..."
          className="w-full resize-none input-modern rounded-xl px-4 py-3 pr-12 max-h-32"
          rows={1}
          disabled={isLoading}
        />
        
        {/* 表情按钮 */}
        <motion.button
          type="button"
          className="absolute right-3 bottom-3 text-white/60 hover:text-white transition-all duration-300"
          disabled={isLoading}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <Smile size={20} />
        </motion.button>
      </div>

      {/* 发送按钮 */}
      <motion.button
        type="submit"
        disabled={!message.trim() || isLoading}
        className={`p-3 rounded-xl transition-all duration-300 relative overflow-hidden ${
          message.trim() && !isLoading
            ? 'bg-gradient-primary text-white shadow-glow hover:shadow-glow-hover'
            : 'bg-white/10 text-white/40 cursor-not-allowed'
        }`}
        whileHover={message.trim() && !isLoading ? { scale: 1.05 } : {}}
        whileTap={message.trim() && !isLoading ? { scale: 0.95 } : {}}
      >
        {isLoading ? (
          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
        ) : (
          <Send size={20} />
        )}
        {message.trim() && !isLoading && (
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ duration: 0.6, repeat: Infinity, repeatDelay: 2 }}
          />
        )}
      </motion.button>
    </form>
  );
};

export default InputArea;
