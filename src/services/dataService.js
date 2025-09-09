// 数据服务 - 处理数据持久化和本地存储

class DataService {
  constructor() {
    this.storageKey = 'personal-assistant-data';
    this.initializeStorage();
  }

  // 初始化存储
  initializeStorage() {
    if (!localStorage.getItem(this.storageKey)) {
      const initialData = {
        version: '1.0.0',
        lastUpdated: new Date().toISOString(),
        user: {
          name: '用户',
          preferences: {
            theme: 'light',
            language: 'zh-CN',
            notifications: true
          }
        },
        habits: [],
        goals: [],
        events: [],
        todos: [],
        network: {
          nodes: [],
          edges: []
        },
        chat: {
          messages: []
        }
      };
      this.saveData(initialData);
    }
  }

  // 保存数据到本地存储
  saveData(data) {
    try {
      const dataToSave = {
        ...data,
        lastUpdated: new Date().toISOString()
      };
      localStorage.setItem(this.storageKey, JSON.stringify(dataToSave));
      return true;
    } catch (error) {
      console.error('保存数据失败:', error);
      return false;
    }
  }

  // 从本地存储加载数据
  loadData() {
    try {
      const data = localStorage.getItem(this.storageKey);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('加载数据失败:', error);
      return null;
    }
  }

  // 获取特定类型的数据
  getData(type) {
    const data = this.loadData();
    return data ? data[type] : null;
  }

  // 保存特定类型的数据
  saveDataByType(type, data) {
    const allData = this.loadData() || {};
    allData[type] = data;
    return this.saveData(allData);
  }

  // 习惯相关方法
  saveHabits(habits) {
    return this.saveDataByType('habits', habits);
  }

  getHabits() {
    return this.getData('habits') || [];
  }

  // 目标相关方法
  saveGoals(goals) {
    return this.saveDataByType('goals', goals);
  }

  getGoals() {
    return this.getData('goals') || [];
  }

  // 事件相关方法
  saveEvents(events) {
    return this.saveDataByType('events', events);
  }

  getEvents() {
    return this.getData('events') || [];
  }

  // 待办事项相关方法
  saveTodos(todos) {
    return this.saveDataByType('todos', todos);
  }

  getTodos() {
    return this.getData('todos') || [];
  }

  // 网络相关方法
  saveNetwork(network) {
    return this.saveDataByType('network', network);
  }

  getNetwork() {
    return this.getData('network') || { nodes: [], edges: [] };
  }

  // 聊天相关方法
  saveChat(chat) {
    return this.saveDataByType('chat', chat);
  }

  getChat() {
    return this.getData('chat') || { messages: [] };
  }

  // 用户设置相关方法
  saveUserSettings(settings) {
    const allData = this.loadData() || {};
    allData.user = { ...allData.user, ...settings };
    return this.saveData(allData);
  }

  getUserSettings() {
    const data = this.loadData();
    return data ? data.user : null;
  }

  // 备份数据
  exportData() {
    const data = this.loadData();
    if (!data) return null;

    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json'
    });
    
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `personal-assistant-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  // 导入数据
  importData(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target.result);
          if (this.validateData(data)) {
            this.saveData(data);
            resolve(true);
          } else {
            reject(new Error('数据格式无效'));
          }
        } catch (error) {
          reject(new Error('文件解析失败'));
        }
      };
      reader.onerror = () => reject(new Error('文件读取失败'));
      reader.readAsText(file);
    });
  }

  // 验证数据格式
  validateData(data) {
    const requiredFields = ['version', 'user', 'habits', 'goals', 'events', 'todos', 'network', 'chat'];
    return requiredFields.every(field => data.hasOwnProperty(field));
  }

  // 清除所有数据
  clearAllData() {
    try {
      localStorage.removeItem(this.storageKey);
      this.initializeStorage();
      return true;
    } catch (error) {
      console.error('清除数据失败:', error);
      return false;
    }
  }

  // 获取存储统计信息
  getStorageStats() {
    try {
      const data = this.loadData();
      if (!data) return null;

      const stats = {
        totalSize: JSON.stringify(data).length,
        lastUpdated: data.lastUpdated,
        habitsCount: data.habits?.length || 0,
        goalsCount: data.goals?.length || 0,
        eventsCount: data.events?.length || 0,
        todosCount: data.todos?.length || 0,
        networkNodesCount: data.network?.nodes?.length || 0,
        chatMessagesCount: data.chat?.messages?.length || 0
      };

      return stats;
    } catch (error) {
      console.error('获取存储统计失败:', error);
      return null;
    }
  }

  // 数据同步（模拟）
  async syncData() {
    try {
      // 模拟网络延迟
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const data = this.loadData();
      if (!data) throw new Error('没有数据可同步');

      // 模拟同步成功
      console.log('数据同步成功');
      return true;
    } catch (error) {
      console.error('数据同步失败:', error);
      throw error;
    }
  }

  // 自动备份
  autoBackup() {
    const data = this.loadData();
    if (!data) return false;

    const backupKey = `${this.storageKey}-backup-${new Date().toISOString().split('T')[0]}`;
    try {
      localStorage.setItem(backupKey, JSON.stringify(data));
      
      // 清理旧备份（保留最近7天）
      this.cleanOldBackups();
      
      return true;
    } catch (error) {
      console.error('自动备份失败:', error);
      return false;
    }
  }

  // 清理旧备份
  cleanOldBackups() {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    Object.keys(localStorage).forEach(key => {
      if (key.startsWith(`${this.storageKey}-backup-`)) {
        try {
          const backupData = JSON.parse(localStorage.getItem(key));
          const backupDate = new Date(backupData.lastUpdated);
          
          if (backupDate < sevenDaysAgo) {
            localStorage.removeItem(key);
          }
        } catch (error) {
          // 如果备份数据损坏，直接删除
          localStorage.removeItem(key);
        }
      }
    });
  }
}

export default new DataService();
