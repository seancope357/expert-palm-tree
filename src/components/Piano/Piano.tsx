import { useState, useEffect, useCallback } from 'react';
import AudioEngine from '../../engine/AudioEngine';
import './Piano.css';

interface PianoProps {
  octaves?: number;
  startOctave?: number;
}

const Piano = ({ octaves = 2, startOctave = 4 }: PianoProps) => {
  const [pressedKeys, setPressedKeys] = useState<Set<string>>(new Set());
  const [synthId] = useState('piano-synth');

  // Note names in an octave
  const notes = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

  // Generate all keys
  const keys = [];
  for (let octave = startOctave; octave < startOctave + octaves; octave++) {
    for (const note of notes) {
      keys.push(`${note}${octave}`);
    }
  }

  // Keyboard mapping
  const keyMap: { [key: string]: string } = {
    'a': 'C4', 'w': 'C#4', 's': 'D4', 'e': 'D#4', 'd': 'E4',
    'f': 'F4', 't': 'F#4', 'g': 'G4', 'y': 'G#4', 'h': 'A4',
    'u': 'A#4', 'j': 'B4', 'k': 'C5', 'o': 'C#5', 'l': 'D5',
    'p': 'D#5', ';': 'E5', '\'': 'F5',
  };

  useEffect(() => {
    // Initialize synth
    AudioEngine.initialize().then(() => {
      AudioEngine.createPolySynth(synthId);
    });
  }, [synthId]);

  const handleNoteOn = useCallback((note: string) => {
    AudioEngine.triggerNoteOn(synthId, note, 0.8);
    setPressedKeys(prev => new Set(prev).add(note));
  }, [synthId]);

  const handleNoteOff = useCallback((note: string) => {
    AudioEngine.triggerNoteOff(synthId, note);
    setPressedKeys(prev => {
      const newSet = new Set(prev);
      newSet.delete(note);
      return newSet;
    });
  }, [synthId]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return;
      const note = keyMap[e.key.toLowerCase()];
      if (note && !pressedKeys.has(note)) {
        handleNoteOn(note);
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      const note = keyMap[e.key.toLowerCase()];
      if (note) {
        handleNoteOff(note);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [handleNoteOn, handleNoteOff, keyMap, pressedKeys]);

  const isBlackKey = (note: string) => {
    const noteName = note.slice(0, -1);
    return noteName.includes('#');
  };

  return (
    <div className="piano-container">
      <div className="piano-label">Piano Keyboard</div>
      <div className="piano-keyboard">
        {keys.map((key) => {
          const isBlack = isBlackKey(key);
          const isPressed = pressedKeys.has(key);

          return (
            <button
              key={key}
              className={`piano-key ${isBlack ? 'black-key' : 'white-key'} ${isPressed ? 'pressed' : ''}`}
              onMouseDown={() => handleNoteOn(key)}
              onMouseUp={() => handleNoteOff(key)}
              onMouseLeave={() => {
                if (isPressed) handleNoteOff(key);
              }}
              onTouchStart={(e) => {
                e.preventDefault();
                handleNoteOn(key);
              }}
              onTouchEnd={(e) => {
                e.preventDefault();
                handleNoteOff(key);
              }}
            >
              <span className="key-label">{key}</span>
            </button>
          );
        })}
      </div>
      <div className="piano-help">
        Use keyboard: A-L keys for white keys, W,E,T,Y,U,O,P for black keys
      </div>
    </div>
  );
};

export default Piano;
