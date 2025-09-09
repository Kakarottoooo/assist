// 网络工具函数 - 处理关系网络相关的计算和操作

// 计算节点之间的距离
export const calculateDistance = (node1, node2) => {
  const dx = node1.x - node2.x;
  const dy = node1.y - node2.y;
  const dz = node1.z - node2.z;
  return Math.sqrt(dx * dx + dy * dy + dz * dz);
};

// 计算节点度（连接数）
export const calculateNodeDegree = (nodeId, edges) => {
  return edges.filter(edge => 
    edge.source === nodeId || edge.target === nodeId
  ).length;
};

// 获取节点的邻居
export const getNodeNeighbors = (nodeId, edges) => {
  const neighbors = [];
  edges.forEach(edge => {
    if (edge.source === nodeId) {
      neighbors.push(edge.target);
    } else if (edge.target === nodeId) {
      neighbors.push(edge.source);
    }
  });
  return neighbors;
};

// 计算网络密度
export const calculateNetworkDensity = (nodes, edges) => {
  const maxEdges = nodes.length * (nodes.length - 1) / 2;
  return maxEdges > 0 ? edges.length / maxEdges : 0;
};

// 计算平均度
export const calculateAverageDegree = (nodes, edges) => {
  if (nodes.length === 0) return 0;
  return (edges.length * 2) / nodes.length;
};

// 查找孤立节点
export const findIsolatedNodes = (nodes, edges) => {
  return nodes.filter(node => calculateNodeDegree(node.id, edges) === 0);
};

// 查找叶子节点（度为1的节点）
export const findLeafNodes = (nodes, edges) => {
  return nodes.filter(node => calculateNodeDegree(node.id, edges) === 1);
};

// 查找枢纽节点（高度数的节点）
export const findHubNodes = (nodes, edges, threshold = 3) => {
  return nodes.filter(node => calculateNodeDegree(node.id, edges) >= threshold);
};

// 计算最短路径（使用BFS）
export const calculateShortestPath = (sourceId, targetId, edges) => {
  const queue = [[sourceId]];
  const visited = new Set();

  while (queue.length > 0) {
    const path = queue.shift();
    const current = path[path.length - 1];

    if (current === targetId) {
      return path;
    }

    if (visited.has(current)) continue;
    visited.add(current);

    const neighbors = getNodeNeighbors(current, edges);
    neighbors.forEach(neighbor => {
      if (!visited.has(neighbor)) {
        queue.push([...path, neighbor]);
      }
    });
  }

  return null; // 没有找到路径
};

// 计算所有节点对之间的最短路径
export const calculateAllShortestPaths = (nodes, edges) => {
  const paths = {};
  
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const sourceId = nodes[i].id;
      const targetId = nodes[j].id;
      const path = calculateShortestPath(sourceId, targetId, edges);
      
      if (path) {
        const key = `${sourceId}-${targetId}`;
        paths[key] = path;
      }
    }
  }
  
  return paths;
};

// 计算平均路径长度
export const calculateAveragePathLength = (nodes, edges) => {
  const paths = calculateAllShortestPaths(nodes, edges);
  const pathLengths = Object.values(paths).map(path => path.length - 1);
  
  if (pathLengths.length === 0) return 0;
  return pathLengths.reduce((sum, length) => sum + length, 0) / pathLengths.length;
};

// 检测连通分量
export const detectConnectedComponents = (nodes, edges) => {
  const components = [];
  const visited = new Set();

  const dfs = (nodeId, component) => {
    visited.add(nodeId);
    component.push(nodeId);
    
    const neighbors = getNodeNeighbors(nodeId, edges);
    neighbors.forEach(neighborId => {
      if (!visited.has(neighborId)) {
        dfs(neighborId, component);
      }
    });
  };

  nodes.forEach(node => {
    if (!visited.has(node.id)) {
      const component = [];
      dfs(node.id, component);
      components.push(component);
    }
  });

  return components;
};

// 计算聚类系数
export const calculateClusteringCoefficient = (nodeId, edges) => {
  const neighbors = getNodeNeighbors(nodeId, edges);
  
  if (neighbors.length < 2) return 0;

  let neighborConnections = 0;
  for (let i = 0; i < neighbors.length; i++) {
    for (let j = i + 1; j < neighbors.length; j++) {
      if (areNodesConnected(neighbors[i], neighbors[j], edges)) {
        neighborConnections++;
      }
    }
  }

  const maxPossibleConnections = neighbors.length * (neighbors.length - 1) / 2;
  return maxPossibleConnections > 0 ? neighborConnections / maxPossibleConnections : 0;
};

// 检查两个节点是否直接连接
export const areNodesConnected = (nodeId1, nodeId2, edges) => {
  return edges.some(edge => 
    (edge.source === nodeId1 && edge.target === nodeId2) ||
    (edge.source === nodeId2 && edge.target === nodeId1)
  );
};

// 计算全局聚类系数
export const calculateGlobalClusteringCoefficient = (nodes, edges) => {
  const coefficients = nodes.map(node => 
    calculateClusteringCoefficient(node.id, edges)
  );
  
  return coefficients.reduce((sum, coeff) => sum + coeff, 0) / nodes.length;
};

// 计算度中心性
export const calculateDegreeCentrality = (nodes, edges) => {
  const centrality = {};
  const maxDegree = nodes.length - 1;
  
  nodes.forEach(node => {
    const degree = calculateNodeDegree(node.id, edges);
    centrality[node.id] = maxDegree > 0 ? degree / maxDegree : 0;
  });
  
  return centrality;
};

// 计算接近中心性
export const calculateClosenessCentrality = (nodes, edges) => {
  const centrality = {};
  
  nodes.forEach(node => {
    let totalDistance = 0;
    let reachableNodes = 0;
    
    nodes.forEach(otherNode => {
      if (node.id !== otherNode.id) {
        const path = calculateShortestPath(node.id, otherNode.id, edges);
        if (path) {
          totalDistance += path.length - 1;
          reachableNodes++;
        }
      }
    });
    
    centrality[node.id] = reachableNodes > 0 ? reachableNodes / totalDistance : 0;
  });
  
  return centrality;
};

// 计算介数中心性
export const calculateBetweennessCentrality = (nodes, edges) => {
  const centrality = {};
  nodes.forEach(node => centrality[node.id] = 0);
  
  const paths = calculateAllShortestPaths(nodes, edges);
  
  Object.values(paths).forEach(path => {
    path.slice(1, -1).forEach(nodeId => {
      centrality[nodeId]++;
    });
  });
  
  // 标准化
  const maxPossible = (nodes.length - 1) * (nodes.length - 2) / 2;
  Object.keys(centrality).forEach(nodeId => {
    centrality[nodeId] /= maxPossible;
  });
  
  return centrality;
};

// 生成随机网络
export const generateRandomNetwork = (nodeCount, edgeProbability) => {
  const nodes = [];
  const edges = [];
  
  // 生成节点
  for (let i = 0; i < nodeCount; i++) {
    nodes.push({
      id: `node-${i}`,
      x: Math.random() * 100,
      y: Math.random() * 100,
      z: Math.random() * 100
    });
  }
  
  // 生成边
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      if (Math.random() < edgeProbability) {
        edges.push({
          source: nodes[i].id,
          target: nodes[j].id,
          strength: Math.random()
        });
      }
    }
  }
  
  return { nodes, edges };
};

// 生成小世界网络
export const generateSmallWorldNetwork = (nodeCount, k, p) => {
  const nodes = [];
  const edges = [];
  
  // 生成节点
  for (let i = 0; i < nodeCount; i++) {
    nodes.push({
      id: `node-${i}`,
      x: Math.random() * 100,
      y: Math.random() * 100,
      z: Math.random() * 100
    });
  }
  
  // 生成规则网络（每个节点连接k个邻居）
  for (let i = 0; i < nodeCount; i++) {
    for (let j = 1; j <= k / 2; j++) {
      const neighbor = (i + j) % nodeCount;
      edges.push({
        source: nodes[i].id,
        target: nodes[neighbor].id,
        strength: 1
      });
    }
  }
  
  // 随机重连
  edges.forEach(edge => {
    if (Math.random() < p) {
      const randomNode = nodes[Math.floor(Math.random() * nodeCount)];
      edge.target = randomNode.id;
    }
  });
  
  return { nodes, edges };
};

// 网络分析统计
export const analyzeNetwork = (nodes, edges) => {
  const stats = {
    totalNodes: nodes.length,
    totalEdges: edges.length,
    density: calculateNetworkDensity(nodes, edges),
    averageDegree: calculateAverageDegree(nodes, edges),
    averagePathLength: calculateAveragePathLength(nodes, edges),
    globalClusteringCoefficient: calculateGlobalClusteringCoefficient(nodes, edges),
    connectedComponents: detectConnectedComponents(nodes, edges).length,
    isolatedNodes: findIsolatedNodes(nodes, edges).length,
    leafNodes: findLeafNodes(nodes, edges).length,
    hubNodes: findHubNodes(nodes, edges).length
  };
  
  return stats;
};

// 导出网络数据
export const exportNetworkData = (nodes, edges) => {
  return {
    nodes: nodes.map(node => ({
      id: node.id,
      name: node.name || node.id,
      category: node.category || 'default',
      x: node.x || 0,
      y: node.y || 0,
      z: node.z || 0
    })),
    edges: edges.map(edge => ({
      source: edge.source,
      target: edge.target,
      strength: edge.strength || 1
    }))
  };
};
