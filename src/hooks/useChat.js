import { useState, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';

export const useChat = () => {
  const [messages, setMessages] = useState([
    {
      id: uuidv4(),
      content: '您好！我是您的AI助手，有什么可以帮助您的吗？',
      sender: 'assistant',
      timestamp: new Date()
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = useCallback(async (content) => {
    if (!content.trim()) return;

    // 添加用户消息
    const userMessage = {
      id: uuidv4(),
      content: content.trim(),
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      // 模拟AI响应
      await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));
      
      // 生成AI响应
      const aiResponse = generateAIResponse(content);
      
      const assistantMessage = {
        id: uuidv4(),
        content: aiResponse,
        sender: 'assistant',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('发送消息失败:', error);
      
      const errorMessage = {
        id: uuidv4(),
        content: '抱歉，我遇到了一些问题。请稍后再试。',
        sender: 'assistant',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const generateAIResponse = (userMessage) => {
    const responses = [
      '我理解您的想法，让我为您提供一些建议...',
      '这是一个很好的问题！根据我的分析...',
      '我建议您可以尝试以下方法...',
      '让我帮您分析一下这个情况...',
      '基于您提供的信息，我认为...',
      '这是一个有趣的观点，让我详细解释一下...',
      '我完全理解您的需求，这里是解决方案...',
      '让我为您提供一些实用的建议...',
      '根据最佳实践，我推荐...',
      '这是一个常见的问题，让我为您解答...'
    ];

    // 根据用户消息内容生成更相关的响应
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('你好') || lowerMessage.includes('hi') || lowerMessage.includes('hello')) {
      return '您好！很高兴见到您。我是您的AI助手，可以帮您处理各种问题，包括日程安排、目标管理、习惯追踪等。有什么我可以帮助您的吗？';
    }
    
    if (lowerMessage.includes('目标') || lowerMessage.includes('计划')) {
      return '目标管理是个人成长的重要部分。我建议您：\n1. 设定SMART目标（具体、可衡量、可实现、相关、有时限）\n2. 将大目标分解为小步骤\n3. 定期回顾和调整\n4. 庆祝小成就\n\n您想设定什么类型的目标呢？';
    }
    
    if (lowerMessage.includes('习惯') || lowerMessage.includes('养成')) {
      return '习惯养成需要时间和耐心。我的建议：\n1. 从小的、容易实现的习惯开始\n2. 设定明确的触发条件\n3. 记录和追踪进度\n4. 找到内在动机\n5. 建立支持系统\n\n您想培养什么习惯呢？';
    }
    
    if (lowerMessage.includes('时间') || lowerMessage.includes('管理')) {
      return '时间管理是提高效率的关键。我推荐：\n1. 使用番茄工作法\n2. 优先级矩阵（重要且紧急）\n3. 时间块规划\n4. 减少干扰\n5. 定期回顾和优化\n\n您想了解哪种时间管理方法？';
    }
    
    if (lowerMessage.includes('谢谢') || lowerMessage.includes('感谢')) {
      return '不客气！很高兴能帮助到您。如果您还有其他问题，随时可以问我。祝您生活愉快！';
    }

    // 随机选择一个响应
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const clearMessages = useCallback(() => {
    setMessages([{
      id: uuidv4(),
      content: '您好！我是您的AI助手，有什么可以帮助您的吗？',
      sender: 'assistant',
      timestamp: new Date()
    }]);
  }, []);

  return {
    messages,
    sendMessage,
    clearMessages,
    isLoading
  };
};
