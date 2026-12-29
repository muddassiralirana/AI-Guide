(() => {
  const sound = document.querySelector('#sound');
  const track = new Audio('assets/relax.wav');
  track.loop = true;
  track.preload = 'auto';
  track.volume = 0;
  let wanted = false;
  let fade = 0;

  function paint() {
    const playing = wanted;
    sound.setAttribute('aria-pressed', String(playing));
    sound.setAttribute('aria-label', playing ? 'Turn sound off' : 'Turn sound on');
    sound.querySelector('span').textContent = playing ? 'Sound off' : 'Sound on';
  }

  function fadeTo(target, done) {
    cancelAnimationFrame(fade);
    const start = track.volume;
    const t0 = performance.now();
    const dur = 650;
    const step = now => {
      const k = Math.min(1, (now - t0) / dur);
      track.volume = start + (target - start) * k;
      if (k < 1) fade = requestAnimationFrame(step);
      else done?.();
    };
    fade = requestAnimationFrame(step);
  }

  sound.onclick = async () => {
    if (!wanted) {
      wanted = true;
      paint();
      try {
        await track.play();
        if (!wanted) {
          track.pause();
          track.volume = 0;
          paint();
          return;
        }
        fadeTo(0.78);
      } catch {
        wanted = false;
        track.pause();
        track.volume = 0;
      }
      paint();
      return;
    }
    wanted = false;
    paint();
    fadeTo(0, () => {
      if (!wanted) track.pause();
      paint();
    });
  };

  track.addEventListener('play', paint);
  track.addEventListener('pause', paint);
  paint();

  window.worldAudio = p => {
    window.__chapter = Math.round(p || 0);
  };
})();
