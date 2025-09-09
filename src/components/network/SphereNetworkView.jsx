import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, Heart, Briefcase, GraduationCap, Home, UserCheck } from 'lucide-react';

const SphereNetworkView = ({ nodes, edges, onPersonClick, selectedPerson, isDetailView = false }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const rendererRef = useRef(null);
  const controlsRef = useRef(null);
  const bubblesRef = useRef([]);
  const sphereRef = useRef(null);

  // 联系频率到距离的映射
  const getDistanceFromFrequency = (frequency) => {
    const baseDistance = 160; // 基础距离
    const frequencyFactor = (6 - frequency) * 20; // 频率越高，距离越近
    return Math.max(120, Math.min(200, baseDistance - frequencyFactor));
  };

  // 获取关系类型图标
  const getRelationshipIcon = (category) => {
    switch (category) {
      case '朋友': return <Users size={16} />;
      case '家人': return <Heart size={16} />;
      case '同事': return <Briefcase size={16} />;
      case '同学': return <GraduationCap size={16} />;
      case '邻居': return <Home size={16} />;
      case '合作伙伴': return <UserCheck size={16} />; // Changed from HandshakeIcon to UserCheck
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

  // 初始化Three.js场景
  useEffect(() => {
    if (!canvasRef.current) return;

    // 动态导入Three.js
    const initThreeJS = async () => {
      try {
        const THREE = await import('three');
        const { OrbitControls } = await import('three/examples/jsm/controls/OrbitControls.js');

        // 创建场景
        const scene = new THREE.Scene();
        scene.fog = new THREE.Fog(0x000000, 50, 200);
        sceneRef.current = scene;

        // 创建相机
        const camera = new THREE.PerspectiveCamera(75, containerRef.current.clientWidth / containerRef.current.clientHeight, 0.1, 1000);
        camera.position.set(0, 0, 50);
        cameraRef.current = camera;

        // 创建渲染器
        const renderer = new THREE.WebGLRenderer({ 
          canvas: canvasRef.current,
          antialias: true,
          alpha: true 
        });
        renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.2;
        rendererRef.current = renderer;

        // 创建控制器
        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.05;
        controls.screenSpacePanning = false;
        controls.minDistance = 20;
        controls.maxDistance = 100;
        controls.maxPolarAngle = Math.PI;
        controlsRef.current = controls;

        // 创建主球体
        createMainSphere(THREE, scene);
        
        // 创建光照
        createLights(THREE, scene);

        // 开始渲染
        animate(THREE);

             } catch (error) {
         console.error('Failed to load Three.js:', error);
         setThreeJsError(true);
         // 如果Three.js加载失败，回退到2D版本
         fallbackTo2D();
       }
    };

    initThreeJS();

    // 清理函数
    return () => {
      if (rendererRef.current) {
        rendererRef.current.dispose();
      }
    };
  }, []);

  // 创建主球体
  const createMainSphere = (THREE, scene) => {
    const geometry = new THREE.SphereGeometry(15, 64, 64);
    
    // 创建地球纹理
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    
    // 创建渐变背景
    const gradient = ctx.createRadialGradient(256, 256, 0, 256, 256, 256);
    gradient.addColorStop(0, '#1e3a8a');
    gradient.addColorStop(0.3, '#1e40af');
    gradient.addColorStop(0.6, '#3b82f6');
    gradient.addColorStop(1, '#1e40af');
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 512, 512);
    
    // 添加装饰性图案
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 20; i++) {
      ctx.beginPath();
      ctx.arc(256, 256, 50 + i * 20, 0, Math.PI * 2);
      ctx.stroke();
    }
    
    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    
    const material = new THREE.MeshPhongMaterial({
      map: texture,
      transparent: true,
      opacity: 0.8,
      shininess: 100
    });

    const sphere = new THREE.Mesh(geometry, material);
    sphere.receiveShadow = true;
    scene.add(sphere);
    sphereRef.current = sphere;
  };

  // 创建光照
  const createLights = (THREE, scene) => {
    // 环境光
    const ambientLight = new THREE.AmbientLight(0x404040, 0.4);
    scene.add(ambientLight);

    // 主光源
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(50, 50, 50);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    scene.add(directionalLight);

    // 点光源跟随鼠标
    const pointLight = new THREE.PointLight(0x667eea, 1, 100);
    pointLight.position.set(0, 0, 0);
    scene.add(pointLight);
  };

  // 创建泡泡
  const createBubbles = (THREE, scene) => {
    // 清除现有泡泡
    bubblesRef.current.forEach(bubble => {
      scene.remove(bubble);
    });
    bubblesRef.current = [];

    const sortedNodes = [...nodes].sort((a, b) => (b.frequency || 1) - (a.frequency || 1));

    sortedNodes.forEach((node, index) => {
      // 计算球面位置
      const phi = Math.acos(-1 + (2 * index) / sortedNodes.length);
      const theta = Math.sqrt(sortedNodes.length * Math.PI) * phi;
      
      const x = 16 * Math.cos(theta) * Math.sin(phi);
      const y = 16 * Math.sin(theta) * Math.sin(phi);
      const z = 16 * Math.cos(phi);

      // 创建泡泡几何体
      const bubbleSize = Math.max(0.5, Math.min(1.2, 0.5 + (node.frequency || 1) * 0.15));
      const geometry = new THREE.SphereGeometry(bubbleSize, 16, 16);
      
      // 创建发光材质
      const color = new THREE.Color(getRelationshipColor(node.category));
      const material = new THREE.MeshPhongMaterial({
        color: color,
        transparent: true,
        opacity: 0.8,
        shininess: 100,
        emissive: color,
        emissiveIntensity: 0.2
      });

      const bubble = new THREE.Mesh(geometry, material);
      bubble.position.set(x, y, z);
      bubble.userData = node;
      bubble.castShadow = true;
      bubble.receiveShadow = true;

      // 添加动画数据
      bubble.userData.originalY = y;
      bubble.userData.floatOffset = Math.random() * Math.PI * 2;

      bubblesRef.current.push(bubble);
      scene.add(bubble);
    });
  };

  // 动画循环
  const animate = (THREE) => {
    if (!rendererRef.current || !sceneRef.current || !cameraRef.current) return;

    const animateLoop = () => {
      requestAnimationFrame(animateLoop);

      // 更新控制器
      if (controlsRef.current) {
        controlsRef.current.update();
      }

      // 球体自转
      if (sphereRef.current) {
        sphereRef.current.rotation.y += 0.002;
      }

      // 泡泡浮动动画
      const time = Date.now() * 0.001;
      bubblesRef.current.forEach((bubble) => {
        const floatOffset = bubble.userData.floatOffset;
        bubble.position.y = bubble.userData.originalY + Math.sin(time + floatOffset) * 0.5;
        bubble.rotation.y += 0.01;
      });

      // 渲染
      rendererRef.current.render(sceneRef.current, cameraRef.current);
    };

    animateLoop();
  };

  // 更新泡泡数据
  useEffect(() => {
    if (sceneRef.current) {
      const updateBubbles = async () => {
        try {
          const THREE = await import('three');
          createBubbles(THREE, sceneRef.current);
        } catch (error) {
          console.error('Failed to update bubbles:', error);
        }
      };
      updateBubbles();
    }
  }, [nodes]);

  // 处理窗口大小调整
  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current && cameraRef.current && rendererRef.current) {
        const width = containerRef.current.clientWidth;
        const height = containerRef.current.clientHeight;
        
        cameraRef.current.aspect = width / height;
        cameraRef.current.updateProjectionMatrix();
        rendererRef.current.setSize(width, height);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // 2D回退版本
  const fallbackTo2D = () => {
    console.log('Using 2D fallback version');
    // 这里可以实现一个简单的2D版本作为回退
  };

  // 如果Three.js加载失败，显示错误状态
  const [threeJsError, setThreeJsError] = useState(false);

  // 处理鼠标点击
  const handleCanvasClick = async (event) => {
    if (!cameraRef.current || !rendererRef.current) return;

    const rect = canvasRef.current.getBoundingClientRect();
    const mouse = {
      x: ((event.clientX - rect.left) / rect.width) * 2 - 1,
      y: -((event.clientY - rect.top) / rect.height) * 2 + 1
    };

    try {
      // 射线检测
      const THREE = await import('three');
      const raycaster = new THREE.Raycaster();
      raycaster.setFromCamera(mouse, cameraRef.current);
      
      const intersects = raycaster.intersectObjects(bubblesRef.current);
      
      if (intersects.length > 0) {
        const bubble = intersects[0].object;
        onPersonClick(bubble.userData);
      }
    } catch (error) {
      console.error('Failed to handle click:', error);
    }
  };

  // 如果Three.js加载失败，显示错误状态
  if (threeJsError) {
    return (
      <div className="glass-card rounded-2xl border border-white/20 p-6">
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="text-red-500 text-4xl mb-4">⚠️</div>
            <p className="text-white/60 mb-2">3D场景加载失败</p>
            <p className="text-white/40 text-sm">请刷新页面重试</p>
          </div>
        </div>
      </div>
    );
  }

  // 如果Three.js不可用，显示加载状态
  if (!sceneRef.current) {
    return (
      <div className="glass-card rounded-2xl border border-white/20 p-6">
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
            <p className="text-white/60">正在加载3D场景...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card rounded-2xl border border-white/20 p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-gradient mb-2">
          {isDetailView ? `${selectedPerson?.name} 的关系网络` : '3D 球体关系网络'}
        </h3>
        <p className="text-white/60">
          {isDetailView 
            ? '点击泡泡查看详细关系，拖拽旋转视角' 
            : '联系频率越高的人距离中心越近，拖拽旋转球面'
          }
        </p>
      </div>

      {/* 3D 球面容器 */}
      <div 
        ref={containerRef}
        className="relative h-96 bg-gradient-to-br from-white/5 to-white/10 rounded-2xl overflow-hidden border border-white/20"
        style={{
          transform: `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
          transition: isDragging ? 'none' : 'transform 0.3s ease-out'
        }}
      >
        <canvas 
          ref={canvasRef}
          className="w-full h-full cursor-grab active:cursor-grabbing"
          onClick={handleCanvasClick}
        />
        
        {/* 拖拽提示 */}
        <div className="absolute bottom-4 left-4 text-white/60 text-xs">
          💡 拖拽旋转视角
        </div>
      </div>

      {/* 底部统计 */}
      <div className="mt-6 grid grid-cols-3 gap-4">
        <div className="text-center p-3 glass-card rounded-xl">
          <div className="text-lg font-bold text-gradient">{nodes.length}</div>
          <div className="text-xs text-white/60">总联系人</div>
        </div>
        <div className="text-center p-3 glass-card rounded-xl">
          <div className="text-lg font-bold text-gradient">{edges.length}</div>
          <div className="text-xs text-white/60">关系连接</div>
        </div>
        <div className="text-center p-3 glass-card rounded-xl">
          <div className="text-lg font-bold text-gradient">
            {nodes.filter(n => n.frequency >= 4).length}
          </div>
          <div className="text-xs text-white/60">密切关系</div>
        </div>
      </div>
    </div>
  );
};

export default SphereNetworkView;