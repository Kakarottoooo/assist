import { useState, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';

export const useNetwork = () => {
  const [nodes, setNodes] = useState([
    {
      id: '1',
      name: '张三',
      category: '朋友',
      connections: 3,
      position: [0, 0, 0]
    },
    {
      id: '2',
      name: '李四',
      category: '同事',
      connections: 2,
      position: [2, 1, 0]
    },
    {
      id: '3',
      name: '王五',
      category: '家人',
      connections: 4,
      position: [-1, 2, 0]
    },
    {
      id: '4',
      name: '赵六',
      category: '同学',
      connections: 1,
      position: [1, -1, 0]
    },
    {
      id: '5',
      name: '钱七',
      category: '朋友',
      connections: 2,
      position: [-2, -1, 0]
    }
  ]);

  const [edges, setEdges] = useState([
    { source: '1', target: '2', strength: 1 },
    { source: '1', target: '3', strength: 2 },
    { source: '1', target: '4', strength: 1 },
    { source: '2', target: '3', strength: 1 },
    { source: '3', target: '5', strength: 1 },
    { source: '4', target: '5', strength: 1 }
  ]);

  const [selectedNode, setSelectedNode] = useState(null);

  const addNode = useCallback((nodeData) => {
    const newNode = {
      id: uuidv4(),
      name: nodeData.name,
      category: nodeData.category,
      connections: 0,
      position: [
        (Math.random() - 0.5) * 4,
        (Math.random() - 0.5) * 4,
        (Math.random() - 0.5) * 2
      ],
      ...nodeData
    };

    setNodes(prev => [...prev, newNode]);
    return newNode;
  }, []);

  const addEdge = useCallback((sourceId, targetId, strength = 1) => {
    const newEdge = {
      source: sourceId,
      target: targetId,
      strength
    };

    setEdges(prev => [...prev, newEdge]);

    // 更新节点的连接数
    setNodes(prev => prev.map(node => {
      if (node.id === sourceId || node.id === targetId) {
        return {
          ...node,
          connections: node.connections + 1
        };
      }
      return node;
    }));
  }, []);

  const removeNode = useCallback((nodeId) => {
    setNodes(prev => prev.filter(node => node.id !== nodeId));
    setEdges(prev => prev.filter(edge => edge.source !== nodeId && edge.target !== nodeId));
  }, []);

  const removeEdge = useCallback((sourceId, targetId) => {
    setEdges(prev => prev.filter(edge => 
      !(edge.source === sourceId && edge.target === targetId) &&
      !(edge.source === targetId && edge.target === sourceId)
    ));
  }, []);

  const updateNode = useCallback((nodeId, updates) => {
    setNodes(prev => prev.map(node => 
      node.id === nodeId ? { ...node, ...updates } : node
    ));
  }, []);

  const selectNode = useCallback((node) => {
    setSelectedNode(node);
  }, []);

  const clearSelection = useCallback(() => {
    setSelectedNode(null);
  }, []);

  const getNodeConnections = useCallback((nodeId) => {
    return edges.filter(edge => 
      edge.source === nodeId || edge.target === nodeId
    );
  }, [edges]);

  const getConnectedNodes = useCallback((nodeId) => {
    const connections = getNodeConnections(nodeId);
    const connectedIds = connections.map(edge => 
      edge.source === nodeId ? edge.target : edge.source
    );
    return nodes.filter(node => connectedIds.includes(node.id));
  }, [nodes, getNodeConnections]);

  const calculateNetworkMetrics = useCallback(() => {
    const totalNodes = nodes.length;
    const totalEdges = edges.length;
    const averageDegree = totalNodes > 0 ? (totalEdges * 2) / totalNodes : 0;
    const density = totalNodes > 1 ? totalEdges / (totalNodes * (totalNodes - 1) / 2) : 0;

    return {
      totalNodes,
      totalEdges,
      averageDegree: Math.round(averageDegree * 100) / 100,
      density: Math.round(density * 100) / 100
    };
  }, [nodes, edges]);

  return {
    nodes,
    edges,
    selectedNode,
    addNode,
    addEdge,
    removeNode,
    removeEdge,
    updateNode,
    selectNode,
    clearSelection,
    getNodeConnections,
    getConnectedNodes,
    calculateNetworkMetrics
  };
};
