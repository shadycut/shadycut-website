// Plays muted looping clips only while they are on screen (and never for reduced-motion users).
(() => {
  const clips = document.querySelectorAll('video[data-autoplay-in-view]');
  if (!clips.length) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    clips.forEach((clip) => { clip.controls = true; });
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const clip = entry.target;
      if (entry.isIntersecting) {
        if (clip.preload === 'none') clip.preload = 'metadata';
        clip.play().catch(() => {});
      } else {
        clip.pause();
      }
    });
  }, { threshold: 0.35 });
  clips.forEach((clip) => io.observe(clip));
})();
