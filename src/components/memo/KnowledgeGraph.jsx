import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Maximize2, RefreshCw, ZoomIn, ZoomOut } from 'lucide-react';

const KnowledgeGraph = ({ notes, onSelectNote }) => {
  const canvasRef = useRef(null);
  const [nodes, setNodes] = useState([]);
  const [links, setLinks] = useState([]);
  const [selectedNode, setSelectedNode] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterTag, setFilterTag] = useState('');
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  // Extract unique tags from all notes
  const allTags = [...new Set(notes.flatMap(note => note.tags))];

  // Build knowledge graph data
  useEffect(() => {
    buildKnowledgeGraph();
  }, [notes, searchTerm, filterTag]);

  const buildKnowledgeGraph = () => {
    let filteredNotes = notes;

    // Apply filters
    if (searchTerm) {
      filteredNotes = notes.filter(note =>
        note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        note.content.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filterTag) {
      filteredNotes = filteredNotes.filter(note => note.tags.includes(filterTag));
    }

    // Create nodes
    const nodeMap = new Map();
    const newNodes = [];
    const newLinks = [];

    // Add note nodes
    filteredNotes.forEach((note, index) => {
      const node = {
        id: note.id,
        type: 'note',
        title: note.title,
        content: note.content,
        tags: note.tags,
        x: Math.cos(index * 2 * Math.PI / filteredNotes.length) * 200 + 400,
        y: Math.sin(index * 2 * Math.PI / filteredNotes.length) * 200 + 300,
        size: Math.min(Math.max(note.content.length / 100, 8), 25),
        color: getNodeColor(note.tags[0] || 'default')
      };
      newNodes.push(node);
      nodeMap.set(note.id, node);
    });

    // Add tag nodes
    const tagCounts = {};
    filteredNotes.forEach(note => {
      note.tags.forEach(tag => {
        tagCounts[tag] = (tagCounts[tag] || 0) + 1;
      });
    });

    Object.entries(tagCounts).forEach(([tag, count], index) => {
      if (count > 1) { // Only show tags that appear multiple times
        const tagNode = {
          id: `tag-${tag}`,
          type: 'tag',
          title: tag,
          x: Math.cos(index * 2 * Math.PI / Object.keys(tagCounts).length) * 100 + 400,
          y: Math.sin(index * 2 * Math.PI / Object.keys(tagCounts).length) * 100 + 300,
          size: Math.min(count * 5 + 10, 20),
          color: '#8B5CF6'
        };
        newNodes.push(tagNode);
        nodeMap.set(`tag-${tag}`, tagNode);
      }
    });

    // Create links based on shared tags and content similarity
    filteredNotes.forEach(note1 => {
      filteredNotes.forEach(note2 => {
        if (note1.id !== note2.id) {
          const sharedTags = note1.tags.filter(tag => note2.tags.includes(tag));
          const contentSimilarity = calculateContentSimilarity(note1.content, note2.content);
          
          if (sharedTags.length > 0 || contentSimilarity > 0.3) {
            const strength = sharedTags.length * 0.5 + contentSimilarity * 0.5;
            newLinks.push({
              source: note1.id,
              target: note2.id,
              strength: strength,
              type: 'note-note'
            });
          }
        }
      });

      // Link notes to their tags
      note1.tags.forEach(tag => {
        if (nodeMap.has(`tag-${tag}`)) {
          newLinks.push({
            source: note1.id,
            target: `tag-${tag}`,
            strength: 0.8,
            type: 'note-tag'
          });
        }
      });
    });

    setNodes(newNodes);
    setLinks(newLinks);
  };

  const calculateContentSimilarity = (content1, content2) => {
    const words1 = content1.toLowerCase().split(/\s+/).filter(word => word.length > 3);
    const words2 = content2.toLowerCase().split(/\s+/).filter(word => word.length > 3);
    const intersection = words1.filter(word => words2.includes(word));
    return intersection.length / Math.max(words1.length, words2.length, 1);
  };

  const getNodeColor = (tag) => {
    const colors = {
      '工作': '#3B82F6',
      '学习': '#10B981',
      '生活': '#F59E0B',
      '技术': '#8B5CF6',
      '心得': '#EF4444',
      '想法': '#EC4899',
      'default': '#6B7280'
    };
    return colors[tag] || colors.default;
  };

  // Canvas drawing
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    
    // Set canvas size
    canvas.width = rect.width * window.devicePixelRatio;
    canvas.height = rect.height * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Apply zoom and pan
    ctx.save();
    ctx.translate(pan.x, pan.y);
    ctx.scale(zoom, zoom);

    // Draw links
    links.forEach(link => {
      const sourceNode = nodes.find(n => n.id === link.source);
      const targetNode = nodes.find(n => n.id === link.target);
      
      if (sourceNode && targetNode) {
        ctx.beginPath();
        ctx.moveTo(sourceNode.x, sourceNode.y);
        ctx.lineTo(targetNode.x, targetNode.y);
        ctx.strokeStyle = link.type === 'note-tag' ? '#D1D5DB' : '#E5E7EB';
        ctx.lineWidth = link.strength * 2;
        ctx.globalAlpha = 0.6;
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
    });

    // Draw nodes
    nodes.forEach(node => {
      ctx.beginPath();
      ctx.arc(node.x, node.y, node.size, 0, 2 * Math.PI);
      
      if (selectedNode && selectedNode.id === node.id) {
        ctx.fillStyle = '#FEF3C7';
        ctx.fill();
        ctx.strokeStyle = '#F59E0B';
        ctx.lineWidth = 3;
        ctx.stroke();
      } else {
        ctx.fillStyle = node.color;
        ctx.fill();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      // Draw node label
      ctx.fillStyle = '#374151';
      ctx.font = `${Math.max(10, node.size / 2)}px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      
      const maxWidth = node.size * 3;
      const text = node.title.length > 12 ? node.title.slice(0, 12) + '...' : node.title;
      ctx.fillText(text, node.x, node.y + node.size + 15, maxWidth);
    });

    ctx.restore();
  }, [nodes, links, selectedNode, zoom, pan]);

  // Mouse events
  const handleMouseDown = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - pan.x) / zoom;
    const y = (e.clientY - rect.top - pan.y) / zoom;

    // Check if clicking on a node
    const clickedNode = nodes.find(node => {
      const distance = Math.sqrt((x - node.x) ** 2 + (y - node.y) ** 2);
      return distance <= node.size;
    });

    if (clickedNode) {
      setSelectedNode(clickedNode);
      if (clickedNode.type === 'note') {
        const note = notes.find(n => n.id === clickedNode.id);
        if (note) onSelectNote(note);
      }
    } else {
      setSelectedNode(null);
      setIsDragging(true);
      setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
    }
  };

  const handleMouseMove = (e) => {
    if (isDragging) {
      setPan({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleWheel = (e) => {
    e.preventDefault();
    const newZoom = Math.max(0.5, Math.min(3, zoom + (e.deltaY > 0 ? -0.1 : 0.1)));
    setZoom(newZoom);
  };

  const resetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setSelectedNode(null);
  };

  return (
    <div className="flex-1 flex flex-col">
      {/* Header */}
      <div className="p-8 border-b border-white/10 bg-gradient-to-r from-purple-500/10 to-blue-600/10">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
              <Search size={24} className="text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gradient">知识关系图</h2>
              <p className="text-white/60">探索知识之间的连接</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setZoom(zoom + 0.2)}
              className="p-3 text-white/70 hover:text-white hover:bg-white/10 rounded-xl border border-white/20 transition-all duration-200"
              title="放大"
            >
              <ZoomIn size={20} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setZoom(Math.max(0.5, zoom - 0.2))}
              className="p-3 text-white/70 hover:text-white hover:bg-white/10 rounded-xl border border-white/20 transition-all duration-200"
              title="缩小"
            >
              <ZoomOut size={20} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={resetView}
              className="p-3 bg-gradient-to-r from-purple-500 to-blue-600 text-white rounded-xl border border-white/20 hover:shadow-lg transition-all duration-200"
              title="重置视图"
            >
              <RefreshCw size={20} />
            </motion.button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center space-x-6">
          <div className="relative flex-1">
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10">
              <Search size={20} className="text-white/50" />
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="搜索笔记、标签或内容..."
              className="w-full pl-12 pr-6 py-4 glass-input border border-white/20 rounded-xl text-white placeholder-white/50 focus:border-white/40 focus:ring-2 focus:ring-white/20 transition-all duration-300"
            />
          </div>
          <select
            value={filterTag}
            onChange={(e) => setFilterTag(e.target.value)}
            className="px-6 py-4 glass-input border border-white/20 rounded-xl text-white focus:border-white/40 focus:ring-2 focus:ring-white/20 transition-all duration-300"
          >
            <option value="" className="bg-black/80 text-white">所有标签</option>
            {allTags.map(tag => (
              <option key={tag} value={tag} className="bg-black/80 text-white">{tag}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Graph Canvas */}
      <div className="flex-1 relative overflow-hidden">
        <canvas
          ref={canvasRef}
          className="w-full h-full cursor-move"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onWheel={handleWheel}
        />
        
        {/* Legend */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-6 right-6 glass-card border border-white/20 p-6 rounded-xl shadow-xl backdrop-blur-sm"
        >
          <h4 className="font-semibold text-white mb-4 flex items-center">
            <Filter size={16} className="mr-2 text-purple-400" />
            图例
          </h4>
          <div className="space-y-3 text-sm">
            <div className="flex items-center space-x-3">
              <div className="w-5 h-5 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full shadow-lg"></div>
              <span className="text-white/80">笔记节点</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-5 h-5 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full shadow-lg"></div>
              <span className="text-white/80">标签节点</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 rounded"></div>
              <span className="text-white/80">关联关系</span>
            </div>
          </div>
        </motion.div>

        {/* Node Info */}
        {selectedNode && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="absolute bottom-6 left-6 glass-card border border-white/20 p-6 rounded-xl shadow-xl max-w-sm backdrop-blur-sm"
          >
            <div className="flex items-center space-x-3 mb-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                selectedNode.type === 'note' 
                  ? 'bg-gradient-to-r from-blue-500 to-blue-600' 
                  : 'bg-gradient-to-r from-purple-500 to-purple-600'
              }`}>
                {selectedNode.type === 'note' ? (
                  <Edit size={16} className="text-white" />
                ) : (
                  <Tag size={16} className="text-white" />
                )}
              </div>
              <h4 className="font-bold text-gradient text-lg">{selectedNode.title}</h4>
            </div>
            {selectedNode.type === 'note' && (
              <>
                <p className="text-sm text-white/70 mb-4 line-clamp-3 leading-relaxed">
                  {selectedNode.content.replace(/<[^>]*>/g, '').slice(0, 150)}...
                </p>
                {selectedNode.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {selectedNode.tags.map(tag => (
                      <span key={tag} className="px-3 py-1.5 bg-gradient-to-r from-blue-500/20 to-purple-600/20 text-white/90 rounded-lg text-xs font-medium border border-white/20">
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </>
            )}
            {selectedNode.type === 'tag' && (
              <div className="bg-purple-500/20 border border-purple-500/30 rounded-lg p-4">
                <p className="text-sm text-white/80 flex items-center">
                  <Search size={14} className="mr-2 text-purple-400" />
                  标签节点 - 点击查看相关笔记
                </p>
              </div>
            )}
          </motion.div>
        )}

        {/* Instructions */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="absolute bottom-6 right-6 glass-card border border-white/20 p-4 rounded-xl backdrop-blur-sm"
        >
          <div className="space-y-2 text-xs text-white/70">
            <p className="flex items-center">
              <div className="w-2 h-2 bg-blue-400 rounded-full mr-2"></div>
              拖拽移动视图
            </p>
            <p className="flex items-center">
              <div className="w-2 h-2 bg-purple-400 rounded-full mr-2"></div>
              滚轮缩放
            </p>
            <p className="flex items-center">
              <div className="w-2 h-2 bg-emerald-400 rounded-full mr-2"></div>
              点击节点查看详情
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default KnowledgeGraph;