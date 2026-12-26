'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import { readSoundPreference } from '@/lib/sound-preference';
import { publicPath } from '@/lib/public-path';

// The reference's moving portion is 120 frames at 30 fps, tiled in 12 columns.
// startup.mp3 contains a 3s lead-in so playback can be authorized on frame one.
const columns = 12;
const fps = 30;
const frames = 120;
const size = 160;
const duration = (frames * 1000) / fps;
const sessionKey = 'manav-booted-v2';

export function BootScreen() {
  const [visible, setVisible] = useState(true);
  const [blocked, setBlocked] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const sound = useRef<HTMLAudioElement | null>(null);
  const start = useRef(0);
  const started = useRef(false);

  function play() {
    const audio = sound.current;
    if (!audio) return;
    // A late gesture should still hear the entire chime.
    audio.currentTime = Math.min(
      3,
      Math.max(0, (performance.now() - start.current) / 1000),
    );
    void audio
      .play()
      .then(() => setBlocked(false))
      .catch((error) => {
        if (error.name === 'NotAllowedError' && sound.current === audio)
          setBlocked(true);
      });
  }

  useLayoutEffect(() => {
    if (!visible) return;
    const muted = !readSoundPreference();
    let seen = false;
    try {
      seen = !started.current && sessionStorage.getItem(sessionKey) === 'yes';
      sessionStorage.setItem(sessionKey, 'yes');
    } catch {
      /* Private browsing can disable storage. */
    }
    if (seen || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(false);
      return;
    }
    started.current = true;
    const ctx = canvas.current?.getContext('2d');
    if (!ctx) {
      setVisible(false);
      return;
    }
    const desktop = document.querySelector<HTMLElement>('.aero-desktop');
    if (desktop) desktop.inert = true;
    const sheet = new Image();
    const audio = muted ? null : new Audio(publicPath('/aero/startup.mp3'));
    sound.current = audio;
    // The chime can still be playing when the desktop's mute button appears.
    const mute = () => audio?.pause();
    const release = () => window.removeEventListener('manav:mute', mute);
    if (audio) {
      window.addEventListener('manav:mute', mute, { once: true });
      audio.addEventListener('ended', release, { once: true });
      audio.addEventListener('error', release, { once: true });
    }
    let finished = false;
    let animation = 0;
    let last = -1;

    function dismiss() {
      if (finished) return;
      finished = true;
      setVisible(false);
    }
    function skip(e: KeyboardEvent) {
      if (e.metaKey || e.altKey || e.ctrlKey || e.key === 'Tab') return;
      if (e.key.toLowerCase() === 'm' && audio?.paused) {
        e.preventDefault();
        play();
        return;
      }
      if (
        e.target instanceof HTMLButtonElement &&
        e.target.classList.contains('boot-sound') &&
        (e.key === 'Enter' || e.key === ' ')
      )
        return;
      e.preventDefault();
      dismiss();
    }
    window.addEventListener('keydown', skip, true);
    // Never strand a visitor on a black screen if an asset stalls.
    let timeout = window.setTimeout(dismiss, duration);
    sheet.onerror = dismiss;
    sheet.onload = () => {
      if (finished) return;
      clearTimeout(timeout);
      start.current = performance.now();
      timeout = window.setTimeout(dismiss, duration);
      if (audio) play();
      function draw(now: number) {
        const frame = Math.min(
          frames - 1,
          Math.floor((Math.max(0, now - start.current) * fps) / 1000),
        );
        if (frame !== last) {
          ctx!.drawImage(
            sheet,
            (frame % columns) * size,
            Math.floor(frame / columns) * size,
            size,
            size,
            0,
            0,
            size,
            size,
          );
          last = frame;
        }
        if (frame < frames - 1) animation = requestAnimationFrame(draw);
      }
      draw(start.current);
    };
    sheet.src = publicPath('/aero/boot.webp');
    return () => {
      finished = true;
      clearTimeout(timeout);
      cancelAnimationFrame(animation);
      window.removeEventListener('keydown', skip, true);
      if (desktop) desktop.inert = false;
      // Let the chime decay over the desktop, but cancel an unplayed cue on skip.
      if (audio && (audio.paused || audio.currentTime < 3)) {
        audio.pause();
        release();
      }
      sound.current = null;
    };
  }, [visible]);

  if (!visible) return null;
  return (
    <>
      <button
        type="button"
        className="boot"
        aria-label="Starting ManavOS. Click or press a key to skip."
        onClick={() => setVisible(false)}
      >
        <canvas
          className="boot-art"
          ref={canvas}
          width={size}
          height={size}
          aria-hidden="true"
        />
        <span className="boot-label">Starting ManavOS</span>
        <span className="boot-credit">© Microsoft Corporation</span>
      </button>
      {blocked && (
        <button
          type="button"
          className="boot-sound"
          onClick={play}
          title="Play startup sound (M)"
        >
          <img src={publicPath('/win7/shell/volume-muted.webp')} alt="" />
          Play startup sound
        </button>
      )}
    </>
  );
}
