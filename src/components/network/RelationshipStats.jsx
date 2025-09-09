import React from 'react';
import { motion } from 'framer-motion';
import { Users, TrendingUp, Target, Award, PieChart, Activity, Heart, Briefcase, GraduationCap, Home, UserCheck } from 'lucide-react';

const RelationshipStats = ({ nodes, edges, selectedNode, currentView = 'sphere' }) => {
  // 计算统计数据
  const totalNodes = nodes.length;
  const totalEdges = edges.length;
  const avgConnections = totalNodes > 0 ? Math.round((totalEdges * 2) / totalNodes) : 0;
  const networkDensity = totalNodes > 1 ? Math.round((totalEdges / (totalNodes * (totalNodes - 1) / 2)) * 100) : 0;

  // 按分类统计
  const categoryStats = nodes.reduce((acc, node) => {
    acc[node.category] = (acc[node.category] || 0) + 1;
    return acc;
  }, {});

  // 按联系频率统计
  const frequencyStats = nodes.reduce((acc, node) => {
    const freq = node.frequency || 1;
    acc[freq] = (acc[freq] || 0) + 1;
    return acc;
  }, {});

  // 获取关系类型图标
  const getRelationshipIcon = (category) => {
    switch (category) {
      case '朋友': return <Users size={16} />;
      case '家人': return <Heart size={16} />;
      case '同事': return <Briefcase size={16} />;
      case '同学': return <GraduationCap size={16} />;
      case '邻居': return <Home size={16} />;
      case '合作伙伴': return <UserCheck size={16} />; // Changed from Handshake to UserCheck
      default: return <Users size={16} />;
    }
  };

  // 获取关系类型颜色
  const getRelationshipColor = (category) => {
    switch (category) {
      case '朋友': return '#667eea';
      case '家人': return '#f093fb';
      case '同事': return '#00d4aa';
      case '同学': return '#ffd89b';
      case '邻居': return '#764ba2';
      case '合作伙伴': return '#f5576c';
      default: return '#6b7280';
    }
  };

  return (
    <div className="glass-card rounded-2xl border border-white/20 p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/25">
          <PieChart className="text-white" size={20} />
        </div>
        <h3 className="text-xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
          {currentView === 'detail' ? '详细统计' : '关系统计'}
        </h3>
      </div>
      
      {/* 总体统计 */}
      <div className="space-y-4 mb-8">
        <motion.div 
          className="flex items-center justify-between p-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl"
          whileHover={{ y: -2 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Users className="text-white" size={16} />
            </div>
            <span className="text-sm text-white/80">总联系人</span>
          </div>
          <span className="text-xl font-bold text-white">{totalNodes}</span>
        </motion.div>
        
        <motion.div 
          className="flex items-center justify-between p-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl"
          whileHover={{ y: -2 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
              <TrendingUp className="text-white" size={16} />
            </div>
            <span className="text-sm text-white/80">关系连接</span>
          </div>
          <span className="text-xl font-bold text-white">{totalEdges}</span>
        </motion.div>
        
        <motion.div 
          className="flex items-center justify-between p-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl"
          whileHover={{ y: -2 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center">
              <Target className="text-white" size={16} />
            </div>
            <span className="text-sm text-white/80">密切关系</span>
          </div>
          <span className="text-xl font-bold text-white">
            {nodes.filter(n => (n.frequency || 1) >= 4).length}
          </span>
        </motion.div>
        
        <motion.div 
          className="flex items-center justify-between p-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl"
          whileHover={{ y: -2 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-lg flex items-center justify-center">
              <Award className="text-white" size={16} />
            </div>
            <span className="text-sm text-white/80">关系类型</span>
          </div>
          <span className="text-xl font-bold text-white">{Object.keys(categoryStats).length}</span>
        </motion.div>
      </div>

      {/* 分类统计 */}
      <div className="mb-8">
        <div className="flex items-center space-x-2 mb-4">
          <Activity className="text-white/60" size={18} />
          <h4 className="text-lg font-semibold text-white">关系类型分布</h4>
        </div>
        <div className="space-y-3">
          {Object.entries(categoryStats).map(([category, count], index) => (
            <motion.div 
              key={category} 
              className="flex items-center justify-between p-3 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -1 }}
            >
              <div className="flex items-center space-x-3">
                <div 
                  className="w-6 h-6 rounded-lg flex items-center justify-center text-white"
                  style={{ backgroundColor: getRelationshipColor(category) }}
                >
                  {getRelationshipIcon(category)}
                </div>
                <span className="text-sm text-white/80">{category}</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-20 bg-white/10 rounded-full h-2">
                  <motion.div 
                    className="h-2 rounded-full" 
                    style={{ backgroundColor: getRelationshipColor(category) }}
                    initial={{ width: 0 }}
                    animate={{ width: `${(count / totalNodes) * 100}%` }}
                    transition={{ delay: index * 0.1 + 0.5, duration: 0.8 }}
                  />
                </div>
                <span className="text-sm font-bold text-white min-w-[2rem] text-right">{count}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 联系频率统计 */}
      <div className="mb-8">
        <div className="flex items-center space-x-2 mb-4">
          <TrendingUp className="text-white/60" size={18} />
          <h4 className="text-lg font-semibold text-white">联系频率分布</h4>
        </div>
        <div className="space-y-3">
          {[5, 4, 3, 2, 1].map((freq) => {
            const count = frequencyStats[freq] || 0;
            const percentage = totalNodes > 0 ? (count / totalNodes) * 100 : 0;
            const labels = {
              5: '每天联系',
              4: '每周联系', 
              3: '每月联系',
              2: '偶尔联系',
              1: '很少联系'
            };
            
            return (
              <motion.div 
                key={freq}
                className="flex items-center justify-between p-3 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: freq * 0.1 }}
                whileHover={{ y: -1 }}
              >
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <span className="text-xs text-white font-bold">{freq}</span>
                  </div>
                  <span className="text-sm text-white/80">{labels[freq]}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-20 bg-white/10 rounded-full h-2">
                    <motion.div 
                      className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${percentage}%` }}
                      transition={{ delay: freq * 0.1 + 0.5, duration: 0.8 }}
                    />
                  </div>
                  <span className="text-sm font-bold text-white min-w-[2rem] text-right">{count}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* 选中节点详情 */}
      {selectedNode && (
        <motion.div 
          className="border-t border-white/20 pt-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center space-x-2 mb-4">
            <div className="w-2 h-2 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full"></div>
            <h4 className="text-lg font-semibold text-white">
              {currentView === 'detail' ? '当前查看' : '选中联系人'}
            </h4>
          </div>
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4">
            <div className="flex items-center space-x-3 mb-3">
              <div 
                className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shadow-lg"
                style={{ 
                  backgroundColor: getRelationshipColor(selectedNode.category),
                  boxShadow: `0 8px 25px ${getRelationshipColor(selectedNode.category)}40`
                }}
              >
                {selectedNode.avatar || '👤'}
              </div>
              <div>
                <h5 className="font-bold text-xl bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                  {selectedNode.name}
                </h5>
                <div className="flex items-center space-x-2 text-sm text-white/60">
                  {getRelationshipIcon(selectedNode.category)}
                  <span>{selectedNode.category}</span>
                </div>
              </div>
            </div>
            <div className="space-y-2 text-sm text-white/80">
              <div className="flex items-center justify-between">
                <span className="text-white/60">联系频率:</span>
                <span className="font-medium text-white">
                  {selectedNode.frequency || 1} 级
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white/60">关系连接:</span>
                <span className="font-medium text-white">
                  {edges.filter(e => 
                    e.source === selectedNode.id || e.target === selectedNode.id
                  ).length} 个
                </span>
              </div>
              {selectedNode.email && (
                <div className="flex items-center justify-between">
                  <span className="text-white/60">邮箱:</span>
                  <span className="font-medium text-white">{selectedNode.email}</span>
                </div>
              )}
              {selectedNode.phone && (
                <div className="flex items-center justify-between">
                  <span className="text-white/60">电话:</span>
                  <span className="font-medium text-white">{selectedNode.phone}</span>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default RelationshipStats;