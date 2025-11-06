import { useState } from 'react';
import Transport from './components/Transport/Transport';
import Timeline from './components/Timeline/Timeline';
import Piano from './components/Piano/Piano';
import DrumPad from './components/DrumPad/DrumPad';
import Looper from './components/Looper/Looper';
import NodeEditor from './components/NodeEditor/NodeEditor';
import ToolPanel from './components/ToolPanel/ToolPanel';
import { Music } from 'lucide-react';
import './App.css';

function App() {
  const [view, setView] = useState<'instruments' | 'nodes'>('instruments');

  return (
    <div className="app">
      <header className="app-header">
        <div className="app-title">
          <Music size={28} />
          <h1>DAW Station</h1>
          <span className="app-subtitle">Modern Web Audio Workstation</span>
        </div>
        <div className="view-switcher">
          <button
            className={`view-btn ${view === 'instruments' ? 'active' : ''}`}
            onClick={() => setView('instruments')}
          >
            Instruments
          </button>
          <button
            className={`view-btn ${view === 'nodes' ? 'active' : ''}`}
            onClick={() => setView('nodes')}
          >
            Node Editor
          </button>
        </div>
      </header>

      <div className="app-layout">
        <div className="main-content">
          {/* Transport Controls */}
          <Transport />

          {/* Timeline at the top */}
          <Timeline />

          {/* Main View */}
          {view === 'instruments' ? (
            <div className="instruments-view">
              <div className="instruments-grid">
                <Piano octaves={2} startOctave={3} />
                <DrumPad />
                <Looper />
              </div>
            </div>
          ) : (
            <NodeEditor />
          )}
        </div>

        {/* Tool Panel on the right */}
        <aside className="sidebar-right">
          <ToolPanel />
        </aside>
      </div>
    </div>
  );
}

export default App;
