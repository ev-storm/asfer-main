<script setup>
import { onMounted, onUnmounted, ref } from "vue";
import Vector from "vectory-lib";

const canvas = ref(null);

let ctx, w, h, hue, particles, spikeLength, planets, A, B, a, b, tick;

const config = {
  text: "ASFER",
  widthToSpikeLengthRatio: 0.054,
};

const colorConfig = {
  particleOpacity: 0.2,
  baseHue: 350,
  hueRange: 9,
  hueSpeed: 0.04,
  colorSaturation: 100,
};

class Planet {
  constructor(x, y, g) {
    this.pos = new Vector(x, y);
    this.g = g;
  }

  draw() {
    ctx.fillStyle = "#AAA";
    ctx.beginPath();
    ctx.arc(this.pos.x, this.pos.y, 8, 0, Math.PI * 2);
    ctx.fill();
  }
}

class Particle {
  constructor(x, y) {
    this.pos = new Vector(x, y);
    this.vel = new Vector(0, spikeLength);
  }

  move(force) {
    if (force) {
      this.vel.addTo(force);
    }
    if (this.vel.getLength() > spikeLength) {
      this.vel.setLength(spikeLength);
    }
  }

  draw() {
    ctx.beginPath();
    ctx.moveTo(this.pos.x, this.pos.y);
    let p2 = this.pos.add(this.vel);
    ctx.lineTo(p2.x, p2.y);
    ctx.stroke();
  }
}

function setup() {
  tick = 0;
  planets = [];
  let len = Math.round(Math.random() * 3 + 3);
  for (let i = 0; i < len; i++) {
    let p = new Planet(50 + i * 100, 340, i ? 1000 : 4000);
    planets.push(p);
  }
  ctx = canvas.value.getContext("2d");
  window.addEventListener("resize", reset);
  canvas.value.addEventListener("mousemove", mousemove);
  reset();
}

function reset() {
  hue = colorConfig.baseHue;
  w = canvas.value.width = window.innerWidth;
  h = canvas.value.height = window.innerHeight;
  spikeLength = w * config.widthToSpikeLengthRatio;
  A = w / 2.2;
  B = h / 2.2;
  a = Math.round(Math.random() + 2);
  b = Math.round(Math.random() + 2);
  drawText();
}

function mousemove(event) {
  let x = event.clientX;
  let y = event.clientY;
  planets[0].pos.x = x;
  planets[0].pos.y = y;
}

function draw(now) {
  clear();
  requestAnimationFrame(draw);
  updateParticles();
  updatePlanets();
  tick = now / 50;
}

function clear() {
  ctx.clearRect(0, 0, w, h);
}

function drawText() {
  ctx.save();
  let fontSize = w * 0.2;
  ctx.font = "bold " + fontSize + "px Arial, Helvetica, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.lineWidth = 1;
  ctx.strokeStyle = "white";
  ctx.strokeText(config.text, w / 2, h / 2);
  ctx.restore();
  let imageData = ctx.getImageData(0, 0, w, h);

  particles = [];

  for (let x = 0; x < w; x++) {
    for (let y = 0; y < h; y++) {
      let i = (x + w * y) * 4;
      let average =
        (imageData.data[i] +
          imageData.data[i + 1] +
          imageData.data[i + 2] +
          imageData.data[i + 3]) /
        4;
      if (average > 200) {
        let particle = new Particle(x, y);
        particles.push(particle);
      }
    }
  }
  clear();
}

function updatePlanets() {
  let len = planets.length;
  for (let i = 1; i < len; i++) {
    let angle = ((Math.PI * 2) / (len - 1)) * i;
    let x = A * Math.sin((a * tick) / 100 + angle) + w / 2;
    let y = B * Math.sin((b * tick) / 100 + angle) + h / 2;
    let p = planets[i];
    p.pos.x = x;
    p.pos.y = y;
    p.draw();
  }
}

function updateParticles() {
  hue += colorConfig.hueSpeed;
  let hh = Math.sin(hue) * colorConfig.hueRange + colorConfig.baseHue;
  ctx.strokeStyle = `hsla(${hh}, ${colorConfig.colorSaturation}%, 50%, ${colorConfig.particleOpacity})`;
  particles.forEach((p) => {
    planets.forEach((planet) => {
      let d = p.pos.sub(planet.pos);
      let length = d.getLength();
      let g = planet.g / length;
      if (g > 40) {
        g = 40;
      }
      d.setLength(g);
      p.move(d);
    });
    p.draw();
  });
}

// Nuxt3 компоненты лучше инициализировать эффекты во onMounted/onUnmounted
onMounted(() => {
  setup();
  draw(1);
});

onUnmounted(() => {
  window.removeEventListener("resize", reset);
  if (canvas.value) {
    canvas.value.removeEventListener("mousemove", mousemove);
  }
});

// Не забудь про SSR: этот компонент только для клиента (или pages/ с <client-only>)
</script>

<template>
  <canvas ref="canvas"></canvas>
  <h2></h2>
</template>

<style scoped>
body,
html {
  margin: 0;
  background: -webkit-radial-gradient(
    center,
    ellipse cover,
    #111 0%,
    #ffffff 90%
  );
}

canvas {
  display: block;
  cursor: crosshair;
}

h2 {
  position: absolute;
  bottom: 10px;
  width: 100%;
  letter-spacing: 4px;
  text-align: center;
  font-weight: bold;
  font-size: 1em;
  font-family: Arial, Helvetica, sans-serif;
  color: #aaa;
}
</style>
