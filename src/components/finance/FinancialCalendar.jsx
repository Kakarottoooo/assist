import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Plus, Edit3 } from 'lucide-react';
import { 
  format, 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek, 
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  isToday,
  addMonths,
  subMonths
} from 'date-fns';
import { zhCN } from 'date-fns/locale';

const FinancialCalendar = ({ expenses, categories, selectedDate, onDateSelect }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [showNoteForm, setShowNoteForm] = useState(false);
  const [dateNotes, setDateNotes] = useState(() => {
    const saved = localStorage.getItem('financialDateNotes');
    return saved ? JSON.parse(saved) : {};
  });
  const [noteText, setNoteText] = useState('');
  const [noteDate, setNoteDate] = useState(null);

  const weekDays = ['日', '一', '二', '三', '四', '五', '六'];
  
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const calendarStart = startOfWeek(monthStart);
  const calendarEnd = endOfWeek(monthEnd);
  
  const days = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

  // 获取指定日期的支出总额
  const getDayExpenses = (day) => {
    return expenses.filter(expense => 
      isSameDay(new Date(expense.date), day)
    );
  };

  // 获取指定日期的支出总额
  const getDayTotal = (day) => {
    const dayExpenses = getDayExpenses(day);
    return dayExpenses.reduce((total, expense) => total + expense.amount, 0);
  };

  // 获取日期样式
  const getDayClasses = (day) => {
    const baseClasses = 'relative h-24 flex flex-col border border-gray-200 cursor-pointer transition-all hover:bg-gray-50';
    
    if (!isSameMonth(day, currentDate)) {
      return `${baseClasses} bg-gray-50 text-gray-400`;
    }
    
    if (isToday(day)) {
      return `${baseClasses} bg-blue-50 border-blue-200`;
    }
    
    if (isSameDay(day, selectedDate)) {
      return `${baseClasses} bg-primary-50 border-primary-300 border-2`;
    }
    
    return `${baseClasses} bg-white`;
  };

  // 获取支出颜色指示器
  const getExpenseIndicator = (total) => {
    if (total === 0) return null;
    
    let colorClass = 'bg-green-500';
    if (total > 500) colorClass = 'bg-red-500';
    else if (total > 200) colorClass = 'bg-yellow-500';
    
    return (
      <div className={`absolute top-1 right-1 w-2 h-2 rounded-full ${colorClass}`}></div>
    );
  };

  // 保存日期备注
  const saveNote = () => {
    if (noteDate && noteText.trim()) {
      const dateKey = format(noteDate, 'yyyy-MM-dd');
      const newNotes = {
        ...dateNotes,
        [dateKey]: noteText.trim()
      };
      setDateNotes(newNotes);
      localStorage.setItem('financialDateNotes', JSON.stringify(newNotes));
    }
    setShowNoteForm(false);
    setNoteText('');
    setNoteDate(null);
  };

  // 获取日期备注
  const getDateNote = (day) => {
    const dateKey = format(day, 'yyyy-MM-dd');
    return dateNotes[dateKey];
  };

  const goToPreviousMonth = () => {
    setCurrentDate(subMonths(currentDate, 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(addMonths(currentDate, 1));
  };

  const goToToday = () => {
    const today = new Date();
    setCurrentDate(today);
    onDateSelect(today);
  };

  const handleDateClick = (day) => {
    onDateSelect(day);
  };

  const handleAddNote = (day) => {
    setNoteDate(day);
    setNoteText(getDateNote(day) || '');
    setShowNoteForm(true);
  };

  return (
    <div className="space-y-6">
      {/* 日历头部 */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <h2 className="text-xl font-bold text-gray-900">财务日历</h2>
            <div className="flex items-center space-x-2">
              <button
                onClick={goToPreviousMonth}
                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronLeft size={20} />
              </button>
              <h3 className="text-lg font-semibold text-gray-700 min-w-[120px] text-center">
                {format(currentDate, 'yyyy年 M月', { locale: zhCN })}
              </h3>
              <button
                onClick={goToNextMonth}
                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
          
          <button
            onClick={goToToday}
            className="px-4 py-2 text-sm font-medium text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
          >
            今天
          </button>
        </div>

        {/* 图例 */}
        <div className="flex items-center space-x-6 text-sm text-gray-600 mb-4">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span>低消费 (≤¥200)</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <span>中消费 (¥200-500)</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <span>高消费 (>¥500)</span>
          </div>
        </div>

        {/* 星期标题 */}
        <div className="grid grid-cols-7 gap-px mb-px">
          {weekDays.map((day) => (
            <div
              key={day}
              className="h-10 flex items-center justify-center text-sm font-medium text-gray-500 bg-gray-100"
            >
              {day}
            </div>
          ))}
        </div>

        {/* 日期网格 */}
        <div className="grid grid-cols-7 gap-px bg-gray-200">
          {days.map((day, index) => {
            const dayTotal = getDayTotal(day);
            const dayExpenses = getDayExpenses(day);
            const dateNote = getDateNote(day);
            
            return (
              <motion.div
                key={index}
                className={getDayClasses(day)}
                onClick={() => handleDateClick(day)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {getExpenseIndicator(dayTotal)}
                
                {/* 日期数字 */}
                <div className="flex items-center justify-between p-1">
                  <span className={`text-sm font-medium ${
                    !isSameMonth(day, currentDate) ? 'text-gray-400' : 'text-gray-900'
                  }`}>
                    {format(day, 'd')}
                  </span>
                  {isSameMonth(day, currentDate) && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAddNote(day);
                      }}
                      className="opacity-0 hover:opacity-100 transition-opacity p-1 hover:bg-gray-200 rounded"
                    >
                      <Edit3 size={10} />
                    </button>
                  )}
                </div>

                {/* 支出金额 */}
                {dayTotal > 0 && (
                  <div className="px-1">
                    <div className="text-xs font-semibold text-red-600">
                      ¥{dayTotal.toFixed(0)}
                    </div>
                    <div className="text-xs text-gray-500">
                      {dayExpenses.length}笔
                    </div>
                  </div>
                )}

                {/* 日期备注 */}
                {dateNote && (
                  <div className="px-1 pb-1">
                    <div className="text-xs text-blue-600 truncate" title={dateNote}>
                      📝 {dateNote}
                    </div>
                  </div>
                )}

                {/* 分类图标 */}
                {dayExpenses.length > 0 && (
                  <div className="flex flex-wrap gap-1 px-1 pb-1">
                    {Array.from(new Set(dayExpenses.map(e => e.category))).slice(0, 3).map(categoryId => {
                      const category = categories.find(c => c.id === categoryId);
                      return (
                        <span key={categoryId} className="text-xs">
                          {category?.icon || '📦'}
                        </span>
                      );
                    })}
                    {Array.from(new Set(dayExpenses.map(e => e.category))).length > 3 && (
                      <span className="text-xs text-gray-400">...</span>
                    )}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* 选中日期详情 */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          {format(selectedDate, 'M月d日 EEEE', { locale: zhCN })} 的支出详情
        </h3>
        
        {(() => {
          const dayExpenses = getDayExpenses(selectedDate);
          const dayTotal = getDayTotal(selectedDate);
          const dateNote = getDateNote(selectedDate);
          
          if (dayExpenses.length === 0 && !dateNote) {
            return (
              <div className="text-center py-8 text-gray-500">
                <span className="text-4xl mb-4 block">📅</span>
                <p>这一天还没有支出记录</p>
              </div>
            );
          }
          
          return (
            <div className="space-y-4">
              {/* 日总计 */}
              {dayTotal > 0 && (
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <span className="font-medium text-gray-700">当日总支出</span>
                  <span className="text-lg font-bold text-red-600">¥{dayTotal.toFixed(2)}</span>
                </div>
              )}
              
              {/* 日期备注 */}
              {dateNote && (
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-start space-x-2">
                    <span className="text-blue-600">📝</span>
                    <div>
                      <div className="font-medium text-blue-800">备注</div>
                      <div className="text-blue-700">{dateNote}</div>
                    </div>
                  </div>
                </div>
              )}
              
              {/* 支出列表 */}
              {dayExpenses.length > 0 && (
                <div className="space-y-2">
                  <h4 className="font-medium text-gray-700">支出明细</h4>
                  {dayExpenses.map((expense) => {
                    const category = categories.find(c => c.id === expense.category);
                    return (
                      <div key={expense.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <span className="text-lg">{category?.icon || '📦'}</span>
                          <div>
                            <div className="font-medium text-gray-900">{expense.merchant}</div>
                            <div className="text-sm text-gray-500">
                              {category?.label || '其他'}
                              {expense.notes && ` · ${expense.notes}`}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold text-gray-900">¥{expense.amount.toFixed(2)}</div>
                          <div className="text-xs text-gray-500">{expense.paymentMethod}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })()}
      </div>

      {/* 添加备注模态框 */}
      {showNoteForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-semibold mb-4">
              为 {noteDate && format(noteDate, 'M月d日', { locale: zhCN })} 添加备注
            </h3>
            <textarea
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="例如：朋友聚餐、出差、购物..."
              rows="3"
            />
            <div className="flex justify-end space-x-3 mt-4">
              <button
                onClick={() => setShowNoteForm(false)}
                className="px-4 py-2 text-gray-600 hover:text-gray-800"
              >
                取消
              </button>
              <button
                onClick={saveNote}
                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
              >
                保存
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FinancialCalendar;