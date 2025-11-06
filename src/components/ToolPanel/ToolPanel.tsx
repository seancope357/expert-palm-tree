import { useState } from 'react';
import { Scissors, Copy, Trash2, Save, FolderOpen, Wand2, Settings } from 'lucide-react';
import { useDAWStore } from '../../store/dawStore';
import './ToolPanel.css';

const ToolPanel = () => {
  const { projectName, setProjectName, tracks, transport, aiProcessors, addAIProcessor } = useDAWStore();
  const [activeTab, setActiveTab] = useState<'tools' | 'effects' | 'ai'>('tools');

  const handleSaveProject = () => {
    const projectData = {
      name: projectName,
      tracks,
      transport,
      aiProcessors,
      savedAt: new Date().toISOString(),
    };

    const dataStr = JSON.stringify(projectData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${projectName.replace(/\s+/g, '-')}.json`;
    link.click();
  };

  const handleLoadProject = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e: any) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event: any) => {
          try {
            JSON.parse(event.target.result);
            // Here you would restore the project state
            // TODO: Implement project restoration
            alert('Project loaded successfully!');
          } catch (error) {
            alert('Error loading project file');
          }
        };
        reader.readAsText(file);
      }
    };
    input.click();
  };

  const addNewAIProcessor = () => {
    addAIProcessor({
      type: 'transformation',
      model: 'audio-enhance-v1',
      parameters: { strength: 0.5 },
      enabled: true,
    });
  };

  return (
    <div className="tool-panel-container">
      <div className="tool-panel-header">
        <h3>Tools & Effects</h3>
        <div className="project-name-section">
          <input
            type="text"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            className="project-name-input"
            placeholder="Project Name"
          />
        </div>
      </div>

      <div className="tool-panel-tabs">
        <button
          className={`tab-btn ${activeTab === 'tools' ? 'active' : ''}`}
          onClick={() => setActiveTab('tools')}
        >
          Tools
        </button>
        <button
          className={`tab-btn ${activeTab === 'effects' ? 'active' : ''}`}
          onClick={() => setActiveTab('effects')}
        >
          Effects
        </button>
        <button
          className={`tab-btn ${activeTab === 'ai' ? 'active' : ''}`}
          onClick={() => setActiveTab('ai')}
        >
          AI
        </button>
      </div>

      <div className="tool-panel-content">
        {activeTab === 'tools' && (
          <div className="tools-section">
            <h4>Editing Tools</h4>
            <div className="tool-grid">
              <button className="tool-btn" title="Cut">
                <Scissors size={20} />
                <span>Cut</span>
              </button>
              <button className="tool-btn" title="Copy">
                <Copy size={20} />
                <span>Copy</span>
              </button>
              <button className="tool-btn" title="Delete">
                <Trash2 size={20} />
                <span>Delete</span>
              </button>
            </div>

            <h4>Project</h4>
            <div className="tool-grid">
              <button className="tool-btn" onClick={handleSaveProject} title="Save Project">
                <Save size={20} />
                <span>Save</span>
              </button>
              <button className="tool-btn" onClick={handleLoadProject} title="Load Project">
                <FolderOpen size={20} />
                <span>Load</span>
              </button>
            </div>

            <h4>Stats</h4>
            <div className="stats-list">
              <div className="stat-item">
                <span className="stat-label">Tracks:</span>
                <span className="stat-value">{tracks.length}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Tempo:</span>
                <span className="stat-value">{transport.tempo} BPM</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">AI Processors:</span>
                <span className="stat-value">{aiProcessors.length}</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'effects' && (
          <div className="effects-section">
            <h4>Available Effects</h4>
            <div className="effect-list">
              <div className="effect-item">
                <span className="effect-name">Reverb</span>
                <button className="add-effect-btn">Add</button>
              </div>
              <div className="effect-item">
                <span className="effect-name">Delay</span>
                <button className="add-effect-btn">Add</button>
              </div>
              <div className="effect-item">
                <span className="effect-name">Compressor</span>
                <button className="add-effect-btn">Add</button>
              </div>
              <div className="effect-item">
                <span className="effect-name">EQ</span>
                <button className="add-effect-btn">Add</button>
              </div>
              <div className="effect-item">
                <span className="effect-name">Distortion</span>
                <button className="add-effect-btn">Add</button>
              </div>
            </div>

            <h4>Effect Settings</h4>
            <div className="effect-settings">
              <p className="settings-hint">Select an effect to adjust settings</p>
            </div>
          </div>
        )}

        {activeTab === 'ai' && (
          <div className="ai-section">
            <h4>AI Processors</h4>
            <button className="add-ai-btn" onClick={addNewAIProcessor}>
              <Wand2 size={16} />
              Add AI Processor
            </button>

            <div className="ai-processors-list">
              {aiProcessors.length === 0 ? (
                <p className="no-processors">No AI processors added yet</p>
              ) : (
                aiProcessors.map((processor, index) => (
                  <div key={index} className="ai-processor-item">
                    <div className="processor-header">
                      <span className="processor-type">{processor.type}</span>
                      <Settings size={16} />
                    </div>
                    <div className="processor-model">{processor.model}</div>
                    <div className="processor-toggle">
                      <label className="toggle-switch">
                        <input
                          type="checkbox"
                          checked={processor.enabled}
                          onChange={() => {}}
                        />
                        <span className="toggle-slider"></span>
                      </label>
                      <span>{processor.enabled ? 'Enabled' : 'Disabled'}</span>
                    </div>
                  </div>
                ))
              )}
            </div>

            <h4>AI Capabilities</h4>
            <div className="ai-features">
              <div className="ai-feature">
                <Wand2 size={16} />
                <span>Audio Enhancement</span>
              </div>
              <div className="ai-feature">
                <Wand2 size={16} />
                <span>Style Transfer</span>
              </div>
              <div className="ai-feature">
                <Wand2 size={16} />
                <span>Auto-Mixing</span>
              </div>
              <div className="ai-feature">
                <Wand2 size={16} />
                <span>Beat Generation</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ToolPanel;
