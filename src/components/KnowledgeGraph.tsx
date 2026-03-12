'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { useGraphStore, useUIStore } from '@/lib/store';
import { generateMockGraphData, getImportanceColor } from '@/lib/utils';
import type { GraphData, GraphNode, GraphEdge } from '@/types';
import { ZoomIn, ZoomOut, Maximize2, RotateCcw, Filter, Search } from 'lucide-react';

export default function KnowledgeGraph() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 });
  const [transform, setTransform] = useState({ x: 0, y: 0, scale: 1 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [hoveredNode, setHoveredNode] = useState<GraphNode | null>(null);
  const [selectedNode, setSelectedNode] = useState<GraphNode | null>(null);
  const animationRef = useRef<number | undefined>(undefined);

  const graphData = useGraphStore(state => state.getGraphData());

  // 节点位置（模拟力导向布局）
  const [nodePositions, setNodePositions] = useState<Map<string, { x: number; y: number; vx: number; vy: number }>>(() => {
    const positions = new Map();
    const width = 800;
    const height = 600;
    
    graphData.nodes.forEach((node, i) => {
      const angle = (i / graphData.nodes.length) * Math.PI * 2;
      const radius = 150 + Math.random() * 100;
      positions.set(node.id, {
        x: width / 2 + Math.cos(angle) * radius,
        y: height / 2 + Math.sin(angle) * radius,
        vx: 0,
        vy: 0,
      });
    });
    
    return positions;
  });

  // 初始化尺寸
  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.clientWidth,
          height: containerRef.current.clientHeight,
        });
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  // 简单的力导向布局模拟
  useEffect(() => {
    const simulate = () => {
      setNodePositions(prev => {
        const next = new Map(prev);
        
        // 简单的斥力和引力
        graphData.nodes.forEach(node => {
          const pos = next.get(node.id);
          if (!pos) return;

          let fx = 0, fy = 0;

          // 节点间的斥力
          graphData.nodes.forEach(other => {
            if (other.id === node.id) return;
            const otherPos = next.get(other.id);
            if (!otherPos) return;

            const dx = pos.x - otherPos.x;
            const dy = pos.y - otherPos.y;
            const dist = Math.sqrt(dx * dx + dy * dy) || 1;
            const force = 5000 / (dist * dist);
            
            fx += (dx / dist) * force;
            fy += (dy / dist) * force;
          });

          // 边的引力
          graphData.edges.forEach(edge => {
            let otherId: string | null = null;
            if (edge.source === node.id) otherId = edge.target;
            if (edge.target === node.id) otherId = edge.source;
            
            if (otherId) {
              const otherPos = next.get(otherId);
              if (otherPos) {
                const dx = otherPos.x - pos.x;
                const dy = otherPos.y - pos.y;
                const dist = Math.sqrt(dx * dx + dy * dy) || 1;
                const force = dist * 0.01;
                
                fx += (dx / dist) * force;
                fy += (dy / dist) * force;
              }
            }
          });

          // 向中心聚集
          const centerX = dimensions.width / 2;
          const centerY = dimensions.height / 2;
          fx += (centerX - pos.x) * 0.001;
          fy += (centerY - pos.y) * 0.001;

          // 阻尼
          pos.vx = (pos.vx + fx) * 0.9;
          pos.vy = (pos.vy + fy) * 0.9;
          pos.x += pos.vx;
          pos.y += pos.vy;

          // 边界约束
          pos.x = Math.max(50, Math.min(dimensions.width - 50, pos.x));
          pos.y = Math.max(50, Math.min(dimensions.height - 50, pos.y));
        });

        return next;
      });
    };

    // 运行几轮模拟
    let count = 0;
    const runSimulation = () => {
      if (count < 100) {
        simulate();
        count++;
        animationRef.current = requestAnimationFrame(runSimulation);
      }
    };
    
    animationRef.current = requestAnimationFrame(runSimulation);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  // 绘制图谱
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = dimensions.width * dpr;
    canvas.height = dimensions.height * dpr;
    ctx.scale(dpr, dpr);

    // 清空画布
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, dimensions.width, dimensions.height);

    // 应用变换
    ctx.save();
    ctx.translate(transform.x, transform.y);
    ctx.scale(transform.scale, transform.scale);

    // 绘制边
    graphData.edges.forEach(edge => {
      const sourcePos = nodePositions.get(edge.source);
      const targetPos = nodePositions.get(edge.target);
      
      if (sourcePos && targetPos) {
        ctx.beginPath();
        ctx.moveTo(sourcePos.x, sourcePos.y);
        ctx.lineTo(targetPos.x, targetPos.y);
        
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    });

    // 绘制节点
    graphData.nodes.forEach(node => {
      const pos = nodePositions.get(node.id);
      if (!pos) return;

      const radius = (node.val || 5) * transform.scale;
      const isHovered = hoveredNode?.id === node.id;
      const isSelected = selectedNode?.id === node.id;

      // 节点圆
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, Math.max(5, radius), 0, Math.PI * 2);
      ctx.fillStyle = node.color || '#94a3b8';
      ctx.fill();

      // 选中/悬停效果
      if (isSelected || isHovered) {
        ctx.strokeStyle = '#0ea5e9';
        ctx.lineWidth = 3;
        ctx.stroke();
      }

      // 标签
      if (transform.scale > 0.5) {
        ctx.font = `${12 * transform.scale}px -apple-system, sans-serif`;
        ctx.fillStyle = '#475569';
        ctx.textAlign = 'center';
        ctx.fillText(node.label, pos.x, pos.y + radius + 16);
      }
    });

    ctx.restore();
  }, [dimensions, transform, graphData, nodePositions, hoveredNode, selectedNode]);

  // 鼠标事件处理
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - transform.x, y: e.clientY - transform.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      setTransform(t => ({
        ...t,
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y,
      }));
    } else {
      // 检测悬停节点
      const rect = canvasRef.current?.getBoundingClientRect();
      if (rect) {
        const mouseX = (e.clientX - rect.left - transform.x) / transform.scale;
        const mouseY = (e.clientY - rect.top - transform.y) / transform.scale;

        let found: GraphNode | null = null;
        graphData.nodes.forEach(node => {
          const pos = nodePositions.get(node.id);
          if (pos) {
            const radius = node.val || 5;
            const dist = Math.sqrt(
              Math.pow(mouseX - pos.x, 2) + Math.pow(mouseY - pos.y, 2)
            );
            if (dist < radius) {
              found = node;
            }
          }
        });
        setHoveredNode(found);
      }
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleClick = (e: React.MouseEvent) => {
    if (hoveredNode) {
      setSelectedNode(hoveredNode);
    } else {
      setSelectedNode(null);
    }
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    setTransform(t => ({
      ...t,
      scale: Math.max(0.1, Math.min(3, t.scale * delta)),
    }));
  };

  // 工具函数
  const zoomIn = () => setTransform(t => ({ ...t, scale: Math.min(3, t.scale * 1.2) }));
  const zoomOut = () => setTransform(t => ({ ...t, scale: Math.max(0.1, t.scale / 1.2) }));
  const resetView = () => setTransform({ x: 0, y: 0, scale: 1 });

  return (
    <div className="flex-1 flex flex-col">
      {/* Toolbar */}
      <div className="h-12 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-medium">Knowledge Graph</h2>
          <span className="text-xs text-slate-500">
            {graphData.nodes.length} nodes • {graphData.edges.length} connections
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={zoomIn}
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
            title="Zoom in"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            onClick={zoomOut}
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
            title="Zoom out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            onClick={resetView}
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
            title="Reset view"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <div className="w-px h-6 bg-slate-200 dark:bg-slate-700 mx-2" />
          <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
            <Filter className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Canvas */}
      <div 
        ref={containerRef}
        className="flex-1 relative overflow-hidden cursor-grab active:cursor-grabbing"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onClick={handleClick}
        onWheel={handleWheel}
      >
        <canvas
          ref={canvasRef}
          width={dimensions.width}
          height={dimensions.height}
          className="absolute inset-0"
        />

        {/* Node Info Panel */}
        {selectedNode && (
          <div className="absolute top-4 right-4 w-72 bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-slate-200 dark:border-slate-700 p-4 animate-slide-in">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-medium">{selectedNode.label}</h3>
                <p className="text-xs text-slate-500 capitalize">{selectedNode.type}</p>
              </div>
              <button
                onClick={() => setSelectedNode(null)}
                className="text-slate-400 hover:text-slate-600"
              >
                ×
              </button>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Importance</span>
                <span className="font-medium">{((selectedNode.val || 5) / 15 * 100).toFixed(0)}%</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Connections</span>
                <span className="font-medium">
                  {graphData.edges.filter(e => e.source === selectedNode.id || e.target === selectedNode.id).length}
                </span>
              </div>
            </div>
            <button className="w-full mt-4 py-2 bg-primary hover:bg-primary-600 text-white rounded-lg text-sm font-medium transition-colors">
              View Details
            </button>
          </div>
        )}

        {/* Instructions */}
        <div className="absolute bottom-4 left-4 text-xs text-slate-500 bg-white/80 dark:bg-slate-800/80 px-3 py-2 rounded-lg">
          Scroll to zoom • Drag to pan • Click node to select
        </div>
      </div>
    </div>
  );
}
