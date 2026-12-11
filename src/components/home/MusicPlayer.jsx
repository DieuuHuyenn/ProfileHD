import { useEffect, useRef, useState } from 'react';
import GlassCard from '../common/GlassCard';
import { PLAYLIST } from '../../data/portfolioData';

const SPEED_STEPS = [1, 1.5, 2, 0.5];

function formatTime(seconds) {
  if (!seconds || Number.isNaN(seconds)) return '0:00';
  const min = Math.floor(seconds / 60);
  const sec = Math.floor(seconds % 60);
  return `${min}:${sec < 10 ? `0${sec}` : sec}`;
}

export default function MusicPlayer() {
  const [songIndex, setSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speedIndex, setSpeedIndex] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const audioRef = useRef(null);
  const currentSong = PLAYLIST[songIndex];
  const playbackRate = SPEED_STEPS[speedIndex];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.playbackRate = playbackRate;
    if (isPlaying) {
      audio.play().catch(() => {
        setIsPlaying(false);
      });
    } else {
      audio.pause();
    }
  }, [songIndex, isPlaying, playbackRate]);

  const togglePlay = () => {
    setIsPlaying((prev) => !prev);
  };

  const handleNext = () => {
    setCurrentTime(0);
    setSongIndex((prev) => (prev + 1) % PLAYLIST.length);
  };

  const handlePrev = () => {
    setCurrentTime(0);
    setSongIndex((prev) => (prev - 1 + PLAYLIST.length) % PLAYLIST.length);
  };

  const handleChangeSpeed = () => {
    setSpeedIndex((prev) => (prev + 1) % SPEED_STEPS.length);
  };

  const handleSeek = (e) => {
    const audio = audioRef.current;
    if (!audio || !audio.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const ratio = Math.max(0, Math.min(1, clickX / rect.width));
    audio.currentTime = ratio * audio.duration;
    setCurrentTime(audio.currentTime);
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <GlassCard className="music-player">
      <button
        type="button"
        className="speed-btn"
        onClick={handleChangeSpeed}
        title="Tốc độ phát"
      >
        {playbackRate}x
      </button>

      <div
        className="disk-wrapper"
        onClick={togglePlay}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') togglePlay();
        }}
        aria-label={isPlaying ? 'Tạm dừng nhạc' : 'Phát nhạc'}
      >
        <div
          className={`disk${isPlaying ? ' playing' : ''}`}
          style={{ backgroundImage: `url('${currentSong.cover}')` }}
        />
      </div>

      <div className="music-info">
        <div>
          <div className="song-title">{currentSong.title}</div>
          <div className="artist">{currentSong.artist}</div>
        </div>

        <div
          className="progress-container"
          onClick={handleSeek}
          role="slider"
          aria-label="Tiến độ bài hát"
          aria-valuemin={0}
          aria-valuemax={Math.floor(duration)}
          aria-valuenow={Math.floor(currentTime)}
        >
          <div
            className="progress-bar"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="time-stamps">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      <div className="music-controls">
        <button
          type="button"
          className="control-btn"
          onClick={handlePrev}
          aria-label="Bài trước"
        >
          <i className="fas fa-step-backward" />
        </button>
        <button
          type="button"
          className="control-btn play-btn"
          onClick={togglePlay}
          aria-label={isPlaying ? 'Tạm dừng' : 'Phát'}
        >
          <i className={isPlaying ? 'fas fa-pause' : 'fas fa-play'} />
        </button>
        <button
          type="button"
          className="control-btn"
          onClick={handleNext}
          aria-label="Bài tiếp theo"
        >
          <i className="fas fa-step-forward" />
        </button>
      </div>

      <audio
        ref={audioRef}
        src={currentSong.src}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
        onEnded={handleNext}
      />
    </GlassCard>
  );
}
