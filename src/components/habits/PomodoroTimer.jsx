import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, RotateCcw, Settings, Clock, Coffee, Target, Volume2, VolumeX, CheckCircle } from 'lucide-react';

const PomodoroTimer = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [currentSession, setCurrentSession] = useState('work'); // work, shortBreak, longBreak
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes in seconds
  const [completedPomodoros, setCompletedPomodoros] = useState(0);
  const [showSettings, setShowSettings] = useState(false);
  
  // Customizable times (in minutes)
  const [workTime, setWorkTime] = useState(25);
  const [shortBreakTime, setShortBreakTime] = useState(5);
  const [longBreakTime, setLongBreakTime] = useState(15);
  const [pomodorosUntilLongBreak, setPomodorosUntilLongBreak] = useState(4);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [sessionHistory, setSessionHistory] = useState([]);
  const [sessionStartTime, setSessionStartTime] = useState(null);
  const [isEditingTime, setIsEditingTime] = useState(false);
  const [editingTime, setEditingTime] = useState('');
  
  const intervalRef = useRef(null);
  const audioRef = useRef(null);

  // Load session history from localStorage on mount
  useEffect(() => {
    const savedHistory = localStorage.getItem('pomodoroSessionHistory');
    if (savedHistory) {
      setSessionHistory(JSON.parse(savedHistory));
    }
  }, []);

  // Timer logic
  useEffect(() => {
    if (isRunning && !isPaused) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            handleSessionComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [isRunning, isPaused]);

  // Audio notification - Create different sounds for different actions
  useEffect(() => {
    // Create different beep sounds using Web Audio API
    const createSound = (frequency, duration = 0.3, type = 'single') => {
      return () => {
        try {
          const audioContext = new (window.AudioContext || window.webkitAudioContext)();
          const oscillator = audioContext.createOscillator();
          const gainNode = audioContext.createGain();
          
          oscillator.connect(gainNode);
          gainNode.connect(audioContext.destination);
          
          if (type === 'single') {
            oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
          } else if (type === 'double') {
            oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
            oscillator.frequency.setValueAtTime(frequency * 1.2, audioContext.currentTime + 0.1);
          } else if (type === 'triple') {
            oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
            oscillator.frequency.setValueAtTime(frequency * 1.3, audioContext.currentTime + 0.1);
            oscillator.frequency.setValueAtTime(frequency * 1.6, audioContext.currentTime + 0.2);
          }
          
          gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
          gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
          
          oscillator.start(audioContext.currentTime);
          oscillator.stop(audioContext.currentTime + duration);
        } catch (error) {
          console.log('Audio playback failed:', error);
        }
      };
    };
    
    audioRef.current = { 
      playStart: createSound(600, 0.2, 'double'),      // Start: double beep, higher pitch
      playStop: createSound(400, 0.2, 'single'),       // Stop: single beep, lower pitch
      playComplete: createSound(800, 0.4, 'triple')    // Complete: triple beep, highest pitch
    };
  }, []);

  const handleSessionComplete = () => {
    if (soundEnabled && audioRef.current) {
      audioRef.current.playComplete();
    }
    
    // Record session completion
    if (sessionStartTime) {
      const endTime = new Date();
      const sessionRecord = {
        id: Date.now(),
        type: currentSession,
        startTime: sessionStartTime,
        endTime: endTime,
        duration: Math.floor((endTime - sessionStartTime) / 1000 / 60), // duration in minutes
        completed: true
      };
      setSessionHistory(prev => {
        const newHistory = [sessionRecord, ...prev.slice(0, 9)]; // Keep last 10 sessions
        // Save to localStorage for calendar integration
        localStorage.setItem('pomodoroSessionHistory', JSON.stringify(newHistory));
        return newHistory;
      });
    }
    
    if (currentSession === 'work') {
      const newCompleted = completedPomodoros + 1;
      setCompletedPomodoros(newCompleted);
      
      // Check if it's time for a long break
      if (newCompleted % pomodorosUntilLongBreak === 0) {
        setCurrentSession('longBreak');
        setTimeLeft(longBreakTime * 60);
      } else {
        setCurrentSession('shortBreak');
        setTimeLeft(shortBreakTime * 60);
      }
    } else {
      setCurrentSession('work');
      setTimeLeft(workTime * 60);
    }
    
    setIsRunning(false);
    setIsPaused(false);
    setSessionStartTime(null);
  };

  const startTimer = () => {
    setIsRunning(true);
    setIsPaused(false);
    if (!sessionStartTime) {
      setSessionStartTime(new Date());
    }
    
    // Play start sound
    if (soundEnabled && audioRef.current) {
      audioRef.current.playStart();
    }
  };

  const pauseTimer = () => {
    const wasRunning = isRunning && !isPaused;
    setIsPaused(!isPaused);
    
    // Play stop sound when pausing
    if (wasRunning && soundEnabled && audioRef.current) {
      audioRef.current.playStop();
    }
  };

  const resetTimer = () => {
    const wasRunning = isRunning;
    setIsRunning(false);
    setIsPaused(false);
    setTimeLeft(currentSession === 'work' ? workTime * 60 : 
                currentSession === 'shortBreak' ? shortBreakTime * 60 : 
                longBreakTime * 60);
    setSessionStartTime(null);
    
    // Play stop sound when resetting (if timer was running)
    if (wasRunning && soundEnabled && audioRef.current) {
      audioRef.current.playStop();
    }
  };

  const switchSession = (session) => {
    setCurrentSession(session);
    setIsRunning(false);
    setIsPaused(false);
    setTimeLeft(session === 'work' ? workTime * 60 : 
                session === 'shortBreak' ? shortBreakTime * 60 : 
                longBreakTime * 60);
    setSessionStartTime(null);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getProgress = () => {
    const total = currentSession === 'work' ? workTime * 60 : 
                  currentSession === 'shortBreak' ? shortBreakTime * 60 : 
                  longBreakTime * 60;
    return ((total - timeLeft) / total) * 100;
  };

  const getSessionInfo = () => {
    switch (currentSession) {
      case 'work':
        return { title: '专注时间', icon: Target, color: 'from-blue-500 to-blue-600', emoji: '🍅' };
      case 'shortBreak':
        return { title: '短休息', icon: Coffee, color: 'from-green-500 to-green-600', emoji: '☕' };
      case 'longBreak':
        return { title: '长休息', icon: Clock, color: 'from-purple-500 to-purple-600', emoji: '🛋️' };
      default:
        return { title: '专注时间', icon: Target, color: 'from-blue-500 to-blue-600', emoji: '🍅' };
    }
  };

  const handleTimeChange = (session, newTime) => {
    const time = Math.max(1, Math.min(60, parseInt(newTime) || 1));
    
    if (session === 'work') {
      setWorkTime(time);
      if (currentSession === 'work') {
        setTimeLeft(time * 60);
      }
    } else if (session === 'shortBreak') {
      setShortBreakTime(time);
      if (currentSession === 'shortBreak') {
        setTimeLeft(time * 60);
      }
    } else if (session === 'longBreak') {
      setLongBreakTime(time);
      if (currentSession === 'longBreak') {
        setTimeLeft(time * 60);
      }
    }
  };

  const formatSessionTime = (date) => {
    return date.toLocaleTimeString('zh-CN', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const getSessionTypeLabel = (type) => {
    switch (type) {
      case 'work': return '🍅 专注';
      case 'shortBreak': return '☕ 短休';
      case 'longBreak': return '🛋️ 长休';
      default: return '🍅 专注';
    }
  };

  const handleTimerClick = () => {
    if (!isRunning) {
      setIsEditingTime(true);
      setEditingTime(Math.floor(timeLeft / 60).toString());
    }
  };

  const handleTimeEditSubmit = () => {
    const newMinutes = Math.max(1, Math.min(60, parseInt(editingTime) || 1));
    const newSeconds = newMinutes * 60;
    
    setTimeLeft(newSeconds);
    
    // Update the corresponding session time
    if (currentSession === 'work') {
      setWorkTime(newMinutes);
    } else if (currentSession === 'shortBreak') {
      setShortBreakTime(newMinutes);
    } else if (currentSession === 'longBreak') {
      setLongBreakTime(newMinutes);
    }
    
    setIsEditingTime(false);
    setEditingTime('');
  };

  const handleTimeEditCancel = () => {
    setIsEditingTime(false);
    setEditingTime('');
  };

  const handleTimeEditKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleTimeEditSubmit();
    } else if (e.key === 'Escape') {
      handleTimeEditCancel();
    }
  };

  const sessionInfo = getSessionInfo();
  const SessionIcon = sessionInfo.icon;

  return (
    <div className="glass-card rounded-2xl border border-white/20 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-gradient mb-2">🍅 番茄工作法</h3>
          <p className="text-white/60">专注力训练的黄金标准</p>
        </div>
        <button
          onClick={() => setSoundEnabled(!soundEnabled)}
          className="p-2 glass-card rounded-xl border border-white/20 hover:bg-white/10 transition-colors"
        >
          {soundEnabled ? <Volume2 size={20} className="text-white/80" /> : <VolumeX size={20} className="text-white/80" />}
        </button>
      </div>


      {/* Session Tabs with Inline Time Editing */}
      <div className="flex space-x-2 mb-6">
        {[
          { key: 'work', label: '专注', emoji: '🍅', time: workTime },
          { key: 'shortBreak', label: '短休', emoji: '☕', time: shortBreakTime },
          { key: 'longBreak', label: '长休', emoji: '🛋️', time: longBreakTime }
        ].map((session) => (
          <div
            key={session.key}
            className={`flex-1 rounded-xl border transition-all ${
              currentSession === session.key
                ? 'bg-gradient-primary border-white/30 text-white shadow-glow'
                : 'glass-card border-white/20 text-white/80 hover:bg-white/10'
            }`}
          >
            <button
              onClick={() => switchSession(session.key)}
              className="w-full py-3 px-4 flex items-center justify-center"
            >
              <span className="text-lg mr-2">{session.emoji}</span>
              {session.label}
            </button>
            <div className="px-4 pb-3">
              <div className="flex items-center justify-center space-x-2">
                <input
                  type="number"
                  min="1"
                  max="60"
                  value={session.time}
                  onChange={(e) => handleTimeChange(session.key, e.target.value)}
                  className="w-12 text-center bg-white/10 border border-white/20 rounded-lg px-2 py-1 text-sm"
                  onClick={(e) => e.stopPropagation()}
                />
                <span className="text-xs opacity-80">分钟</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Timer Display */}
      <div className="text-center mb-6">
        <div className={`inline-flex items-center justify-center w-32 h-32 rounded-full bg-gradient-to-br ${sessionInfo.color} shadow-glow mb-4`}>
          <SessionIcon size={40} className="text-white" />
        </div>
        <h2 className="text-3xl font-bold text-white mb-2">{sessionInfo.title}</h2>
        {isEditingTime ? (
          <div className="mb-4">
            <input
              type="number"
              min="1"
              max="60"
              value={editingTime}
              onChange={(e) => setEditingTime(e.target.value)}
              onKeyPress={handleTimeEditKeyPress}
              onBlur={handleTimeEditSubmit}
              className="text-6xl font-mono font-bold text-center bg-transparent border-2 border-white/30 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-white/60"
              autoFocus
            />
            <div className="text-sm text-white/60 mt-2">按 Enter 确认，Esc 取消</div>
          </div>
        ) : (
          <div 
            className="text-6xl font-mono font-bold text-gradient mb-4 cursor-pointer hover:opacity-80 transition-opacity"
            onClick={handleTimerClick}
            title={!isRunning ? "点击编辑时间" : ""}
          >
            {formatTime(timeLeft)}
          </div>
        )}
        
        {/* Progress Ring */}
        <div className="relative w-48 h-48 mx-auto mb-6">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="45"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="8"
              fill="none"
            />
            <motion.circle
              cx="50"
              cy="50"
              r="45"
              stroke="url(#gradient)"
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 45}`}
              strokeDashoffset={`${2 * Math.PI * 45 * (1 - getProgress() / 100)}`}
              initial={{ strokeDashoffset: 2 * Math.PI * 45 }}
              animate={{ strokeDashoffset: 2 * Math.PI * 45 * (1 - getProgress() / 100) }}
              transition={{ duration: 0.5 }}
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#667eea" />
                <stop offset="100%" stopColor="#764ba2" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      {/* Controls */}
      <div className="flex justify-center space-x-4 mb-6">
        <motion.button
          onClick={isRunning ? pauseTimer : startTimer}
          className={`px-8 py-4 rounded-2xl font-semibold text-white shadow-glow ${
            isRunning && !isPaused
              ? 'bg-gradient-to-r from-red-500 to-red-600'
              : 'bg-gradient-to-r from-green-500 to-green-600'
          }`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {isRunning && !isPaused ? (
            <>
              <Pause size={20} className="inline mr-2" />
              暂停
            </>
          ) : (
            <>
              <Play size={20} className="inline mr-2" />
              {isPaused ? '继续' : '开始'}
            </>
          )}
        </motion.button>
        
        <motion.button
          onClick={resetTimer}
          className="px-6 py-4 glass-card rounded-2xl border border-white/20 text-white/80 hover:bg-white/10 transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <RotateCcw size={20} className="inline mr-2" />
          重置
        </motion.button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-3 gap-4">
        <div className="text-center p-4 glass-card rounded-xl border border-white/20">
          <div className="text-2xl font-bold text-gradient">{completedPomodoros}</div>
          <div className="text-sm text-white/60">已完成番茄钟</div>
        </div>
        <div className="text-center p-4 glass-card rounded-xl border border-white/20">
          <div className="text-2xl font-bold text-gradient">
            {Math.floor(completedPomodoros / pomodorosUntilLongBreak)}
          </div>
          <div className="text-sm text-white/60">完成轮次</div>
        </div>
        <div className="text-center p-4 glass-card rounded-xl border border-white/20">
          <div className="text-2xl font-bold text-gradient">
            {completedPomodoros * workTime}
          </div>
          <div className="text-sm text-white/60">专注分钟</div>
        </div>
      </div>

      {/* Session History */}
      {sessionHistory.length > 0 && (
        <div className="mt-6 p-4 glass-card rounded-xl border border-white/20">
          <h4 className="text-lg font-semibold text-white mb-3 flex items-center">
            <CheckCircle size={20} className="mr-2" />
            最近完成的会话
          </h4>
          <div className="space-y-2">
            {sessionHistory.slice(0, 5).map((session) => (
              <div key={session.id} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                <div className="flex items-center space-x-3">
                  <span className="text-lg">{getSessionTypeLabel(session.type).split(' ')[0]}</span>
                  <div>
                    <div className="text-sm font-medium text-white">
                      {getSessionTypeLabel(session.type)}
                    </div>
                    <div className="text-xs text-white/60">
                      {formatSessionTime(session.startTime)} - {formatSessionTime(session.endTime)}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-white">{session.duration} 分钟</div>
                  <div className="text-xs text-white/60">已完成</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tips */}
      <div className="mt-6 p-4 glass-card rounded-xl border border-white/20">
        <h4 className="text-lg font-semibold text-white mb-3">💡 番茄工作法技巧</h4>
        <ul className="space-y-2 text-sm text-white/80">
          <li>• 专注期间避免任何干扰，关闭通知</li>
          <li>• 休息时间完全放松，不要思考工作</li>
          <li>• 每4个番茄钟后进行15-30分钟长休息</li>
          <li>• 记录每个番茄钟的完成情况</li>
        </ul>
      </div>
    </div>
  );
};

export default PomodoroTimer;
