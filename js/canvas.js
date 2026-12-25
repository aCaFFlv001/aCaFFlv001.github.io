const palette = ["#f6c36a", "#ff9974", "#ffe9b8", "#d7e5f5", "#e3a3a7"];

export function createEffects(canvas, panorama) {
  const context = canvas.getContext("2d");
  if (!context) return { celebrate() {} };

  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let width = 1;
  let height = 1;
  let artTop = 0;
  let artHeight = 1;
  let frame = 0;
  let last = 0;
  let elapsed = 0;
  let celebration = null;
  let sparks = [];
  let smoke = [];
  let nextPuff = 0;
  const stars = Array.from({ length: 74 }, () => ({
    x: Math.random(), y: Math.random() * .45, radius: .35 + Math.random() * 1.05,
    phase: Math.random() * Math.PI * 2
  }));
  const snow = Array.from({ length: 110 }, () => ({
    x: Math.random(), y: Math.random(), radius: .55 + Math.random() * 1.6,
    speed: 8 + Math.random() * 24, phase: Math.random() * Math.PI * 2
  }));

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const art = panorama.getBoundingClientRect();
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    artTop = art.top - rect.top;
    artHeight = art.height;
    const ratio = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    if (reduced.matches) draw(0);
  }

  function dot(x, y, radius) {
    context.beginPath();
    context.arc(x, y, radius, 0, Math.PI * 2);
    context.fill();
  }

  function drawWeather(dt) {
    context.fillStyle = "#e8f0f6";
    for (const star of stars) {
      context.globalAlpha = .28 + .19 * Math.sin(star.phase + elapsed * .9);
      dot(star.x * width, star.y * height, star.radius);
    }
    const snowCount = width < 620 ? 60 : snow.length;
    for (let i = 0; i < snowCount; i++) {
      const flake = snow[i];
      const wind = Math.sin(flake.phase + elapsed * .76);
      flake.x = (flake.x + dt * (wind * 10 - 4) / width + 1) % 1;
      flake.y = (flake.y + dt * flake.speed / height) % 1;
      context.globalAlpha = .16 + flake.radius * .21;
      dot(flake.x * width, flake.y * height, flake.radius);
    }
  }

  function drawSmoke(dt) {
    if (dt && elapsed >= nextPuff) {
      nextPuff = elapsed + .42;
      smoke.push({ age: 0, phase: Math.random() * 3 });
    }
    smoke = smoke.filter(puff => puff.age < 5.8);
    for (const puff of smoke) {
      puff.age += dt;
      context.globalAlpha = Math.sin(Math.PI * Math.min(puff.age / 5.8, 1)) * .29;
      const x = width * .286 + puff.age * (6 + 2 * Math.sin(puff.phase + puff.age));
      const y = artTop + artHeight * .388 - puff.age * 11;
      const radius = 4 + puff.age * 3;
      const mist = context.createRadialGradient(x, y, 0, x, y, radius);
      mist.addColorStop(0, "#d1dce5a6");
      mist.addColorStop(1, "#d1dce500");
      context.fillStyle = mist;
      dot(x, y, radius);
    }
  }

  function burst(x, y, color) {
    const scale = Math.min(width / 620, 1);
    for (let i = 0; i < 62; i++) {
      const angle = i * Math.PI * 2 / 62 + Math.random() * .08;
      const speed = (40 + Math.random() * 111) * scale;
      sparks.push({
        x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
        age: 0, life: .8 + Math.random() * 1.1, color: i % 4 === 0 ? "#fff2d3" : color
      });
    }
  }

  function drawFireworks(dt) {
    if (celebration) {
      celebration.time += dt;
      for (const launch of celebration.launches) {
        const age = celebration.time - launch.delay;
        if (age < 0 || launch.done) continue;
        const x = width * launch.x;
        const end = artTop + artHeight * launch.y;
        if (age < .62) {
          const y = end + artHeight * .39 * (1 - age / .62) ** 1.3;
          context.globalAlpha = .9;
          context.fillStyle = launch.color;
          dot(x, y, 2);
          context.globalAlpha = .38;
          dot(x, y + 6, 1.2);
        } else {
          launch.done = true;
          burst(x, end, launch.color);
        }
      }
      if (celebration.launches.every(launch => launch.done)) celebration = null;
    }
    sparks = sparks.filter(spark => spark.age < spark.life);
    context.lineWidth = 1.2;
    for (const spark of sparks) {
      spark.age += dt;
      const x = spark.x;
      const y = spark.y;
      spark.vy += 41 * dt;
      spark.vx *= Math.exp(-dt * .72);
      spark.x += spark.vx * dt;
      spark.y += spark.vy * dt;
      context.globalAlpha = Math.max(0, 1 - spark.age / spark.life) ** 1.4;
      context.strokeStyle = spark.color;
      context.beginPath();
      context.moveTo(x - spark.vx * .032, y - spark.vy * .032);
      context.lineTo(spark.x, spark.y);
      context.stroke();
    }
  }

  function draw(dt) {
    context.clearRect(0, 0, width, height);
    drawWeather(dt);
    if (!reduced.matches) {
      drawSmoke(dt);
      drawFireworks(dt);
    }
    context.globalAlpha = 1;
  }

  function animate(now) {
    const dt = last ? Math.min((now - last) / 1000, .05) : 0;
    last = now;
    elapsed += dt;
    draw(dt);
    frame = requestAnimationFrame(animate);
  }

  function updateMotion() {
    cancelAnimationFrame(frame);
    last = 0;
    if (reduced.matches) {
      celebration = null;
      smoke = [];
      sparks = [];
      draw(0);
    } else {
      frame = requestAnimationFrame(animate);
    }
  }

  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  observer.observe(panorama);
  reduced.addEventListener("change", updateMotion);
  resize();
  updateMotion();

  return {
    celebrate() {
      if (reduced.matches) return;
      const locations = [[.23, .25], [.76, .17], [.41, .15], [.63, .28], [.85, .34], [.30, .36], [.54, .18]];
      celebration = {
        time: 0,
        launches: locations.map(([x, y], i) => ({ x, y, delay: i * .34, color: palette[i % palette.length] }))
      };
    }
  };
}
