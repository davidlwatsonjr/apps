(() => {
  const canvas = document.querySelector('.snowfall');
  const context = canvas?.getContext('2d');
  if (!context) return;

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  let previousTime = 0;
  let width = 0;
  let height = 0;
  let flakes = [];

  function resize() {
    const bounds = canvas.getBoundingClientRect();
    const density = Math.min(devicePixelRatio || 1, 2);
    width = bounds.width;
    height = bounds.height;
    canvas.width = Math.round(width * density);
    canvas.height = Math.round(height * density);
    context.scale(density, density);
    const count = Math.min(150, Math.ceil(width * height / 6200));
    flakes = Array.from({ length: count }, () => {
      const depth = Math.random();
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        radius: .85 + depth * 2.15,
        fall: 15 + depth * 30,
        drift: 5 + depth * 6,
        opacity: .28 + depth * .5,
        phase: Math.random() * 2 * Math.PI,
      };
    });
  }

  function draw(time) {
    const elapsed = previousTime ? Math.min((time - previousTime) / 1000, .05) : 0;
    previousTime = time;
    context.clearRect(0, 0, width, height);
    for (const flake of flakes) {
      flake.phase += elapsed * .8;
      flake.x += (4 + Math.sin(flake.phase) * flake.drift) * elapsed;
      flake.y += flake.fall * elapsed;
      if (flake.y > height + flake.radius) {
        flake.y = -flake.radius;
        flake.x = Math.random() * width;
      }
      if (flake.x > width + flake.radius) flake.x = -flake.radius;
      if (flake.x < -flake.radius) flake.x = width + flake.radius;

      context.beginPath();
      context.arc(flake.x, flake.y, flake.radius, 0, 2 * Math.PI);
      context.fillStyle = '#fff';
      context.globalAlpha = flake.opacity;
      context.fill();
      context.strokeStyle = '#7989b6';
      context.lineWidth = .65;
      context.stroke();
    }
    frame = requestAnimationFrame(draw);
  }

  function sync() {
    if (!motion.matches && !document.hidden) {
      if (!frame) frame = requestAnimationFrame(draw);
    } else {
      cancelAnimationFrame(frame);
      frame = 0;
      previousTime = 0;
      context.clearRect(0, 0, width, height);
    }
  }

  motion.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  new ResizeObserver(resize).observe(canvas);
  sync();
})();
