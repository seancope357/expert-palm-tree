import { useEffect, useState } from 'react';
import { Play, Pause, Square, Circle, Volume2 } from 'lucide-react';
import { useDAWStore } from '../../store/dawStore';
import AudioEngine from '../../engine/AudioEngine';
import './Transport.css';

const Transport = () => {
  const { transport, setTransport } = useDAWStore();
  const [currentTime, setCurrentTime] = useState('0:00');

  useEffect(() => {
    AudioEngine.initialize();

    // Update time display
    const interval = setInterval(() => {
      const time = AudioEngine.getPosition();
      const minutes = Math.floor(time / 60);
      const seconds = Math.floor(time % 60);
      setCurrentTime(`${minutes}:${seconds.toString().padStart(2, '0')}`);
    }, 100);

    return () => clearInterval(interval);
  }, []);

  const handlePlay = () => {
    AudioEngine.play();
    setTransport({ isPlaying: true });
  };

  const handlePause = () => {
    AudioEngine.pause();
    setTransport({ isPlaying: false });
  };

  const handleStop = () => {
    AudioEngine.stop();
    setTransport({ isPlaying: false, currentTime: 0 });
  };

  const handleRecord = () => {
    setTransport({ isRecording: !transport.isRecording });
  };

  const handleTempoChange = (value: number) => {
    AudioEngine.setTempo(value);
    setTransport({ tempo: value });
  };

  const toggleMetronome = () => {
    setTransport({ metronomeEnabled: !transport.metronomeEnabled });
  };

  return (
    <div className="transport-container">
      <div className="transport-main">
        <div className="transport-controls">
          {!transport.isPlaying ? (
            <button className="transport-btn play-btn" onClick={handlePlay} title="Play">
              <Play size={24} />
            </button>
          ) : (
            <button className="transport-btn pause-btn" onClick={handlePause} title="Pause">
              <Pause size={24} />
            </button>
          )}
          <button className="transport-btn stop-btn" onClick={handleStop} title="Stop">
            <Square size={24} />
          </button>
          <button
            className={`transport-btn record-btn ${transport.isRecording ? 'recording' : ''}`}
            onClick={handleRecord}
            title="Record"
          >
            <Circle size={24} />
          </button>
        </div>

        <div className="transport-display">
          <div className="time-display">{currentTime}</div>
        </div>

        <div className="transport-tempo">
          <label>BPM</label>
          <input
            type="number"
            value={transport.tempo}
            onChange={(e) => handleTempoChange(parseInt(e.target.value) || 120)}
            min="20"
            max="300"
            className="tempo-input"
          />
          <input
            type="range"
            value={transport.tempo}
            onChange={(e) => handleTempoChange(parseInt(e.target.value))}
            min="20"
            max="300"
            className="tempo-slider"
          />
        </div>

        <div className="transport-extras">
          <button
            className={`metronome-btn ${transport.metronomeEnabled ? 'active' : ''}`}
            onClick={toggleMetronome}
            title="Metronome"
          >
            <Volume2 size={20} />
            Metronome
          </button>
        </div>
      </div>

      <div className="transport-info">
        <span>Time Signature: {transport.timeSignature.numerator}/{transport.timeSignature.denominator}</span>
        <span className={transport.isPlaying ? 'status-playing' : ''}>
          {transport.isRecording ? '● RECORDING' : transport.isPlaying ? '▶ PLAYING' : '■ STOPPED'}
        </span>
      </div>
    </div>
  );
};

export default Transport;
