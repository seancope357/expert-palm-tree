# DAW Station - Modern Web Audio Workstation

A comprehensive Digital Audio Workstation (DAW) built with React, TypeScript, and Web Audio API. Features a node-based architecture, AI integration capabilities, and professional audio tools.

![DAW Station](https://img.shields.io/badge/DAW-Station-blue)
![React](https://img.shields.io/badge/React-19.1-61dafb)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6)
![Tone.js](https://img.shields.io/badge/Tone.js-15.1-green)

## Features

### 🎹 Instruments
- **Piano Keyboard**: 2-octave playable piano with keyboard mapping
  - Mouse/touch support
  - Keyboard shortcuts (A-L for white keys, W,E,T,Y,U,O,P for black keys)
  - Real-time synthesis with Tone.js

- **Programmable Drum Pad**: 3x5 grid (15 pads)
  - Customizable colors
  - Editable labels
  - MIDI note assignment
  - Touch and mouse support

### 🔄 Looper Station
- Record audio loops in real-time
- Multi-loop playback
- Individual loop controls (play, stop, volume)
- Easy-to-use interface for live performance

### 🎚️ Track Management
- Unlimited audio tracks
- Volume and pan controls per track
- Mute and solo functionality
- Color-coded tracks
- Clip-based timeline view

### 🎛️ Transport Controls
- Play, pause, stop, and record
- Adjustable tempo (20-300 BPM)
- Time signature support
- Metronome toggle
- Real-time position display

### 🔗 Node-Based Audio Routing
- Visual node editor powered by React Flow
- Connect instruments, effects, and processors
- Real-time audio routing visualization
- Multiple node types:
  - Audio Input/Output
  - Instruments (Piano, Drums)
  - Effects (Reverb, Delay, EQ, Compression)
  - AI Processors
  - Mixer

### 🤖 AI Integration Framework
- Multiple AI processor types:
  - Audio Enhancement
  - Style Transfer
  - Auto-Mixing
  - Beat Generation
- Pluggable AI model architecture
- Enable/disable processors on the fly

### 🎨 Effects & Tools
- **Available Effects**:
  - Reverb
  - Delay
  - Compressor
  - EQ (3-band)
  - Distortion

- **Editing Tools**:
  - Cut, Copy, Delete
  - Project Save/Load (JSON format)
  - Track statistics

### 🎯 Professional Features
- State management with Zustand
- Web Audio API integration via Tone.js
- Real-time audio processing
- Responsive design
- Dark theme optimized for studio use

## Technology Stack

- **Frontend**: React 19.1 with TypeScript
- **Audio Engine**: Tone.js 15.1
- **Node Editor**: React Flow 11.11
- **State Management**: Zustand 5.0
- **Icons**: Lucide React
- **Build Tool**: Vite 7.1
- **Styling**: CSS Modules

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd expert-palm-tree
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Usage

### Piano Keyboard
- **Mouse**: Click on keys to play notes
- **Keyboard**: Use A-L for white keys, W,E,T,Y,U,O,P for black keys
- Keys light up when pressed

### Drum Pad
- Click pads to trigger sounds
- Customize pad colors using the color picker
- Edit labels by typing in the input field below each pad

### Looper
1. Click "Record" to start recording
2. Click "Stop Recording" when done
3. Use individual loop controls or "Play All"/"Stop All"
4. Adjust volume with the slider
5. Delete loops you no longer need

### Tracks
1. Click "Add Track" to create a new track
2. Adjust volume and pan for each track
3. Use mute/solo for mixing
4. Click on a track to select it
5. Delete tracks when not needed

### Transport
- Play/Pause: Start or pause playback
- Stop: Stop and return to beginning
- Record: Enable recording mode
- Tempo: Adjust BPM (20-300)
- Metronome: Toggle click track

### Node Editor
- Switch to "Node Editor" view
- Drag nodes to reposition
- Click and drag from output to input to create connections
- Use minimap for navigation
- Zoom and pan with mouse

### AI Processors
1. Navigate to Tools & Effects → AI tab
2. Click "Add AI Processor"
3. Toggle processors on/off
4. Configure processor settings

### Save/Load Projects
1. Go to Tools & Effects → Tools tab
2. Click "Save" to download project as JSON
3. Click "Load" to restore a saved project

## Project Structure

```
src/
├── components/
│   ├── Piano/          # Piano keyboard component
│   ├── DrumPad/        # Drum pad interface
│   ├── Looper/         # Looper station
│   ├── Timeline/       # Track timeline view
│   ├── Transport/      # Transport controls
│   ├── NodeEditor/     # Node-based routing
│   └── ToolPanel/      # Tools and effects panel
├── engine/
│   └── AudioEngine.ts  # Web Audio wrapper
├── store/
│   └── dawStore.ts     # Zustand state management
├── types/
│   └── index.ts        # TypeScript type definitions
├── App.tsx             # Main application
└── main.tsx           # Entry point
```

## Architecture

### Audio Engine
The `AudioEngine` class wraps Tone.js and provides:
- Singleton pattern for global audio context
- Track management
- Instrument creation and control
- Effects processing
- Transport controls
- Recording capabilities

### State Management
Zustand provides centralized state for:
- Tracks and clips
- Transport state
- Looper state
- Drum pad configuration
- Node connections
- AI processors
- Project settings

### Node System
React Flow enables visual audio routing:
- Drag-and-drop interface
- Real-time connection updates
- Type-safe node definitions
- Minimap navigation

## Browser Compatibility

- Chrome 80+ (recommended)
- Firefox 75+
- Safari 14+
- Edge 80+

**Note**: Web Audio API features may vary by browser. Chrome provides the best experience.

## Performance Considerations

- Audio processing runs on a separate thread
- State updates are optimized with Zustand
- Large projects may benefit from:
  - Reducing simultaneous tracks
  - Limiting active effects
  - Disabling unused AI processors

## Future Enhancements

- [ ] MIDI device support
- [ ] Audio file import/export
- [ ] More effects (Chorus, Phaser, Flanger)
- [ ] VST plugin support
- [ ] Automation lanes
- [ ] Multiple project tabs
- [ ] Cloud save/sync
- [ ] Collaborative editing
- [ ] Mobile app version

## Contributing

Contributions are welcome! Please follow these guidelines:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Acknowledgments

- [Tone.js](https://tonejs.github.io/) for the audio synthesis library
- [React Flow](https://reactflow.dev/) for the node editor
- [Lucide](https://lucide.dev/) for the icon set
- [Zustand](https://github.com/pmndrs/zustand) for state management

## Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Check existing documentation
- Review the code examples

---

Built with ❤️ using modern web technologies
