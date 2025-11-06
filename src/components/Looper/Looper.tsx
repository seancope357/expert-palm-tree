import { useState, useEffect } from 'react';
import { Play, Square, Circle, Trash2, Volume2 } from 'lucide-react';
import { useDAWStore } from '../../store/dawStore';
import AudioEngine from '../../engine/AudioEngine';
import * as Tone from 'tone';
import './Looper.css';

interface LoopTrack {
  id: string;
  player?: Tone.Player;
  blob?: Blob;
  duration: number;
  volume: number;
}

const Looper = () => {
  const { setLooper } = useDAWStore();
  const [loops, setLoops] = useState<LoopTrack[]>([]);
  const [recording, setRecording] = useState(false);
  const [recorder, setRecorder] = useState<Tone.Recorder | null>(null);

  useEffect(() => {
    AudioEngine.initialize();
  }, []);

  const startRecording = async () => {
    await AudioEngine.initialize();
    const newRecorder = await AudioEngine.startRecording();
    setRecorder(newRecorder);
    setRecording(true);
    setLooper({ isRecording: true });
  };

  const stopRecording = async () => {
    if (!recorder) return;

    const blob = await AudioEngine.stopRecording();
    if (blob) {
      const url = URL.createObjectURL(blob);
      const player = new Tone.Player(url).toDestination();

      await player.load(url);

      const newLoop: LoopTrack = {
        id: `loop-${Date.now()}`,
        player,
        blob,
        duration: player.buffer.duration,
        volume: 1,
      };

      setLoops(prev => [...prev, newLoop]);
    }

    setRecording(false);
    setRecorder(null);
    setLooper({ isRecording: false });
  };

  const playLoop = (loop: LoopTrack) => {
    if (loop.player) {
      loop.player.start();
    }
  };

  const stopLoop = (loop: LoopTrack) => {
    if (loop.player) {
      loop.player.stop();
    }
  };

  const deleteLoop = (loopId: string) => {
    setLoops(prev => {
      const loop = prev.find(l => l.id === loopId);
      if (loop?.player) {
        loop.player.dispose();
      }
      return prev.filter(l => l.id !== loopId);
    });
  };

  const setLoopVolume = (loopId: string, volume: number) => {
    setLoops(prev => prev.map(loop => {
      if (loop.id === loopId) {
        if (loop.player) {
          loop.player.volume.value = Tone.gainToDb(volume);
        }
        return { ...loop, volume };
      }
      return loop;
    }));
  };

  const playAll = () => {
    loops.forEach(loop => playLoop(loop));
    setLooper({ isPlaying: true });
  };

  const stopAll = () => {
    loops.forEach(loop => stopLoop(loop));
    setLooper({ isPlaying: false });
  };

  return (
    <div className="looper-container">
      <div className="looper-header">
        <h3>Looper Station</h3>
        <div className="looper-controls">
          {!recording ? (
            <button
              className="looper-btn record-btn"
              onClick={startRecording}
              title="Start Recording"
            >
              <Circle size={20} />
              Record
            </button>
          ) : (
            <button
              className="looper-btn stop-record-btn"
              onClick={stopRecording}
              title="Stop Recording"
            >
              <Square size={20} />
              Stop Recording
            </button>
          )}
          <button
            className="looper-btn play-all-btn"
            onClick={playAll}
            disabled={loops.length === 0}
            title="Play All Loops"
          >
            <Play size={20} />
            Play All
          </button>
          <button
            className="looper-btn stop-all-btn"
            onClick={stopAll}
            disabled={loops.length === 0}
            title="Stop All Loops"
          >
            <Square size={20} />
            Stop All
          </button>
        </div>
      </div>

      <div className="loops-list">
        {loops.length === 0 ? (
          <div className="no-loops">
            <Circle size={48} className="no-loops-icon" />
            <p>No loops recorded yet</p>
            <p className="no-loops-hint">Click "Record" to create your first loop</p>
          </div>
        ) : (
          loops.map((loop) => (
            <div key={loop.id} className="loop-item">
              <div className="loop-info">
                <span className="loop-name">Loop {loop.id.split('-')[1]}</span>
                <span className="loop-duration">{loop.duration.toFixed(2)}s</span>
              </div>
              <div className="loop-controls">
                <button
                  className="loop-control-btn"
                  onClick={() => playLoop(loop)}
                  title="Play Loop"
                >
                  <Play size={16} />
                </button>
                <button
                  className="loop-control-btn"
                  onClick={() => stopLoop(loop)}
                  title="Stop Loop"
                >
                  <Square size={16} />
                </button>
                <div className="loop-volume">
                  <Volume2 size={16} />
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={loop.volume}
                    onChange={(e) => setLoopVolume(loop.id, parseFloat(e.target.value))}
                    className="volume-slider"
                  />
                </div>
                <button
                  className="loop-control-btn delete-btn"
                  onClick={() => deleteLoop(loop.id)}
                  title="Delete Loop"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {recording && (
        <div className="recording-indicator">
          <div className="recording-dot"></div>
          Recording in progress...
        </div>
      )}
    </div>
  );
};

export default Looper;
