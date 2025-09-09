import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';

const NetworkNode = ({ 
  node, 
  position, 
  isSelected, 
  onClick, 
  onHover, 
  onUnhover 
}) => {
  const meshRef = useRef();
  const textRef = useRef();

  // 根据分类设置颜色
  const getNodeColor = (category) => {
    switch (category) {
      case '朋友': return '#3b82f6'; // blue
      case '家人': return '#ef4444'; // red
      case '同事': return '#10b981'; // green
      case '同学': return '#f59e0b'; // yellow
      default: return '#6b7280'; // gray
    }
  };

  // 根据连接数设置大小
  const getNodeSize = (connections) => {
    const baseSize = 0.3;
    const connectionFactor = Math.min(connections * 0.1, 0.5);
    return baseSize + connectionFactor;
  };

  // 动画效果
  useFrame((state) => {
    if (meshRef.current) {
      // 轻微的浮动动画
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2) * 0.05;
      
      // 选中时的缩放动画
      if (isSelected) {
        meshRef.current.scale.setScalar(1.2);
      } else {
        meshRef.current.scale.setScalar(1);
      }
    }
  });

  const nodeColor = getNodeColor(node.category);
  const nodeSize = getNodeSize(node.connections || 0);

  return (
    <group position={position}>
      {/* 节点球体 */}
      <mesh
        ref={meshRef}
        onClick={onClick}
        onPointerOver={onHover}
        onPointerOut={onUnhover}
      >
        <sphereGeometry args={[nodeSize, 16, 16]} />
        <meshStandardMaterial 
          color={nodeColor}
          emissive={isSelected ? nodeColor : '#000000'}
          emissiveIntensity={isSelected ? 0.3 : 0}
          transparent
          opacity={0.8}
        />
      </mesh>

      {/* 节点标签 - 使用简单的HTML覆盖层 */}
      <Html position={[0, nodeSize + 0.2, 0]} center>
        <div style={{
          color: '#374151',
          fontSize: '12px',
          fontWeight: 'bold',
          textAlign: 'center',
          pointerEvents: 'none',
          userSelect: 'none'
        }}>
          {node.name}
        </div>
      </Html>

      {/* 连接数指示器 */}
      {node.connections > 0 && (
        <Html position={[0, -(nodeSize + 0.1), 0]} center>
          <div style={{
            color: '#6b7280',
            fontSize: '10px',
            textAlign: 'center',
            pointerEvents: 'none',
            userSelect: 'none'
          }}>
            {node.connections} 连接
          </div>
        </Html>
      )}

      {/* 选中时的光环效果 */}
      {isSelected && (
        <mesh position={[0, 0, 0]}>
          <ringGeometry args={[nodeSize + 0.1, nodeSize + 0.2, 16]} />
          <meshBasicMaterial 
            color={nodeColor}
            transparent
            opacity={0.3}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}
    </group>
  );
};

export default NetworkNode;
