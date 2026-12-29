'use client';

import { useEffect, useRef, useState } from 'react';
import { BASE } from '@/lib/site';

/** Vídeo sem som que toca só enquanto está visível. Não arranca sozinho com movimento reduzido. */
export function Film({ src, poster, label, play, pause, className = '' }: { src: string; poster: string; label: string; play: string; pause: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current!;
    video.defaultMuted = true;
    video.muted = true;
    stopped.current = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const tryPlay = () => {
      if (!stopped.current) video.play().catch(() => {});
    };
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) video.pause();
      else tryPlay();
    }, { threshold: 0.15 });
    io.observe(video);
    video.addEventListener('canplay', tryPlay);
    tryPlay();
    return () => {
      io.disconnect();
      video.removeEventListener('canplay', tryPlay);
    };
  }, []);

  const toggle = () => {
    const video = ref.current!;
    stopped.current = !video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <figure className={`photo film ${className}`.trim()}>
      <div className="frame" data-rv="">
        <video ref={ref} src={BASE + src} poster={BASE + poster} width={640} height={364} autoPlay muted loop playsInline preload="auto" aria-label={label} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
        <button type="button" onClick={toggle} aria-label={playing ? pause : play}>
          <svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path d={playing ? 'M8 5v14M16 5v14' : 'M7 4l12 8-12 8z'} /></svg>
        </button>
      </div>
    </figure>
  );
}
