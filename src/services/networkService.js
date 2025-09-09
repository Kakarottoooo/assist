// 网络服务 - 处理关系网络计算和分析

class NetworkService {
  constructor() {
    this.nodes = [];
    this.edges = [];
  }

  // 设置网络数据
  setNetworkData(nodes, edges) {
    this.nodes = nodes;
    this.edges = edges;
  }

  // 计算节点度中心性
  calculateDegreeCentrality() {
    const centrality = {};
    
    this.nodes.forEach(node => {
      centrality[node.id] = 0;
    });

    this.edges.forEach(edge => {
      centrality[edge.source]++;
      centrality[edge.target]++;
    });

    return centrality;
  }

  // 计算接近中心性
  calculateClosenessCentrality() {
    const centrality = {};
    
    this.nodes.forEach(node => {
      const distances = this.calculateShortestPaths(node.id);
      const totalDistance = Object.values(distances).reduce((sum, dist) => sum + dist, 0);
      centrality[node.id] = totalDistance > 0 ? (this.nodes.length - 1) / totalDistance : 0;
    });

    return centrality;
  }

  // 计算介数中心性
  calculateBetweennessCentrality() {
    const centrality = {};
    
    this.nodes.forEach(node => {
      centrality[node.id] = 0;
    });

    // 计算所有节点对之间的最短路径
    for (let i = 0; i < this.nodes.length; i++) {
      for (let j = i + 1; j < this.nodes.length; j++) {
        const source = this.nodes[i].id;
        const target = this.nodes[j].id;
        const paths = this.findAllShortestPaths(source, target);
        
        if (paths.length > 0) {
          const pathLength = paths[0].length;
          const nodesInPaths = new Set();
          
          paths.forEach(path => {
            path.forEach(nodeId => {
              if (nodeId !== source && nodeId !== target) {
                nodesInPaths.add(nodeId);
              }
            });
          });

          nodesInPaths.forEach(nodeId => {
            centrality[nodeId] += 1 / paths.length;
          });
        }
      }
    }

    // 标准化
    const maxPossible = (this.nodes.length - 1) * (this.nodes.length - 2) / 2;
    Object.keys(centrality).forEach(nodeId => {
      centrality[nodeId] /= maxPossible;
    });

    return centrality;
  }

  // 计算最短路径
  calculateShortestPaths(sourceId) {
    const distances = {};
    const visited = new Set();
    const queue = [{ id: sourceId, distance: 0 }];

    this.nodes.forEach(node => {
      distances[node.id] = Infinity;
    });
    distances[sourceId] = 0;

    while (queue.length > 0) {
      const current = queue.shift();
      
      if (visited.has(current.id)) continue;
      visited.add(current.id);

      const neighbors = this.getNeighbors(current.id);
      neighbors.forEach(neighborId => {
        if (!visited.has(neighborId)) {
          const newDistance = current.distance + 1;
          if (newDistance < distances[neighborId]) {
            distances[neighborId] = newDistance;
            queue.push({ id: neighborId, distance: newDistance });
          }
        }
      });
    }

    return distances;
  }

  // 查找所有最短路径
  findAllShortestPaths(sourceId, targetId) {
    const paths = [];
    const queue = [[sourceId]];
    const visited = new Set();
    let shortestLength = Infinity;

    while (queue.length > 0) {
      const currentPath = queue.shift();
      const currentNode = currentPath[currentPath.length - 1];

      if (currentNode === targetId) {
        if (currentPath.length <= shortestLength) {
          if (currentPath.length < shortestLength) {
            paths.length = 0;
            shortestLength = currentPath.length;
          }
          paths.push([...currentPath]);
        }
        continue;
      }

      if (currentPath.length >= shortestLength) continue;

      const neighbors = this.getNeighbors(currentNode);
      neighbors.forEach(neighborId => {
        if (!currentPath.includes(neighborId)) {
          queue.push([...currentPath, neighborId]);
        }
      });
    }

    return paths;
  }

  // 获取节点的邻居
  getNeighbors(nodeId) {
    const neighbors = [];
    this.edges.forEach(edge => {
      if (edge.source === nodeId) {
        neighbors.push(edge.target);
      } else if (edge.target === nodeId) {
        neighbors.push(edge.source);
      }
    });
    return neighbors;
  }

  // 计算网络密度
  calculateDensity() {
    const maxEdges = this.nodes.length * (this.nodes.length - 1) / 2;
    return maxEdges > 0 ? this.edges.length / maxEdges : 0;
  }

  // 计算平均路径长度
  calculateAveragePathLength() {
    let totalLength = 0;
    let pathCount = 0;

    for (let i = 0; i < this.nodes.length; i++) {
      for (let j = i + 1; j < this.nodes.length; j++) {
        const distances = this.calculateShortestPaths(this.nodes[i].id);
        const distance = distances[this.nodes[j].id];
        if (distance !== Infinity) {
          totalLength += distance;
          pathCount++;
        }
      }
    }

    return pathCount > 0 ? totalLength / pathCount : 0;
  }

  // 计算聚类系数
  calculateClusteringCoefficient() {
    const coefficients = {};

    this.nodes.forEach(node => {
      const neighbors = this.getNeighbors(node.id);
      if (neighbors.length < 2) {
        coefficients[node.id] = 0;
        return;
      }

      let neighborConnections = 0;
      for (let i = 0; i < neighbors.length; i++) {
        for (let j = i + 1; j < neighbors.length; j++) {
          if (this.areConnected(neighbors[i], neighbors[j])) {
            neighborConnections++;
          }
        }
      }

      const maxPossibleConnections = neighbors.length * (neighbors.length - 1) / 2;
      coefficients[node.id] = maxPossibleConnections > 0 ? neighborConnections / maxPossibleConnections : 0;
    });

    return coefficients;
  }

  // 检查两个节点是否连接
  areConnected(nodeId1, nodeId2) {
    return this.edges.some(edge => 
      (edge.source === nodeId1 && edge.target === nodeId2) ||
      (edge.source === nodeId2 && edge.target === nodeId1)
    );
  }

  // 检测社区
  detectCommunities() {
    const communities = [];
    const visited = new Set();

    this.nodes.forEach(node => {
      if (!visited.has(node.id)) {
        const community = this.dfs(node.id, visited);
        communities.push(community);
      }
    });

    return communities;
  }

  // 深度优先搜索
  dfs(nodeId, visited) {
    const community = [nodeId];
    visited.add(nodeId);

    const neighbors = this.getNeighbors(nodeId);
    neighbors.forEach(neighborId => {
      if (!visited.has(neighborId)) {
        const subCommunity = this.dfs(neighborId, visited);
        community.push(...subCommunity);
      }
    });

    return community;
  }

  // 计算网络统计信息
  calculateNetworkStats() {
    const degreeCentrality = this.calculateDegreeCentrality();
    const closenessCentrality = this.calculateClosenessCentrality();
    const betweennessCentrality = this.calculateBetweennessCentrality();
    const clusteringCoefficient = this.calculateClusteringCoefficient();
    const communities = this.detectCommunities();

    const stats = {
      totalNodes: this.nodes.length,
      totalEdges: this.edges.length,
      density: this.calculateDensity(),
      averagePathLength: this.calculateAveragePathLength(),
      averageDegree: this.edges.length * 2 / this.nodes.length,
      communities: communities.length,
      averageClusteringCoefficient: Object.values(clusteringCoefficient).reduce((sum, val) => sum + val, 0) / this.nodes.length,
      centralities: {
        degree: degreeCentrality,
        closeness: closenessCentrality,
        betweenness: betweennessCentrality,
        clustering: clusteringCoefficient
      }
    };

    return stats;
  }

  // 查找关键节点
  findKeyNodes() {
    const stats = this.calculateNetworkStats();
    const keyNodes = [];

    // 基于度中心性
    const degreeEntries = Object.entries(stats.centralities.degree);
    degreeEntries.sort((a, b) => b[1] - a[1]);
    keyNodes.push({
      type: 'high-degree',
      nodes: degreeEntries.slice(0, 3).map(([id, value]) => ({ id, value }))
    });

    // 基于介数中心性
    const betweennessEntries = Object.entries(stats.centralities.betweenness);
    betweennessEntries.sort((a, b) => b[1] - a[1]);
    keyNodes.push({
      type: 'high-betweenness',
      nodes: betweennessEntries.slice(0, 3).map(([id, value]) => ({ id, value }))
    });

    return keyNodes;
  }

  // 生成网络建议
  generateNetworkInsights() {
    const stats = this.calculateNetworkStats();
    const insights = [];

    if (stats.density < 0.3) {
      insights.push('网络密度较低，建议增加更多连接以加强关系网络');
    }

    if (stats.averagePathLength > 3) {
      insights.push('平均路径长度较长，可能存在信息传递效率问题');
    }

    if (stats.communities > 3) {
      insights.push(`检测到${stats.communities}个社区，网络结构较为分散`);
    }

    const keyNodes = this.findKeyNodes();
    if (keyNodes[0].nodes.length > 0) {
      insights.push('存在高连接度的关键节点，这些是网络的重要枢纽');
    }

    return insights;
  }
}

export default new NetworkService();
