import { 
  format, 
  addDays, 
  subDays, 
  addWeeks, 
  subWeeks, 
  addMonths, 
  subMonths, 
  startOfWeek, 
  endOfWeek, 
  startOfMonth, 
  endOfMonth, 
  isSameDay, 
  isToday, 
  isYesterday, 
  isTomorrow,
  differenceInDays,
  differenceInWeeks,
  differenceInMonths,
  parseISO,
  isValid
} from 'date-fns';
import { zhCN } from 'date-fns/locale';

// 格式化日期
export const formatDate = (date, formatStr = 'yyyy-MM-dd') => {
  if (!date || !isValid(date)) return '';
  return format(date, formatStr, { locale: zhCN });
};

// 格式化时间
export const formatTime = (date, formatStr = 'HH:mm') => {
  if (!date || !isValid(date)) return '';
  return format(date, formatStr, { locale: zhCN });
};

// 格式化日期时间
export const formatDateTime = (date, formatStr = 'yyyy-MM-dd HH:mm') => {
  if (!date || !isValid(date)) return '';
  return format(date, formatStr, { locale: zhCN });
};

// 获取相对时间描述
export const getRelativeTime = (date) => {
  if (!date || !isValid(date)) return '';
  
  if (isToday(date)) return '今天';
  if (isYesterday(date)) return '昨天';
  if (isTomorrow(date)) return '明天';
  
  const diff = differenceInDays(new Date(), date);
  if (diff > 0) {
    return `${diff}天前`;
  } else {
    return `${Math.abs(diff)}天后`;
  }
};

// 获取周的开始和结束日期
export const getWeekRange = (date = new Date()) => {
  const start = startOfWeek(date, { locale: zhCN });
  const end = endOfWeek(date, { locale: zhCN });
  return { start, end };
};

// 获取月的开始和结束日期
export const getMonthRange = (date = new Date()) => {
  const start = startOfMonth(date);
  const end = endOfMonth(date);
  return { start, end };
};

// 获取日期范围内的所有日期
export const getDatesInRange = (startDate, endDate) => {
  const dates = [];
  let currentDate = new Date(startDate);
  
  while (currentDate <= endDate) {
    dates.push(new Date(currentDate));
    currentDate = addDays(currentDate, 1);
  }
  
  return dates;
};

// 获取一周的所有日期
export const getWeekDates = (date = new Date()) => {
  const { start, end } = getWeekRange(date);
  return getDatesInRange(start, end);
};

// 获取一月的所有日期
export const getMonthDates = (date = new Date()) => {
  const { start, end } = getMonthRange(date);
  return getDatesInRange(start, end);
};

// 检查日期是否在范围内
export const isDateInRange = (date, startDate, endDate) => {
  return date >= startDate && date <= endDate;
};

// 获取两个日期之间的天数差
export const getDaysDifference = (date1, date2) => {
  return differenceInDays(date1, date2);
};

// 获取两个日期之间的周数差
export const getWeeksDifference = (date1, date2) => {
  return differenceInWeeks(date1, date2);
};

// 获取两个日期之间的月数差
export const getMonthsDifference = (date1, date2) => {
  return differenceInMonths(date1, date2);
};

// 添加天数
export const addDaysToDate = (date, days) => {
  return addDays(date, days);
};

// 减去天数
export const subtractDaysFromDate = (date, days) => {
  return subDays(date, days);
};

// 添加周数
export const addWeeksToDate = (date, weeks) => {
  return addWeeks(date, weeks);
};

// 减去周数
export const subtractWeeksFromDate = (date, weeks) => {
  return subWeeks(date, weeks);
};

// 添加月数
export const addMonthsToDate = (date, months) => {
  return addMonths(date, months);
};

// 减去月数
export const subtractMonthsFromDate = (date, months) => {
  return subMonths(date, months);
};

// 获取日期的星期几
export const getDayOfWeek = (date) => {
  return format(date, 'EEEE', { locale: zhCN });
};

// 获取日期的星期几（简短）
export const getDayOfWeekShort = (date) => {
  return format(date, 'EEE', { locale: zhCN });
};

// 获取月份名称
export const getMonthName = (date) => {
  return format(date, 'MMMM', { locale: zhCN });
};

// 获取月份名称（简短）
export const getMonthNameShort = (date) => {
  return format(date, 'MMM', { locale: zhCN });
};

// 解析日期字符串
export const parseDateString = (dateString) => {
  try {
    return parseISO(dateString);
  } catch (error) {
    console.error('日期解析错误:', error);
    return null;
  }
};

// 验证日期是否有效
export const isValidDate = (date) => {
  return date && isValid(date);
};

// 获取当前时间戳
export const getCurrentTimestamp = () => {
  return new Date().getTime();
};

// 格式化时间戳
export const formatTimestamp = (timestamp, formatStr = 'yyyy-MM-dd HH:mm:ss') => {
  const date = new Date(timestamp);
  return formatDate(date, formatStr);
};

// 获取年龄
export const getAge = (birthDate) => {
  const today = new Date();
  const birth = new Date(birthDate);
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  
  return age;
};

// 获取工作日（排除周末）
export const getWorkingDays = (startDate, endDate) => {
  const dates = getDatesInRange(startDate, endDate);
  return dates.filter(date => {
    const dayOfWeek = date.getDay();
    return dayOfWeek !== 0 && dayOfWeek !== 6; // 0是周日，6是周六
  });
};

// 获取工作日数量
export const getWorkingDaysCount = (startDate, endDate) => {
  return getWorkingDays(startDate, endDate).length;
};

// 检查是否为工作日
export const isWorkingDay = (date) => {
  const dayOfWeek = date.getDay();
  return dayOfWeek !== 0 && dayOfWeek !== 6;
};

// 获取下一个工作日
export const getNextWorkingDay = (date) => {
  let nextDay = addDays(date, 1);
  while (!isWorkingDay(nextDay)) {
    nextDay = addDays(nextDay, 1);
  }
  return nextDay;
};

// 获取上一个工作日
export const getPreviousWorkingDay = (date) => {
  let prevDay = subDays(date, 1);
  while (!isWorkingDay(prevDay)) {
    prevDay = subDays(prevDay, 1);
  }
  return prevDay;
};

// 格式化持续时间
export const formatDuration = (minutes) => {
  if (minutes < 60) {
    return `${minutes}分钟`;
  } else if (minutes < 1440) { // 24小时
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return remainingMinutes > 0 ? `${hours}小时${remainingMinutes}分钟` : `${hours}小时`;
  } else {
    const days = Math.floor(minutes / 1440);
    const remainingHours = Math.floor((minutes % 1440) / 60);
    return remainingHours > 0 ? `${days}天${remainingHours}小时` : `${days}天`;
  }
};

// 获取时间段的开始和结束时间
export const getTimeRange = (startTime, endTime) => {
  return {
    start: formatTime(startTime, 'HH:mm'),
    end: formatTime(endTime, 'HH:mm'),
    duration: formatDuration(differenceInMinutes(endTime, startTime))
  };
};
