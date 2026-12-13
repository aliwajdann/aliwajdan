import {
  BufferGeometry, Float32BufferAttribute, LineSegments, OrthographicCamera,
  Scene, ShaderMaterial, WebGLRenderer,
} from "three";

const lineCount = 40;
const pointsPerLine = 96;
const radius = .95;
const minorRadius = .3375;

function makeRingGeometry() {
  const vertices: number[] = [];
  const depth = Math.sqrt(radius ** 2 - minorRadius ** 2);

  for (let line = 0; line < lineCount; line++) {
    const rotation = line * Math.PI / lineCount;
    const cosRotation = Math.cos(rotation);
    const sinRotation = Math.sin(rotation);

    const point = (step: number) => {
      const angle = step * 2 * Math.PI / pointsPerLine;
      const x = radius * Math.cos(angle);
      const sine = Math.sin(angle);
      const y = minorRadius * sine;
      vertices.push(x * cosRotation - y * sinRotation, x * sinRotation + y * cosRotation, depth * sine);
    };

    for (let step = 0; step < pointsPerLine; step++) {
      point(step);
      point(step + 1);
    }
  }

  return new BufferGeometry().setAttribute("position", new Float32BufferAttribute(vertices, 3));
}

export function mountHeroRing(stage: HTMLElement) {
  const host = stage.querySelector("[data-ring-canvas]");
  if (!host) return;

  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
  } catch {
    return;
  }

  const scene = new Scene();
  const camera = new OrthographicCamera(-1, 1, 1, -1, .1, 10);
  camera.position.z = 3;
  const geometry = makeRingGeometry();
  const material = new ShaderMaterial({
    vertexShader: `
      varying float gradientPosition;
      void main() {
        vec4 positionOnScreen = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        gradientPosition = .50 - .25 * positionOnScreen.y + .25 * positionOnScreen.x;
        gl_Position = positionOnScreen;
      }
    `,
    fragmentShader: `
      varying float gradientPosition;
      void main() {
        vec3 orange = vec3(1.0, .353, .122);
        vec3 lavender = vec3(.725, .651, 1.0);
        vec3 mint = vec3(.208, .878, .761);
        float amount = clamp(gradientPosition, 0.0, 1.0);
        vec3 shade = amount < .5
          ? mix(orange, lavender, amount * 2.0)
          : mix(lavender, mint, (amount - .5) * 2.0);
        gl_FragColor = vec4(shade, 1.0);
      }
    `,
  });
  const ring = new LineSegments(geometry, material);
  scene.add(ring);
  host.appendChild(renderer.domElement);

  let visible = false;
  let contextLost = false;
  let frame = 0;
  let lastTime = 0;
  let elapsed = 0;
  const frameInterval = 1000 / 30;

  function draw() {
    renderer.render(scene, camera);
  }

  function resize() {
    if (!visible || contextLost || !stage.clientWidth) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(stage.clientWidth, stage.clientHeight, false);
    draw();
    stage.setAttribute("data-rendering", "");
  }

  function animate(now: number) {
    frame = requestAnimationFrame(animate);
    const delta = lastTime ? now - lastTime : frameInterval;
    if (delta < frameInterval - 1) return;

    elapsed += Math.min(delta, 100);
    lastTime = now;
    ring.rotation.set(
      Math.sin(elapsed / 6200) * .14,
      Math.sin(elapsed / 8400) * .12,
      elapsed / 60000 * 2 * Math.PI,
    );
    draw();
  }

  function updatePlayback() {
    cancelAnimationFrame(frame);
    lastTime = 0;
    if (visible && !document.hidden && !contextLost) frame = requestAnimationFrame(animate);
  }

  function onContextLost() {
    contextLost = true;
    updatePlayback();
    stage.removeAttribute("data-rendering");
  }

  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) resize();
    updatePlayback();
  });
  const size = new ResizeObserver(resize);
  visibility.observe(stage);
  size.observe(stage);
  document.addEventListener("visibilitychange", updatePlayback);
  renderer.domElement.addEventListener("webglcontextlost", onContextLost);

  return () => {
    cancelAnimationFrame(frame);
    visibility.disconnect();
    size.disconnect();
    document.removeEventListener("visibilitychange", updatePlayback);
    renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
    stage.removeAttribute("data-rendering");
    renderer.domElement.remove();
    geometry.dispose();
    material.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
  };
}
