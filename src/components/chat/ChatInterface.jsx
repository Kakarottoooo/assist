import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot, User, Zap, Sparkles, BookOpen, Save } from 'lucide-react';
import MessageBubble from './MessageBubble';
import InputArea from './InputArea';
import { useChat } from '../../hooks/useChat';
import { useMemoData } from '../../hooks/useMemoData';

const ChatInterface = () => {
  const { messages, sendMessage, isLoading } = useChat();
  const { saveChatToMemo } = useMemoData();
  const messagesEndRef = useRef(null);
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [saveTitle, setSaveTitle] = useState('');
  const [saveSummary, setSaveSummary] = useState('');

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSaveToMemo = () => {
    if (messages.length === 0) return;
    
    // Auto-generate title and summary
    const firstUserMessage = messages.find(m => m.role === 'user')?.content || '';
    const autoTitle = firstUserMessage.slice(0, 50) + (firstUserMessage.length > 50 ? '...' : '');
    
    setSaveTitle(autoTitle);
    setSaveSummary(generateChatSummary());
    setShowSaveModal(true);
  };

  const generateChatSummary = () => {
    if (messages.length === 0) return '';
    
    const userMessages = messages.filter(m => m.role === 'user');
    const aiMessages = messages.filter(m => m.role === 'assistant');
    
    const topics = [];
    userMessages.forEach(msg => {
      if (msg.content.includes('？') || msg.content.includes('?')) {
        topics.push('询问相关问题');
      }
      if (msg.content.includes('如何') || msg.content.includes('怎么')) {
        topics.push('寻求方法指导');
      }
      if (msg.content.includes('分析') || msg.content.includes('评价')) {
        topics.push('请求分析评价');
      }
    });

    return `与AI助手进行了${messages.length}轮对话，主要讨论了：${topics.join('、') || '各种问题'}。AI提供了详细的解答和建议。`;
  };

  const confirmSaveToMemo = () => {
    const chatData = {
      messages: messages,
      title: saveTitle || `AI对话 - ${new Date().toLocaleDateString('zh-CN')}`,
      summary: saveSummary
    };
    
    saveChatToMemo(chatData);
    setShowSaveModal(false);
    setSaveTitle('');
    setSaveSummary('');
    
    // Show success message (you can add a toast notification here)
    alert('对话已保存到备忘录！');
  };

  return (
    <div className="max-w-5xl mx-auto h-[calc(100vh-8rem)] flex flex-col">
      {/* 聊天头部 */}
      <div className="glass-card rounded-t-2xl border-b border-white/20 p-6 mb-4">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <div className="w-12 h-12 bg-gradient-primary rounded-2xl flex items-center justify-center shadow-glow">
              <Bot className="text-white" size={24} />
            </div>
            <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-success rounded-full flex items-center justify-center">
              <Sparkles className="text-white" size={12} />
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gradient">AI 智能助手</h2>
            <p className="text-white/60">
              {isLoading ? '正在思考...' : '基于先进AI技术，为您提供智能对话服务'}
            </p>
          </div>
          <div className="ml-auto flex items-center space-x-3">
            {messages.length > 0 && (
              <button
                onClick={handleSaveToMemo}
                className="flex items-center space-x-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-xl border border-white/20 text-white transition-all"
                title="保存对话到备忘录"
              >
                <BookOpen size={16} />
                <span>保存到第二大脑</span>
              </button>
            )}
            <div className="status-indicator"></div>
            <span className="text-white/80 font-medium">在线</span>
          </div>
        </div>
      </div>

      {/* 消息列表 */}
      <div className="flex-1 overflow-y-auto space-y-4 p-4">
        <AnimatePresence>
          {messages.map((message, index) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <MessageBubble message={message} />
            </motion.div>
          ))}
        </AnimatePresence>
        
        {/* 加载指示器 */}
        {isLoading && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center space-x-3 text-white/80 p-4 glass-card rounded-2xl"
          >
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-gradient-primary rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-gradient-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
              <div className="w-2 h-2 bg-gradient-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            </div>
            <span className="text-sm font-medium">AI 正在思考中...</span>
            <Zap className="text-gradient-primary animate-pulse" size={16} />
          </motion.div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* 输入区域 */}
      <div className="glass-card rounded-2xl border border-white/20 p-4 mt-4">
        <InputArea onSendMessage={sendMessage} isLoading={isLoading} />
      </div>

      {/* 保存到备忘录模态框 */}
      {showSaveModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl p-6 w-full max-w-md mx-4"
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <BookOpen size={20} className="text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">保存到第二大脑</h3>
                <p className="text-sm text-gray-500">将这次对话保存到您的备忘录中</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  标题
                </label>
                <input
                  type="text"
                  value={saveTitle}
                  onChange={(e) => setSaveTitle(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="为这次对话起个标题..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  摘要 (可选)
                </label>
                <textarea
                  value={saveSummary}
                  onChange={(e) => setSaveSummary(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows="3"
                  placeholder="对话摘要会自动生成，您也可以编辑..."
                />
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <div className="flex items-start space-x-2">
                  <Sparkles size={16} className="text-blue-600 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-blue-900">AI 自动处理</p>
                    <p className="text-xs text-blue-700">
                      AI 将自动为对话生成标签，并分析其中的知识点，建立与其他笔记的关联
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => setShowSaveModal(false)}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                取消
              </button>
              <button
                onClick={confirmSaveToMemo}
                className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all flex items-center space-x-2"
              >
                <Save size={16} />
                <span>保存</span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default ChatInterface;
