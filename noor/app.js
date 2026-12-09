(() => {
  const coin = document.getElementById("coinBtn");
  const coinHint = document.getElementById("coinHint");
  const breakBtn = document.getElementById("breakLoop");
  const loop = document.querySelector(".loop");
  const needle = document.getElementById("needle");
  const range = document.getElementById("compassRange");
  const readout = document.getElementById("compassReadout");
  const nav = document.querySelector(".nav");
  const canvas = document.getElementById("dust");
  const ctx = canvas.getContext("2d");

  let flips = 0;

  coin.addEventListener("click", () => {
    coin.classList.toggle("flipped");
    flips += 1;
    if (flips === 1) {
      coinHint.textContent = "Same weight. Same alloy. Different story.";
    } else if (flips === 2) {
      coinHint.textContent = "The edge was never split — only the names were.";
    } else {
      coinHint.textContent = "Fear names one face ‘enemy’. Clarity sees one coin.";
    }
  });

  breakBtn.addEventListener("click", () => {
    loop.classList.add("broken");
    breakBtn.textContent = "The loop remembers — you choose whether to feed it";
    breakBtn.disabled = true;
  });

  const compassCopy = (v) => {
    if (v < 25) {
      return "Too far west — acceptance without testing becomes blindness.";
    }
    if (v < 45) {
      return "Soft listening. Add a little more of the god in your head.";
    }
    if (v < 70) {
      return "Balanced: hear the message, then test it with your own light.";
    }
    if (v < 88) {
      return "True north for this map — listen <em>and</em> test.";
    }
    return "Logic alone without listening can miss the mend that was sent.";
  };

  const setNeedle = (v) => {
    // Map 0..100 → -70deg .. +70deg (west blindness → east clarity bias)
    const angle = -70 + (v / 100) * 140;
    needle.style.transform = `rotate(${angle}deg)`;
    readout.innerHTML = compassCopy(v);
  };

  range.addEventListener("input", (e) => setNeedle(Number(e.target.value)));
  setNeedle(Number(range.value));

  const panels = document.querySelectorAll(".panel");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          if (entry.target.querySelector(".loop")) {
            entry.target.querySelector(".loop").classList.add("in");
          }
        }
      });
    },
    { threshold: 0.18 }
  );
  panels.forEach((p) => io.observe(p));

  window.addEventListener(
    "scroll",
    () => {
      nav.classList.toggle("scrolled", window.scrollY > 24);
    },
    { passive: true }
  );

  // Dust particles — quiet atmosphere
  const particles = [];
  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener("resize", resize);

  for (let i = 0; i < 48; i += 1) {
    particles.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 1.6 + 0.3,
      a: Math.random() * 0.35 + 0.05,
      vx: (Math.random() - 0.5) * 0.15,
      vy: Math.random() * -0.2 - 0.05,
    });
  }

  const tick = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.y < -4) p.y = canvas.height + 4;
      if (p.x < -4) p.x = canvas.width + 4;
      if (p.x > canvas.width + 4) p.x = -4;
      ctx.beginPath();
      ctx.fillStyle = `rgba(232, 213, 168, ${p.a})`;
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    });
    requestAnimationFrame(tick);
  };

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    tick();
  }
})();
