import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Plus, Filter, Search, Network, Zap, TrendingUp, ChevronRight, Home, Globe, User, Settings } from 'lucide-react';
import SphereNetworkView from './SphereNetworkView';
import RelationshipStats from './RelationshipStats';
import { useNetwork } from '../../hooks/useNetwork';

const NetworkVisualization = () => {
  const { nodes, edges, addNode, addEdge, selectedNode } = useNetwork();
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [currentView, setCurrentView] = useState('sphere'); // sphere, detail
  const [selectedPerson, setSelectedPerson] = useState(null);
  const [breadcrumb, setBreadcrumb] = useState(['我的关系网络']);

  const filteredNodes = nodes.filter(node => {
    const matchesFilter = filter === 'all' || node.category === filter;
    const matchesSearch = node.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const categories = ['all', ...new Set(nodes.map(node => node.category))];

  const handlePersonClick = (person) => {
    setSelectedPerson(person);
    setCurrentView('detail');
    setBreadcrumb([...breadcrumb, person.name]);
  };

  const handleBreadcrumbClick = (index) => {
    if (index === 0) {
      setCurrentView('sphere');
      setSelectedPerson(null);
      setBreadcrumb(['我的关系网络']);
    } else {
      setBreadcrumb(breadcrumb.slice(0, index + 1));
      if (index === breadcrumb.length - 2) {
        setCurrentView('sphere');
        setSelectedPerson(null);
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* 头部 */}
      <div className="glass-card rounded-2xl border border-white/20 p-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <div className="w-14 h-14 bg-gradient-primary rounded-2xl flex items-center justify-center shadow-glow">
                <Globe className="text-white" size={28} />
              </div>
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-success rounded-full flex items-center justify-center">
                <TrendingUp className="text-white" size={12} />
              </div>
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gradient">3D 关系网络</h1>
              <p className="text-white/60 text-lg">球面布局可视化，探索您的人际关系网络</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <motion.button
              onClick={() => setShowAddForm(true)}
              className="btn-modern flex items-center space-x-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Plus size={18} />
              <span>添加联系人</span>
            </motion.button>
            <motion.button
              className="p-3 bg-white/10 rounded-xl text-white/80 hover:text-white hover:bg-white/20 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Settings size={20} />
            </motion.button>
          </div>
        </div>

        {/* 面包屑导航 */}
        <div className="flex items-center space-x-2 mb-6">
          {breadcrumb.map((item, index) => (
            <React.Fragment key={index}>
              {index > 0 && <ChevronRight className="text-white/40" size={16} />}
              <motion.button
                onClick={() => handleBreadcrumbClick(index)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300 ${
                  index === breadcrumb.length - 1
                    ? 'bg-gradient-primary text-white shadow-glow'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {index === 0 ? <Home size={16} /> : <User size={16} />}
                <span className="text-sm font-medium">{item}</span>
              </motion.button>
            </React.Fragment>
          ))}
        </div>

        {/* 控制面板 */}
        <div className="flex flex-col sm:flex-row gap-4">
          {/* 搜索 */}
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/40" size={20} />
            <input
              type="text"
              placeholder="搜索联系人..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 input-modern rounded-xl"
            />
          </div>

          {/* 筛选 */}
          <div className="flex items-center space-x-3">
            <Filter size={20} className="text-white/40" />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="input-modern px-4 py-3 rounded-xl"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? '全部分类' : category}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* 统计信息 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <motion.div 
          className="data-card"
          whileHover={{ y: -5 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/60 text-sm">总联系人</p>
              <p className="text-3xl font-bold text-white">{nodes.length}</p>
            </div>
            <div className="w-14 h-14 bg-gradient-primary rounded-2xl flex items-center justify-center shadow-glow">
              <Users className="text-white" size={28} />
            </div>
          </div>
        </motion.div>
        
        <motion.div 
          className="data-card"
          whileHover={{ y: -5 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/60 text-sm">关系连接</p>
              <p className="text-3xl font-bold text-white">{edges.length}</p>
            </div>
            <div className="w-14 h-14 bg-gradient-secondary rounded-2xl flex items-center justify-center shadow-glow">
              <Network className="text-white" size={28} />
            </div>
          </div>
        </motion.div>
        
        <motion.div 
          className="data-card"
          whileHover={{ y: -5 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/60 text-sm">密切联系人</p>
              <p className="text-3xl font-bold text-white">
                {nodes.filter(n => n.frequency >= 4).length}
              </p>
            </div>
            <div className="w-14 h-14 bg-gradient-success rounded-2xl flex items-center justify-center shadow-glow">
              <TrendingUp className="text-white" size={28} />
            </div>
          </div>
        </motion.div>
        
        <motion.div 
          className="data-card"
          whileHover={{ y: -5 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/60 text-sm">关系类型</p>
              <p className="text-3xl font-bold text-white">
                {categories.length - 1}
              </p>
            </div>
            <div className="w-14 h-14 bg-gradient-warning rounded-2xl flex items-center justify-center shadow-glow">
              <Zap className="text-white" size={28} />
            </div>
          </div>
        </motion.div>
      </div>

      {/* 网络可视化 */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* 3D 球面网络 */}
        <div className="lg:col-span-3">
          <AnimatePresence mode="wait">
            {currentView === 'sphere' ? (
              <motion.div
                key="sphere"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
              >
                <SphereNetworkView 
                  nodes={filteredNodes} 
                  edges={edges} 
                  onPersonClick={handlePersonClick}
                  selectedPerson={selectedPerson}
                />
              </motion.div>
            ) : (
              <motion.div
                key="detail"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
              >
                <SphereNetworkView 
                  nodes={filteredNodes.filter(n => 
                    edges.some(e => 
                      (e.source === selectedPerson?.id && e.target === n.id) ||
                      (e.target === selectedPerson?.id && e.source === n.id)
                    )
                  )} 
                  edges={edges.filter(e => 
                    e.source === selectedPerson?.id || e.target === selectedPerson?.id
                  )}
                  onPersonClick={handlePersonClick}
                  selectedPerson={selectedPerson}
                  isDetailView={true}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* 关系统计 */}
        <div className="lg:col-span-1">
          <RelationshipStats 
            nodes={nodes} 
            edges={edges} 
            selectedNode={selectedPerson || selectedNode}
            currentView={currentView}
          />
        </div>
      </div>

      {/* 频率说明 */}
      <div className="glass-card rounded-2xl border border-white/20 p-6">
        <h3 className="text-lg font-semibold text-white mb-4">联系频率说明</h3>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {[
            { level: 5, label: '每天联系', color: '#667eea', distance: '120px' },
            { level: 4, label: '每周联系', color: '#764ba2', distance: '140px' },
            { level: 3, label: '每月联系', color: '#f093fb', distance: '160px' },
            { level: 2, label: '偶尔联系', color: '#00d4aa', distance: '180px' },
            { level: 1, label: '很少联系', color: '#ffd89b', distance: '200px' }
          ].map((item) => (
            <div key={item.level} className="flex items-center space-x-3 p-3 glass-card rounded-xl">
              <div 
                className="w-4 h-4 rounded-full shadow-glow"
                style={{ backgroundColor: item.color }}
              />
              <div>
                <div className="text-sm font-medium text-white">{item.label}</div>
                <div className="text-xs text-white/60">距离: {item.distance}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 添加联系人模态框 */}
      {showAddForm && (
        <motion.div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div 
            className="glass-card rounded-2xl p-8 w-full max-w-md"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
          >
            <h3 className="text-2xl font-bold text-gradient mb-6">添加新联系人</h3>
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">姓名</label>
                <input
                  type="text"
                  className="w-full input-modern"
                  placeholder="输入姓名..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">关系类型</label>
                <select className="w-full input-modern">
                  <option>朋友</option>
                  <option>家人</option>
                  <option>同事</option>
                  <option>同学</option>
                  <option>邻居</option>
                  <option>合作伙伴</option>
                  <option>其他</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">联系频率</label>
                <select className="w-full input-modern">
                  <option value="5">每天联系</option>
                  <option value="4">每周联系</option>
                  <option value="3">每月联系</option>
                  <option value="2">偶尔联系</option>
                  <option value="1">很少联系</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">头像 Emoji</label>
                <input
                  type="text"
                  className="w-full input-modern"
                  placeholder="选择 emoji 作为头像..."
                />
              </div>
              <div className="flex justify-end space-x-4 pt-4">
                <motion.button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-6 py-3 text-white/80 hover:text-white hover:bg-white/10 rounded-xl transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  取消
                </motion.button>
                <motion.button
                  type="submit"
                  className="btn-modern"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  添加
                </motion.button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default NetworkVisualization;
