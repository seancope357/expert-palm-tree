import { useState, useEffect, useCallback } from 'react';
import { useDAWStore } from '../../store/dawStore';
import AudioEngine from '../../engine/AudioEngine';
import './DrumPad.css';

const DrumPad = () => {
  const { drumPads, updateDrumPad } = useDAWStore();
  const [pressedPads, setPressedPads] = useState<Set<string>>(new Set());
  const [synthId] = useState('drum-synth');

  useEffect(() => {
    AudioEngine.initialize().then(() => {
      // Create a synth for drum sounds
      AudioEngine.createPolySynth(synthId);
    });
  }, [synthId]);

  const playPad = useCallback((padId: string, note: number) => {
    AudioEngine.triggerNote(synthId, note, '8n');
    setPressedPads(prev => new Set(prev).add(padId));
    setTimeout(() => {
      setPressedPads(prev => {
        const newSet = new Set(prev);
        newSet.delete(padId);
        return newSet;
      });
    }, 100);
  }, [synthId]);

  const handlePadClick = (padId: string, note: number) => {
    playPad(padId, note);
  };

  const handleColorChange = (padId: string, color: string) => {
    updateDrumPad(padId, { color });
  };

  const handleLabelChange = (padId: string, label: string) => {
    updateDrumPad(padId, { label });
  };

  // Organize pads into rows
  const rows = [0, 1, 2].map(row =>
    drumPads.pads.filter(pad => pad.row === row)
  );

  return (
    <div className="drum-pad-container">
      <div className="drum-pad-header">
        <h3>Drum Pad (3x5)</h3>
        <p className="drum-pad-subtitle">Programmable drum pads - Click to customize</p>
      </div>

      <div className="drum-pad-grid">
        {rows.map((row, rowIndex) => (
          <div key={rowIndex} className="drum-pad-row">
            {row.map((pad) => {
              const isPressed = pressedPads.has(pad.id);
              return (
                <div key={pad.id} className="drum-pad-wrapper">
                  <button
                    className={`drum-pad ${isPressed ? 'pressed' : ''}`}
                    style={{
                      backgroundColor: isPressed ? '#fff' : pad.color,
                      borderColor: pad.color,
                    }}
                    onClick={() => handlePadClick(pad.id, pad.note)}
                  >
                    <span className="pad-label">{pad.label}</span>
                    <span className="pad-note">Note: {pad.note}</span>
                  </button>
                  <div className="pad-controls">
                    <input
                      type="color"
                      value={pad.color}
                      onChange={(e) => handleColorChange(pad.id, e.target.value)}
                      className="pad-color-picker"
                      title="Change color"
                    />
                    <input
                      type="text"
                      value={pad.label}
                      onChange={(e) => handleLabelChange(pad.id, e.target.value)}
                      className="pad-label-input"
                      placeholder="Label"
                      maxLength={10}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

export default DrumPad;
