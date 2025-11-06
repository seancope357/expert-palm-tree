export interface Track {
  id: string;
  name: string;
  type: 'audio' | 'midi' | 'instrument';
  clips: Clip[];
  volume: number;
  pan: number;
  muted: boolean;
  solo: boolean;
  effects: Effect[];
  color: string;
}

export interface Clip {
  id: string;
  trackId: string;
  startTime: number;
  duration: number;
  audioBuffer?: AudioBuffer;
  midiNotes?: MidiNote[];
  offset: number;
  name: string;
}

export interface MidiNote {
  note: number;
  velocity: number;
  startTime: number;
  duration: number;
}

export interface Effect {
  id: string;
  type: 'reverb' | 'delay' | 'compressor' | 'eq' | 'distortion' | 'ai-processor';
  enabled: boolean;
  parameters: Record<string, number>;
}

export interface LooperState {
  isRecording: boolean;
  isPlaying: boolean;
  loops: Loop[];
  currentLoop?: string;
}

export interface Loop {
  id: string;
  buffer: AudioBuffer;
  duration: number;
  volume: number;
}

export interface DrumPadConfig {
  pads: DrumPad[];
}

export interface DrumPad {
  id: string;
  row: number;
  col: number;
  note: number;
  sample?: AudioBuffer;
  color: string;
  label: string;
}

export interface TransportState {
  isPlaying: boolean;
  isRecording: boolean;
  currentTime: number;
  tempo: number;
  timeSignature: { numerator: number; denominator: number };
  metronomeEnabled: boolean;
  loop: { enabled: boolean; start: number; end: number };
}

export interface AudioNode {
  id: string;
  type: 'input' | 'output' | 'instrument' | 'effect' | 'mixer' | 'ai-processor';
  position: { x: number; y: number };
  data: any;
}

export interface AudioConnection {
  id: string;
  source: string;
  target: string;
  sourceHandle?: string;
  targetHandle?: string;
}

export interface AIProcessorConfig {
  type: 'generation' | 'transformation' | 'analysis' | 'mixing';
  model: string;
  parameters: Record<string, any>;
  enabled: boolean;
}
