import { useCallback } from 'react';
import ReactFlow, {
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  BackgroundVariant,
  type Connection,
  type Edge,
} from 'reactflow';
import 'reactflow/dist/style.css';
import './NodeEditor.css';

const initialNodes = [
  {
    id: '1',
    type: 'input',
    data: { label: 'Audio Input' },
    position: { x: 50, y: 150 },
    style: { background: '#10b981', color: '#fff', border: '2px solid #059669' },
  },
  {
    id: '2',
    data: { label: 'Piano Synth' },
    position: { x: 250, y: 50 },
    style: { background: '#3b82f6', color: '#fff', border: '2px solid #2563eb' },
  },
  {
    id: '3',
    data: { label: 'Drum Machine' },
    position: { x: 250, y: 150 },
    style: { background: '#8b5cf6', color: '#fff', border: '2px solid #7c3aed' },
  },
  {
    id: '4',
    data: { label: 'Reverb Effect' },
    position: { x: 450, y: 100 },
    style: { background: '#f59e0b', color: '#fff', border: '2px solid #d97706' },
  },
  {
    id: '5',
    data: { label: 'AI Processor' },
    position: { x: 450, y: 200 },
    style: { background: '#ec4899', color: '#fff', border: '2px solid #db2777' },
  },
  {
    id: '6',
    data: { label: 'Mixer' },
    position: { x: 650, y: 150 },
    style: { background: '#6366f1', color: '#fff', border: '2px solid #4f46e5' },
  },
  {
    id: '7',
    type: 'output',
    data: { label: 'Audio Output' },
    position: { x: 850, y: 150 },
    style: { background: '#ef4444', color: '#fff', border: '2px solid #dc2626' },
  },
];

const initialEdges = [
  { id: 'e1-6', source: '1', target: '6', animated: true },
  { id: 'e2-4', source: '2', target: '4', animated: true },
  { id: 'e3-5', source: '3', target: '5', animated: true },
  { id: 'e4-6', source: '4', target: '6', animated: true },
  { id: 'e5-6', source: '5', target: '6', animated: true },
  { id: 'e6-7', source: '6', target: '7', animated: true },
];

const NodeEditor = () => {
  const [nodes, , onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = useCallback(
    (params: Connection | Edge) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  return (
    <div className="node-editor-container">
      <div className="node-editor-header">
        <h3>Audio Routing - Node Editor</h3>
        <p className="node-editor-subtitle">Connect instruments, effects, and AI processors</p>
      </div>
      <div className="node-editor-canvas">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          fitView
          attributionPosition="bottom-left"
        >
          <Controls />
          <MiniMap
            nodeStrokeColor={(n) => {
              if (n.type === 'input') return '#10b981';
              if (n.type === 'output') return '#ef4444';
              return '#3b82f6';
            }}
            nodeColor={(n) => {
              if (n.style?.background) return n.style.background as string;
              return '#3b82f6';
            }}
            nodeBorderRadius={2}
          />
          <Background variant={BackgroundVariant.Dots} gap={12} size={1} />
        </ReactFlow>
      </div>
      <div className="node-editor-info">
        <div className="node-legend">
          <div className="legend-item">
            <div className="legend-color" style={{ background: '#10b981' }}></div>
            <span>Input</span>
          </div>
          <div className="legend-item">
            <div className="legend-color" style={{ background: '#3b82f6' }}></div>
            <span>Instrument</span>
          </div>
          <div className="legend-item">
            <div className="legend-color" style={{ background: '#f59e0b' }}></div>
            <span>Effect</span>
          </div>
          <div className="legend-item">
            <div className="legend-color" style={{ background: '#ec4899' }}></div>
            <span>AI Processor</span>
          </div>
          <div className="legend-item">
            <div className="legend-color" style={{ background: '#6366f1' }}></div>
            <span>Mixer</span>
          </div>
          <div className="legend-item">
            <div className="legend-color" style={{ background: '#ef4444' }}></div>
            <span>Output</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NodeEditor;
