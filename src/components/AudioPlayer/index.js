import { useCallback, useEffect, useState, useSyncExternalStore } from 'react';

import {
  Player,
  Seek,
  Times,
  Controls,
  PlayButton,
  SkipButton,
  SpeedButton,
} from './styles';

const SKIP_BACK = 15;
const SKIP_FORWARD = 30;
const RATES = [1, 1.25, 1.5, 2];

const pad = (n) => String(n).padStart(2, '0');

const formatTime = (seconds) => {
  if (!Number.isFinite(seconds)) return '--:--';
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  return h ? `${h}:${pad(m)}:${pad(s)}` : `${m}:${pad(s)}`;
};

const spokenTime = (seconds) => {
  if (!Number.isFinite(seconds)) return 'unknown';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m} minutes ${s} seconds`;
};

const seek = (audio, time) => {
  const end = Number.isFinite(audio.duration) ? audio.duration : time;
  audio.currentTime = Math.min(Math.max(time, 0), end);
};

const setPlaybackRate = (audio, rate) => {
  audio.playbackRate = rate;
};

const SkipIcon = ({ seconds, forward }) => (
  <svg viewBox="0 0 24 24" width="36" height="36" aria-hidden="true">
    <path
      transform={forward ? 'matrix(-1 0 0 1 24 0)' : undefined}
      d="M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z"
    />
    <text x="12" y="15.5" textAnchor="middle" fontSize="6.5" fontWeight="bold">
      {seconds}
    </text>
  </svg>
);

const MEDIA_EVENTS = [
  'loadedmetadata',
  'durationchange',
  'timeupdate',
  'seeking',
  'play',
  'pause',
  'ended',
  'ratechange',
];

const AudioPlayer = ({ src, title, artwork }) => {
  // The <audio> element is the source of truth. It may load its metadata
  // before React hydrates, so read its state rather than mirroring events.
  const [audio, setAudio] = useState(null);

  const subscribe = useCallback(
    (onChange) => {
      if (!audio) return () => {};
      MEDIA_EVENTS.forEach((type) => audio.addEventListener(type, onChange));
      return () =>
        MEDIA_EVENTS.forEach((type) =>
          audio.removeEventListener(type, onChange),
        );
    },
    [audio],
  );
  const useMedia = (read, fallback) =>
    useSyncExternalStore(
      subscribe,
      () => (audio ? read(audio) : fallback),
      () => fallback,
    );

  const duration = useMedia((a) => a.duration, NaN);
  const currentTime = useMedia((a) => a.currentTime, 0);
  const isPlaying = useMedia((a) => !a.paused, false);
  const rate = useMedia((a) => a.playbackRate, 1);

  const hasDuration = Number.isFinite(duration) && duration > 0;
  const progress = hasDuration ? (currentTime / duration) * 100 : 0;

  const seekTo = (time) => seek(audio, time);

  const togglePlay = () => {
    if (audio.paused) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  };

  const cycleRate = () => {
    const next = RATES[(RATES.indexOf(rate) + 1) % RATES.length] ?? RATES[0];
    setPlaybackRate(audio, next);
  };

  // iOS doesn't jump to a tapped point on a range input, so do it ourselves.
  const handleSeekPointerDown = (event) => {
    if (event.pointerType !== 'touch' || !hasDuration) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const ratio = (event.clientX - rect.left) / rect.width;
    seekTo(Math.min(Math.max(ratio, 0), 1) * duration);
  };

  // Lock-screen, notification and headphone controls on phones.
  useEffect(() => {
    if (!audio || !('mediaSession' in navigator)) return undefined;

    const { mediaSession } = navigator;

    mediaSession.metadata = new window.MediaMetadata({
      title: `${title}'s story`,
      artist: 'We Are Still Here',
      artwork: artwork ? [{ src: artwork }] : [],
    });

    const handlers = {
      play: () => audio.play().catch(() => {}),
      pause: () => audio.pause(),
      seekbackward: (details) =>
        seek(audio, audio.currentTime - (details.seekOffset || SKIP_BACK)),
      seekforward: (details) =>
        seek(audio, audio.currentTime + (details.seekOffset || SKIP_FORWARD)),
      seekto: (details) => seek(audio, details.seekTime),
    };

    const setHandlers = (useHandlers) =>
      Object.entries(handlers).forEach(([action, handler]) => {
        try {
          mediaSession.setActionHandler(action, useHandlers ? handler : null);
        } catch {
          // Not every browser supports every action.
        }
      });

    setHandlers(true);
    return () => setHandlers(false);
  }, [audio, title, artwork]);

  return (
    <Player role="group" aria-label={`${title}'s interview`}>
      {/* Audio-only: the full transcript on the page is the text alternative. */}
      {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
      <audio ref={setAudio} src={src} preload="metadata" />
      <Seek
        type="range"
        min={0}
        max={hasDuration ? duration : 0}
        step={1}
        value={currentTime}
        disabled={!hasDuration}
        onChange={(e) => seekTo(Number(e.target.value))}
        onPointerDown={handleSeekPointerDown}
        aria-label="Position in recording"
        aria-valuetext={`${spokenTime(currentTime)} of ${spokenTime(duration)}`}
        style={{ '--progress': `${progress}%` }}
      />
      <Times aria-hidden="true">
        <span>{formatTime(currentTime)}</span>
        <span>{formatTime(duration)}</span>
      </Times>
      <Controls>
        <div />
        <div className="main">
          <SkipButton
            type="button"
            onClick={() => seekTo(currentTime - SKIP_BACK)}
            aria-label={`Back ${SKIP_BACK} seconds`}
          >
            <SkipIcon seconds={SKIP_BACK} />
          </SkipButton>
          <PlayButton
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            <svg viewBox="0 0 24 24" width="32" height="32" aria-hidden="true">
              <path
                d={
                  isPlaying
                    ? 'M6 19h4V5H6v14zm8-14v14h4V5h-4z'
                    : 'M8 5v14l11-7z'
                }
              />
            </svg>
          </PlayButton>
          <SkipButton
            type="button"
            onClick={() => seekTo(currentTime + SKIP_FORWARD)}
            aria-label={`Forward ${SKIP_FORWARD} seconds`}
          >
            <SkipIcon seconds={SKIP_FORWARD} forward />
          </SkipButton>
        </div>
        <SpeedButton
          type="button"
          onClick={cycleRate}
          aria-label={`Playback speed ${rate} times. Change speed`}
        >
          {rate}&times;
        </SpeedButton>
      </Controls>
    </Player>
  );
};

export default AudioPlayer;
