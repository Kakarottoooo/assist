import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import NetworkNode from './NetworkNode';

const NetworkCanvas = ({ nodes, edges }) => {
  const groupRef = useRef();

  // 计算节点位置
  const nodePositions = useMemo(() => {
    const positions = {};
    const radius = 3;
    const angleStep = (2 * Math.PI) / nodes.length;

    nodes.forEach((node, index) => {
      const angle = index * angleStep;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius * 0.5; // 扁平化椭圆
      const z = Math.sin(angle) * radius * 0.3;
      positions[node.id] = [x, y, z];
    });

    return positions;
  }, [nodes]);

  // 生成连接线
  const connectionLines = useMemo(() => {
    return edges.map(edge => {
      const startPos = nodePositions[edge.source];
      const endPos = nodePositions[edge.target];
      
      if (startPos && endPos) {
        return {
          id: `${edge.source}-${edge.target}`,
          points: [startPos, endPos],
          strength: edge.strength || 1
        };
      }
      return null;
    }).filter(Boolean);
  }, [edges, nodePositions]);

  // 动画效果
  useFrame((state) => {
    if (groupRef.current) {
      // 整体旋转动画
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {/* 连接线 */}
      {connectionLines.map((line, index) => (
        <line key={`line-${index}`}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={2}
              array={new Float32Array([...line.points[0], ...line.points[1]])}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial color="#cbd5e1" transparent opacity={0.6} />
        </line>
      ))}

      {/* 节点 */}
      {nodes.map((node) => {
        const position = nodePositions[node.id];
        if (!position) return null;

        return (
          <NetworkNode
            key={node.id}
            node={node}
            position={position}
            isSelected={false} // 这里可以传入选中状态
            onClick={() => console.log('Clicked node:', node.name)}
            onHover={() => console.log('Hovered node:', node.name)}
            onUnhover={() => console.log('Unhovered node:', node.name)}
          />
        );
      })}
    </group>
  );
};

export default NetworkCanvas;
