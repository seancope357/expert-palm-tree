import { create } from 'zustand';
import type { Track, TransportState, LooperState, DrumPadConfig, AudioNode, AudioConnection, AIProcessorConfig } from '../types';

interface DAWStore {
  // Transport
  transport: TransportState;
  setTransport: (transport: Partial<TransportState>) => void;

  // Tracks
  tracks: Track[];
  addTrack: (track: Track) => void;
  updateTrack: (id: string, updates: Partial<Track>) => void;
  deleteTrack: (id: string) => void;

  // Looper
  looper: LooperState;
  setLooper: (looper: Partial<LooperState>) => void;

  // Drum Pads
  drumPads: DrumPadConfig;
  updateDrumPad: (id: string, updates: Partial<any>) => void;

  // Node Editor
  audioNodes: AudioNode[];
  audioConnections: AudioConnection[];
  addNode: (node: AudioNode) => void;
  updateNode: (id: string, updates: Partial<AudioNode>) => void;
  deleteNode: (id: string) => void;
  addConnection: (connection: AudioConnection) => void;
  deleteConnection: (id: string) => void;

  // AI Processors
  aiProcessors: AIProcessorConfig[];
  addAIProcessor: (processor: AIProcessorConfig) => void;
  updateAIProcessor: (index: number, updates: Partial<AIProcessorConfig>) => void;

  // Selection
  selectedTrackId?: string;
  setSelectedTrack: (id?: string) => void;

  // Project
  projectName: string;
  setProjectName: (name: string) => void;
}

const initialDrumPads: DrumPadConfig = {
  pads: Array.from({ length: 15 }, (_, i) => ({
    id: `pad-${i}`,
    row: Math.floor(i / 5),
    col: i % 5,
    note: 36 + i, // MIDI notes starting from C1
    color: '#3b82f6',
    label: `Pad ${i + 1}`,
  })),
};

export const useDAWStore = create<DAWStore>((set) => ({
  // Transport initial state
  transport: {
    isPlaying: false,
    isRecording: false,
    currentTime: 0,
    tempo: 120,
    timeSignature: { numerator: 4, denominator: 4 },
    metronomeEnabled: false,
    loop: { enabled: false, start: 0, end: 16 },
  },
  setTransport: (transport) =>
    set((state) => ({ transport: { ...state.transport, ...transport } })),

  // Tracks
  tracks: [],
  addTrack: (track) => set((state) => ({ tracks: [...state.tracks, track] })),
  updateTrack: (id, updates) =>
    set((state) => ({
      tracks: state.tracks.map((t) => (t.id === id ? { ...t, ...updates } : t)),
    })),
  deleteTrack: (id) =>
    set((state) => ({ tracks: state.tracks.filter((t) => t.id !== id) })),

  // Looper
  looper: {
    isRecording: false,
    isPlaying: false,
    loops: [],
  },
  setLooper: (looper) =>
    set((state) => ({ looper: { ...state.looper, ...looper } })),

  // Drum Pads
  drumPads: initialDrumPads,
  updateDrumPad: (id, updates) =>
    set((state) => ({
      drumPads: {
        pads: state.drumPads.pads.map((p) =>
          p.id === id ? { ...p, ...updates } : p
        ),
      },
    })),

  // Node Editor
  audioNodes: [],
  audioConnections: [],
  addNode: (node) => set((state) => ({ audioNodes: [...state.audioNodes, node] })),
  updateNode: (id, updates) =>
    set((state) => ({
      audioNodes: state.audioNodes.map((n) => (n.id === id ? { ...n, ...updates } : n)),
    })),
  deleteNode: (id) =>
    set((state) => ({
      audioNodes: state.audioNodes.filter((n) => n.id !== id),
      audioConnections: state.audioConnections.filter(
        (c) => c.source !== id && c.target !== id
      ),
    })),
  addConnection: (connection) =>
    set((state) => ({ audioConnections: [...state.audioConnections, connection] })),
  deleteConnection: (id) =>
    set((state) => ({
      audioConnections: state.audioConnections.filter((c) => c.id !== id),
    })),

  // AI Processors
  aiProcessors: [],
  addAIProcessor: (processor) =>
    set((state) => ({ aiProcessors: [...state.aiProcessors, processor] })),
  updateAIProcessor: (index, updates) =>
    set((state) => ({
      aiProcessors: state.aiProcessors.map((p, i) =>
        i === index ? { ...p, ...updates } : p
      ),
    })),

  // Selection
  selectedTrackId: undefined,
  setSelectedTrack: (id) => set({ selectedTrackId: id }),

  // Project
  projectName: 'Untitled Project',
  setProjectName: (name) => set({ projectName: name }),
}));
