import { Plus, Volume2, VolumeX, Headphones, Trash2 } from 'lucide-react';
import { useDAWStore } from '../../store/dawStore';
import type { Track } from '../../types';
import AudioEngine from '../../engine/AudioEngine';
import './Timeline.css';

const Timeline = () => {
  const { tracks, addTrack, updateTrack, deleteTrack, selectedTrackId, setSelectedTrack } = useDAWStore();

  const createNewTrack = () => {
    const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];
    const newTrack: Track = {
      id: `track-${Date.now()}`,
      name: `Track ${tracks.length + 1}`,
      type: 'audio',
      clips: [],
      volume: 0.8,
      pan: 0,
      muted: false,
      solo: false,
      effects: [],
      color: colors[tracks.length % colors.length],
    };

    addTrack(newTrack);
    AudioEngine.createTrack(newTrack.id);
  };

  const handleVolumeChange = (trackId: string, volume: number) => {
    updateTrack(trackId, { volume });
    AudioEngine.setTrackVolume(trackId, volume);
  };

  const handlePanChange = (trackId: string, pan: number) => {
    updateTrack(trackId, { pan });
    AudioEngine.setTrackPan(trackId, pan);
  };

  const toggleMute = (trackId: string, currentMuted: boolean) => {
    updateTrack(trackId, { muted: !currentMuted });
    AudioEngine.setTrackMute(trackId, !currentMuted);
  };

  const toggleSolo = (trackId: string, currentSolo: boolean) => {
    updateTrack(trackId, { solo: !currentSolo });
    AudioEngine.setTrackSolo(trackId, !currentSolo);
  };

  const handleDeleteTrack = (trackId: string) => {
    deleteTrack(trackId);
    AudioEngine.deleteTrack(trackId);
    if (selectedTrackId === trackId) {
      setSelectedTrack(undefined);
    }
  };

  const handleNameChange = (trackId: string, name: string) => {
    updateTrack(trackId, { name });
  };

  return (
    <div className="timeline-container">
      <div className="timeline-header">
        <h2>Tracks</h2>
        <button className="add-track-btn" onClick={createNewTrack}>
          <Plus size={18} />
          Add Track
        </button>
      </div>

      <div className="tracks-list">
        {tracks.length === 0 ? (
          <div className="no-tracks">
            <p>No tracks yet</p>
            <p className="no-tracks-hint">Click "Add Track" to get started</p>
          </div>
        ) : (
          tracks.map((track) => (
            <div
              key={track.id}
              className={`track-item ${selectedTrackId === track.id ? 'selected' : ''}`}
              onClick={() => setSelectedTrack(track.id)}
            >
              <div className="track-color" style={{ backgroundColor: track.color }}></div>

              <div className="track-info">
                <input
                  type="text"
                  value={track.name}
                  onChange={(e) => handleNameChange(track.id, e.target.value)}
                  className="track-name-input"
                  onClick={(e) => e.stopPropagation()}
                />
                <span className="track-type">{track.type}</span>
              </div>

              <div className="track-controls">
                <button
                  className={`track-btn ${track.muted ? 'active' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleMute(track.id, track.muted);
                  }}
                  title="Mute"
                >
                  {track.muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                </button>

                <button
                  className={`track-btn ${track.solo ? 'active' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleSolo(track.id, track.solo);
                  }}
                  title="Solo"
                >
                  <Headphones size={16} />
                </button>

                <div className="track-volume" onClick={(e) => e.stopPropagation()}>
                  <label>Vol</label>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={track.volume}
                    onChange={(e) => handleVolumeChange(track.id, parseFloat(e.target.value))}
                    className="volume-slider"
                  />
                  <span className="volume-value">{Math.round(track.volume * 100)}</span>
                </div>

                <div className="track-pan" onClick={(e) => e.stopPropagation()}>
                  <label>Pan</label>
                  <input
                    type="range"
                    min="-1"
                    max="1"
                    step="0.01"
                    value={track.pan}
                    onChange={(e) => handlePanChange(track.id, parseFloat(e.target.value))}
                    className="pan-slider"
                  />
                  <span className="pan-value">
                    {track.pan === 0 ? 'C' : track.pan < 0 ? `L${Math.abs(Math.round(track.pan * 100))}` : `R${Math.round(track.pan * 100)}`}
                  </span>
                </div>

                <button
                  className="track-btn delete-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteTrack(track.id);
                  }}
                  title="Delete Track"
                >
                  <Trash2 size={16} />
                </button>
              </div>

              <div className="track-timeline">
                {track.clips.length === 0 ? (
                  <div className="no-clips">No clips</div>
                ) : (
                  track.clips.map((clip) => (
                    <div
                      key={clip.id}
                      className="clip"
                      style={{
                        left: `${(clip.startTime / 60) * 100}%`,
                        width: `${(clip.duration / 60) * 100}%`,
                        backgroundColor: track.color,
                      }}
                    >
                      {clip.name}
                    </div>
                  ))
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Timeline;
