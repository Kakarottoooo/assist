import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Plus, Filter, Search } from 'lucide-react';

const SimpleNetworkView = ({ nodes, edges, onNodeClick }) => {
  const [selectedNode, setSelectedNode] = useState(null);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // 过滤节点
  const filteredNodes = nodes.filter(node => {
    const matchesCategory = filter === 'all' || node.category === filter;
    const matchesSearch = node.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // 计算节点位置（简单的圆形布局）
  const getNodePosition = (index, total) => {
    const radius = 150;
    const angle = (index / total) * 2 * Math.PI;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    return { x, y };
  };

  // 获取节点颜色
  const getNodeColor = (category) => {
    switch (category) {
      case '朋友': return '#667eea';
      case '家人': return '#f093fb';
      case '同事': return '#00d4aa';
      case '同学': return '#ffd89b';
      default: return '#6b7280';
    }
  };

  // 获取连接线
  const getConnectionLines = () => {
    return edges.map(edge => {
      const sourceNode = nodes.find(n => n.id === edge.source);
      const targetNode = nodes.find(n => n.id === edge.target);
      if (!sourceNode || !targetNode) return null;

      const sourceIndex = filteredNodes.findIndex(n => n.id === edge.source);
      const targetIndex = filteredNodes.findIndex(n => n.id === edge.target);
      
      if (sourceIndex === -1 || targetIndex === -1) return null;

      const sourcePos = getNodePosition(sourceIndex, filteredNodes.length);
      const targetPos = getNodePosition(targetIndex, filteredNodes.length);

      return {
        id: `${edge.source}-${edge.target}`,
        source: sourcePos,
        target: targetPos,
        strength: edge.strength || 1
      };
    }).filter(Boolean);
  };

  const connectionLines = getConnectionLines();
  const categories = ['all', ...new Set(nodes.map(node => node.category))];

  return (
    <div className="glass-card rounded-2xl border border-white/20 p-6">
      {/* 网络可视化 */}
      <div className="relative h-96 bg-gradient-to-br from-white/5 to-white/10 rounded-2xl overflow-hidden border border-white/20">
        {/* 连接线 */}
        <svg className="absolute inset-0 w-full h-full">
          {connectionLines.map((line) => (
            <line
              key={line.id}
              x1={line.source.x + 200}
              y1={line.source.y + 200}
              x2={line.target.x + 200}
              y2={line.target.y + 200}
              stroke="url(#gradient)"
              strokeWidth={line.strength * 2}
              opacity={0.8}
            />
          ))}
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#667eea" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#764ba2" stopOpacity="0.8" />
            </linearGradient>
          </defs>
        </svg>

        {/* 节点 */}
        <div className="absolute inset-0">
          {filteredNodes.map((node, index) => {
            const position = getNodePosition(index, filteredNodes.length);
            const isSelected = selectedNode?.id === node.id;
            
            return (
              <motion.div
                key={node.id}
                className="absolute cursor-pointer"
                style={{
                  left: position.x + 200 - 25,
                  top: position.y + 200 - 25,
                }}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => {
                  setSelectedNode(node);
                  onNodeClick?.(node);
                }}
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center text-white font-bold text-lg relative shadow-glow"
                  style={{ 
                    background: `linear-gradient(135deg, ${getNodeColor(node.category)}, ${getNodeColor(node.category)}dd)`,
                    border: isSelected ? '2px solid #667eea' : 'none'
                  }}
                >
                  {node.name.charAt(0)}
                  {isSelected && (
                    <motion.div 
                      className="absolute inset-0 rounded-2xl border-2 border-blue-400"
                      animate={{ 
                        boxShadow: [
                          '0 0 0 0 rgba(102, 126, 234, 0.4)',
                          '0 0 0 10px rgba(102, 126, 234, 0)',
                          '0 0 0 0 rgba(102, 126, 234, 0)'
                        ]
                      }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    />
                  )}
                </div>
                
                {/* 节点标签 */}
                <motion.div 
                  className="absolute top-14 left-1/2 transform -translate-x-1/2 glass-card px-3 py-1 rounded-xl text-xs shadow-glow whitespace-nowrap"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  {node.name}
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* 中心点 */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <motion.div 
            className="w-6 h-6 bg-gradient-primary rounded-full shadow-glow"
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.8, 1, 0.8]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </div>

      {/* 统计信息 */}
      <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
        <motion.div 
          className="text-center p-4 glass-card rounded-xl"
          whileHover={{ y: -2 }}
          transition={{ duration: 0.3 }}
        >
          <div className="text-2xl font-bold text-gradient">{filteredNodes.length}</div>
          <div className="text-sm text-white/60">总联系人</div>
        </motion.div>
        <motion.div 
          className="text-center p-4 glass-card rounded-xl"
          whileHover={{ y: -2 }}
          transition={{ duration: 0.3 }}
        >
          <div className="text-2xl font-bold text-gradient">{connectionLines.length}</div>
          <div className="text-sm text-white/60">总连接</div>
        </motion.div>
        <motion.div 
          className="text-center p-4 glass-card rounded-xl"
          whileHover={{ y: -2 }}
          transition={{ duration: 0.3 }}
        >
          <div className="text-2xl font-bold text-gradient">
            {filteredNodes.length > 0 ? Math.round(connectionLines.length / filteredNodes.length * 100) / 100 : 0}
          </div>
          <div className="text-sm text-white/60">平均连接</div>
        </motion.div>
        <motion.div 
          className="text-center p-4 glass-card rounded-xl"
          whileHover={{ y: -2 }}
          transition={{ duration: 0.3 }}
        >
          <div className="text-2xl font-bold text-gradient">
            {categories.length - 1}
          </div>
          <div className="text-sm text-white/60">分类数量</div>
        </motion.div>
      </div>

      {/* 选中节点详情 */}
      {selectedNode && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 p-6 glass-card rounded-2xl border border-white/20"
        >
          <h3 className="font-bold text-xl text-gradient mb-4">{selectedNode.name}</h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex items-center space-x-2">
              <span className="text-white/60">分类:</span>
              <span className="font-medium text-white">{selectedNode.category}</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-white/60">连接数:</span>
              <span className="font-medium text-white">{selectedNode.connections}</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-white/60">邮箱:</span>
              <span className="font-medium text-white">{selectedNode.email}</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-white/60">电话:</span>
              <span className="font-medium text-white">{selectedNode.phone}</span>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default SimpleNetworkView;
