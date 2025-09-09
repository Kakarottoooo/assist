import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Target, Calendar, TrendingUp, Heart, Shield } from 'lucide-react';

const SelfDisciplineTracker = () => {
  const [currentStreak, setCurrentStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [todayStatus, setTodayStatus] = useState(null); // null, 'success', 'relapse'
  const [streakHistory, setStreakHistory] = useState([]);
  const [showMotivation, setShowMotivation] = useState(false);

  // Load data from localStorage on component mount
  useEffect(() => {
    const savedData = localStorage.getItem('selfDisciplineData');
    if (savedData) {
      const data = JSON.parse(savedData);
      setCurrentStreak(data.currentStreak || 0);
      setBestStreak(data.bestStreak || 0);
      setTodayStatus(data.todayStatus || null);
      setStreakHistory(data.streakHistory || []);
    }
  }, []);

  // Save data to localStorage whenever state changes
  useEffect(() => {
    const data = {
      currentStreak,
      bestStreak,
      todayStatus,
      streakHistory
    };
    localStorage.setItem('selfDisciplineData', JSON.stringify(data));
  }, [currentStreak, bestStreak, todayStatus, streakHistory]);

  const handleSuccess = () => {
    if (todayStatus === null) {
      const newStreak = currentStreak + 1;
      setCurrentStreak(newStreak);
      setBestStreak(Math.max(bestStreak, newStreak));
      setTodayStatus('success');
      
      // Add to history
      const today = new Date().toISOString().split('T')[0];
      setStreakHistory(prev => [...prev, { date: today, status: 'success', streak: newStreak }]);
      
      // Show motivation
      setShowMotivation(true);
      setTimeout(() => setShowMotivation(false), 3000);
    }
  };

  const handleRelapse = () => {
    if (todayStatus === null) {
      setCurrentStreak(0);
      setTodayStatus('relapse');
      
      // Add to history
      const today = new Date().toISOString().split('T')[0];
      setStreakHistory(prev => [...prev, { date: today, status: 'relapse', streak: 0 }]);
    }
  };

  const getMotivationalMessage = () => {
    if (currentStreak === 0) {
      return "Every journey begins with a single step. You've got this! 💪";
    } else if (currentStreak < 7) {
      return "Building momentum! Keep going strong! 🔥";
    } else if (currentStreak < 30) {
      return "Incredible progress! You're developing real discipline! ⭐";
    } else if (currentStreak < 90) {
      return "Outstanding! You're mastering self-control! 🏆";
    } else {
      return "Legendary discipline! You're an inspiration! 🌟";
    }
  };

  const getStreakColor = () => {
    if (currentStreak === 0) return 'from-gray-500 to-gray-600';
    if (currentStreak < 7) return 'from-blue-500 to-blue-600';
    if (currentStreak < 30) return 'from-green-500 to-green-600';
    if (currentStreak < 90) return 'from-purple-500 to-purple-600';
    return 'from-yellow-500 to-yellow-600';
  };

  const getTrophyCount = () => {
    return Math.floor(currentStreak / 7); // One trophy per week
  };

  return (
    <div className="glass-card rounded-2xl border border-white/20 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-gradient mb-2 flex items-center">
            <Shield size={24} className="mr-2" />
            戒色追踪
          </h3>
          <p className="text-white/60">培养自我控制力，成就更好的自己</p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-gradient">{currentStreak}</div>
          <div className="text-sm text-white/60">当前连续天数</div>
        </div>
      </div>

      {/* Current Streak Display */}
      <div className="text-center mb-6">
        <div className={`inline-flex items-center justify-center w-32 h-32 rounded-full bg-gradient-to-br ${getStreakColor()} shadow-glow mb-4`}>
          <Trophy size={40} className="text-white" />
        </div>
        <h2 className="text-3xl font-bold text-white mb-2">
          {currentStreak} 天
        </h2>
        <p className="text-white/60">连续自律</p>
        
        {/* Trophy Display */}
        {getTrophyCount() > 0 && (
          <div className="mt-4 flex justify-center space-x-2">
            {Array.from({ length: getTrophyCount() }, (_, i) => (
              <motion.span
                key={i}
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="text-2xl"
              >
                🏆
              </motion.span>
            ))}
          </div>
        )}
      </div>

      {/* Daily Check-in */}
      <div className="mb-6">
        <h4 className="text-lg font-semibold text-white mb-4 text-center">今日状态</h4>
        {todayStatus === null ? (
          <div className="flex space-x-4 justify-center">
            <motion.button
              onClick={handleSuccess}
              className="flex-1 py-4 px-6 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-green-500/25 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="flex items-center justify-center space-x-2">
                <span className="text-xl">✅</span>
                <span>今日成功</span>
              </div>
            </motion.button>
            <motion.button
              onClick={handleRelapse}
              className="flex-1 py-4 px-6 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-red-500/25 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="flex items-center justify-center space-x-2">
                <span className="text-xl">❌</span>
                <span>重新开始</span>
              </div>
            </motion.button>
          </div>
        ) : (
          <div className="text-center">
            <div className={`inline-flex items-center space-x-2 px-6 py-3 rounded-xl ${
              todayStatus === 'success' 
                ? 'bg-gradient-to-r from-green-500 to-green-600 text-white' 
                : 'bg-gradient-to-r from-red-500 to-red-600 text-white'
            }`}>
              <span className="text-xl">
                {todayStatus === 'success' ? '✅' : '❌'}
              </span>
              <span className="font-semibold">
                {todayStatus === 'success' ? '今日已完成' : '重新开始'}
              </span>
            </div>
            <p className="text-white/60 mt-2 text-sm">
              {todayStatus === 'success' 
                ? '恭喜！继续保持这个势头！' 
                : '没关系，明天是新的开始！'
              }
            </p>
          </div>
        )}
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="text-center p-4 glass-card rounded-xl border border-white/20">
          <div className="text-2xl font-bold text-gradient">{bestStreak}</div>
          <div className="text-sm text-white/60">最佳记录</div>
        </div>
        <div className="text-center p-4 glass-card rounded-xl border border-white/20">
          <div className="text-2xl font-bold text-gradient">
            {streakHistory.filter(h => h.status === 'success').length}
          </div>
          <div className="text-sm text-white/60">成功天数</div>
        </div>
      </div>

      {/* Recent History */}
      {streakHistory.length > 0 && (
        <div className="mb-6">
          <h4 className="text-lg font-semibold text-white mb-4">最近记录</h4>
          <div className="space-y-2 max-h-32 overflow-y-auto">
            {streakHistory.slice(-5).reverse().map((record, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                <div className="flex items-center space-x-3">
                  <span className="text-lg">
                    {record.status === 'success' ? '✅' : '❌'}
                  </span>
                  <div>
                    <div className="text-sm font-medium text-white">
                      {new Date(record.date).toLocaleDateString('zh-CN')}
                    </div>
                    <div className="text-xs text-white/60">
                      {record.status === 'success' ? '成功' : '重新开始'}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-white">{record.streak} 天</div>
                  <div className="text-xs text-white/60">连续</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Motivational Message */}
      <AnimatePresence>
        {showMotivation && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="p-4 bg-gradient-to-r from-green-500/20 to-blue-500/20 border border-green-400/30 rounded-xl text-center"
          >
            <div className="flex items-center justify-center space-x-2 mb-2">
              <Heart size={20} className="text-green-400" />
              <span className="text-green-400 font-semibold">加油！</span>
            </div>
            <p className="text-white/80 text-sm">{getMotivationalMessage()}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tips */}
      <div className="mt-6 p-4 glass-card rounded-xl border border-white/20">
        <h4 className="text-lg font-semibold text-white mb-3">💡 自律小贴士</h4>
        <ul className="space-y-2 text-sm text-white/80">
          <li>• 设定明确的目标和奖励机制</li>
          <li>• 找到替代活动来转移注意力</li>
          <li>• 记录进步，庆祝每一个小胜利</li>
          <li>• 记住：自律是通往自由的桥梁</li>
        </ul>
      </div>
    </div>
  );
};

export default SelfDisciplineTracker;
