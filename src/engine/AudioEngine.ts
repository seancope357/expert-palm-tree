import * as Tone from 'tone';

export class AudioEngine {
  private static instance: AudioEngine;
  private initialized = false;
  private tracks: Map<string, Tone.Channel> = new Map();
  private instruments: Map<string, Tone.PolySynth | Tone.Sampler> = new Map();
  private effects: Map<string, Tone.ToneAudioNode> = new Map();
  public recorder?: Tone.Recorder;

  private constructor() {
    // Private constructor for singleton
  }

  static getInstance(): AudioEngine {
    if (!AudioEngine.instance) {
      AudioEngine.instance = new AudioEngine();
    }
    return AudioEngine.instance;
  }

  async initialize() {
    if (this.initialized) return;

    await Tone.start();
    Tone.getTransport().bpm.value = 120;
    this.initialized = true;
    console.log('Audio Engine initialized');
  }

  // Transport controls
  play() {
    Tone.getTransport().start();
  }

  pause() {
    Tone.getTransport().pause();
  }

  stop() {
    Tone.getTransport().stop();
  }

  setTempo(bpm: number) {
    Tone.getTransport().bpm.value = bpm;
  }

  getTempo(): number {
    return Tone.getTransport().bpm.value;
  }

  setPosition(time: number) {
    Tone.getTransport().seconds = time;
  }

  getPosition(): number {
    return Tone.getTransport().seconds;
  }

  // Track management
  createTrack(id: string): Tone.Channel {
    const channel = new Tone.Channel().toDestination();
    this.tracks.set(id, channel);
    return channel;
  }

  getTrack(id: string): Tone.Channel | undefined {
    return this.tracks.get(id);
  }

  deleteTrack(id: string) {
    const track = this.tracks.get(id);
    if (track) {
      track.dispose();
      this.tracks.delete(id);
    }
  }

  setTrackVolume(id: string, volume: number) {
    const track = this.tracks.get(id);
    if (track) {
      track.volume.value = Tone.gainToDb(volume);
    }
  }

  setTrackPan(id: string, pan: number) {
    const track = this.tracks.get(id);
    if (track) {
      track.pan.value = pan;
    }
  }

  setTrackMute(id: string, muted: boolean) {
    const track = this.tracks.get(id);
    if (track) {
      track.mute = muted;
    }
  }

  setTrackSolo(id: string, solo: boolean) {
    const track = this.tracks.get(id);
    if (track) {
      track.solo = solo;
    }
  }

  // Instrument creation
  createPolySynth(id: string): Tone.PolySynth {
    const synth = new Tone.PolySynth(Tone.Synth, {
      oscillator: { type: 'sine' },
      envelope: {
        attack: 0.02,
        decay: 0.1,
        sustain: 0.3,
        release: 1,
      },
    }).toDestination();

    this.instruments.set(id, synth);
    return synth;
  }

  createSampler(id: string, samples: { [note: string]: string }): Tone.Sampler {
    const sampler = new Tone.Sampler({
      urls: samples,
      baseUrl: '',
    }).toDestination();

    this.instruments.set(id, sampler);
    return sampler;
  }

  getInstrument(id: string): Tone.PolySynth | Tone.Sampler | undefined {
    return this.instruments.get(id);
  }

  // Play notes
  triggerNote(instrumentId: string, note: string | number, duration?: string) {
    const instrument = this.instruments.get(instrumentId);
    if (instrument) {
      instrument.triggerAttackRelease(note, duration || '8n');
    }
  }

  triggerNoteOn(instrumentId: string, note: string | number, velocity: number = 1) {
    const instrument = this.instruments.get(instrumentId);
    if (instrument) {
      instrument.triggerAttack(note, Tone.now(), velocity);
    }
  }

  triggerNoteOff(instrumentId: string, note: string | number) {
    const instrument = this.instruments.get(instrumentId);
    if (instrument) {
      instrument.triggerRelease(note);
    }
  }

  // Effects
  createReverb(id: string, decay: number = 2): Tone.Reverb {
    const reverb = new Tone.Reverb({ decay }).toDestination();
    this.effects.set(id, reverb);
    return reverb;
  }

  createDelay(id: string, delayTime: number = 0.25): Tone.FeedbackDelay {
    const delay = new Tone.FeedbackDelay(delayTime, 0.5).toDestination();
    this.effects.set(id, delay);
    return delay;
  }

  createCompressor(id: string): Tone.Compressor {
    const compressor = new Tone.Compressor(-30, 3).toDestination();
    this.effects.set(id, compressor);
    return compressor;
  }

  createEQ(id: string): Tone.EQ3 {
    const eq = new Tone.EQ3().toDestination();
    this.effects.set(id, eq);
    return eq;
  }

  createDistortion(id: string, amount: number = 0.4): Tone.Distortion {
    const distortion = new Tone.Distortion(amount).toDestination();
    this.effects.set(id, distortion);
    return distortion;
  }

  getEffect(id: string): Tone.ToneAudioNode | undefined {
    return this.effects.get(id);
  }

  // Recording
  async startRecording(): Promise<Tone.Recorder> {
    this.recorder = new Tone.Recorder();
    Tone.getDestination().connect(this.recorder);
    this.recorder.start();
    return this.recorder;
  }

  async stopRecording(): Promise<Blob | null> {
    if (!this.recorder) return null;
    const recording = await this.recorder.stop();
    return recording;
  }

  // Load audio file
  async loadAudioBuffer(url: string): Promise<Tone.ToneAudioBuffer> {
    const buffer = new Tone.ToneAudioBuffer(url);
    await buffer.load(url);
    return buffer;
  }

  // Cleanup
  dispose() {
    this.tracks.forEach((track) => track.dispose());
    this.instruments.forEach((instrument) => instrument.dispose());
    this.effects.forEach((effect) => effect.dispose());
    this.tracks.clear();
    this.instruments.clear();
    this.effects.clear();
  }
}

export default AudioEngine.getInstance();
