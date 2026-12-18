import { useEffect, useRef, useState } from 'react';

type Props = { src: string; poster: string; label: string; className?: string };

/**
 * A muted looping clip that plays while it is on screen and pauses when it scrolls away,
 * so a page full of templates stays light. With reduced motion it waits for a tap.
 */
export function LiveClip({ src, poster, label, className = '' }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [still] = useState(() => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v || still) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {}); else v.pause();
    }, { threshold: 0.35 });
    io.observe(v);
    return () => io.disconnect();
  }, [still]);

  const toggle = () => { const v = ref.current; if (!v) return; if (v.paused) v.play().catch(() => {}); else v.pause(); };

  return (
    <div className={'live ' + className}>
      <video ref={ref} src={src} poster={poster} muted loop playsInline preload="metadata" aria-label={label}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <button className="live-btn" onClick={toggle} aria-label={playing ? `Pause ${label}` : `Play ${label}`}>
        {playing ? <span className="live-dot">Live</span> : <span className="live-play" aria-hidden="true">▶</span>}
      </button>
    </div>
  );
}
