/**
 * SK TAMIM — Three.js Interactive 3D Hero Scene
 * Holographic Engineering Core, Orbital Tech Rings & Quantum Particle Swarm
 */

class HeroThreeScene {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas || typeof THREE === 'undefined') return;

    this.container = this.canvas.parentElement;
    this.scene = null;
    this.camera = null;
    this.renderer = null;

    // 3D Objects
    this.coreGroup = null;
    this.outerMesh = null;
    this.innerMesh = null;
    this.ringMesh1 = null;
    this.ringMesh2 = null;
    this.particleCloud = null;
    this.particlePositions = null;
    this.particleCount = 140;

    // Interaction State
    this.mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    this.isDragging = false;
    this.prevMousePos = { x: 0, y: 0 };
    this.shockwaveProgress = 0;
    this.shockwaveActive = false;

    this.clock = new THREE.Clock();
    this.animId = null;
    this.isVisible = true;

    this.init();
  }

  init() {
    const width = this.container.clientWidth || 480;
    const height = this.container.clientHeight || 480;

    // 1. Scene setup
    this.scene = new THREE.Scene();

    // 2. Camera setup
    this.camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    this.camera.position.z = 24;

    // 3. Renderer setup
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    // Reduce complexity on mobile screens
    if (window.innerWidth < 768) {
      this.particleCount = 70;
      this.camera.position.z = 28;
    }

    // 4. Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    this.scene.add(ambientLight);

    const pointLightCyan = new THREE.PointLight(0x00f0ff, 2.5, 50);
    pointLightCyan.position.set(12, 12, 15);
    this.scene.add(pointLightCyan);

    const pointLightEmerald = new THREE.PointLight(0x10b981, 2, 50);
    pointLightEmerald.position.set(-12, -12, 10);
    this.scene.add(pointLightEmerald);

    // 5. Construct 3D Geometry
    this.buildGeometry();

    // 6. Listeners & Optimization
    this.setupListeners();
    this.setupIntersectionObserver();

    // 7. Start Render Loop
    this.animate();
  }

  buildGeometry() {
    this.coreGroup = new THREE.Group();
    this.scene.add(this.coreGroup);

    // 1. Outer Icosahedron Wireframe
    const outerGeo = new THREE.IcosahedronGeometry(7.2, 1);
    const outerMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      wireframe: true,
      transparent: true,
      opacity: 0.28
    });
    this.outerMesh = new THREE.Mesh(outerGeo, outerMat);
    this.coreGroup.add(this.outerMesh);

    // 2. Inner Dodecahedron (Cyber Emerald)
    const innerGeo = new THREE.DodecahedronGeometry(5.4, 0);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      wireframe: true,
      transparent: true,
      opacity: 0.35
    });
    this.innerMesh = new THREE.Mesh(innerGeo, innerMat);
    this.coreGroup.add(this.innerMesh);

    // 3. Orbital Gyro Ring 1 (Electric Cyan)
    const ringGeo1 = new THREE.TorusGeometry(8.5, 0.05, 16, 100);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      transparent: true,
      opacity: 0.5
    });
    this.ringMesh1 = new THREE.Mesh(ringGeo1, ringMat1);
    this.ringMesh1.rotation.x = Math.PI / 3;
    this.coreGroup.add(this.ringMesh1);

    // 4. Orbital Gyro Ring 2 (Electric Violet/Blue)
    const ringGeo2 = new THREE.TorusGeometry(9.2, 0.04, 16, 100);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x6366f1,
      transparent: true,
      opacity: 0.4
    });
    this.ringMesh2 = new THREE.Mesh(ringGeo2, ringMat2);
    this.ringMesh2.rotation.y = Math.PI / 4;
    this.coreGroup.add(this.ringMesh2);

    // 5. Floating Quantum Particle Cloud
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(this.particleCount * 3);
    const basePositions = new Float32Array(this.particleCount * 3);
    const colors = new Float32Array(this.particleCount * 3);

    const cyanColor = new THREE.Color(0x00f0ff);
    const emeraldColor = new THREE.Color(0x10b981);
    const whiteColor = new THREE.Color(0xffffff);

    for (let i = 0; i < this.particleCount; i++) {
      const radius = 6.5 + Math.random() * 4.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      basePositions[i * 3] = x;
      basePositions[i * 3 + 1] = y;
      basePositions[i * 3 + 2] = z;

      // Color distribution
      const pColor = Math.random() > 0.4 ? cyanColor : (Math.random() > 0.3 ? emeraldColor : whiteColor);
      colors[i * 3] = pColor.r;
      colors[i * 3 + 1] = pColor.g;
      colors[i * 3 + 2] = pColor.b;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    this.basePositions = basePositions;

    // Create crisp particle dot texture
    const canvas = document.createElement('canvas');
    canvas.width = 32;
    canvas.height = 32;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.4, 'rgba(0, 240, 255, 0.8)');
    grad.addColorStop(1, 'rgba(0, 240, 255, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(16, 16, 16, 0, Math.PI * 2);
    ctx.fill();

    const particleTexture = new THREE.CanvasTexture(canvas);
    const particleMat = new THREE.PointsMaterial({
      size: 0.55,
      vertexColors: true,
      map: particleTexture,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    this.particleCloud = new THREE.Points(particleGeo, particleMat);
    this.coreGroup.add(this.particleCloud);
  }

  setupListeners() {
    window.addEventListener('resize', () => this.handleResize());

    // Mouse movement parallax
    window.addEventListener('mousemove', (e) => {
      const normX = (e.clientX / window.innerWidth) * 2 - 1;
      const normY = -(e.clientY / window.innerHeight) * 2 + 1;
      this.mouse.targetX = normX * 0.4;
      this.mouse.targetY = normY * 0.4;
    });

    // Touch support for mobile
    let touchStartX = 0;
    let touchStartY = 0;
    this.canvas.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        this.triggerPulse();
      }
    }, { passive: true });

    this.canvas.addEventListener('touchmove', (e) => {
      if (e.touches.length === 1) {
        const deltaX = (e.touches[0].clientX - touchStartX) * 0.005;
        const deltaY = (e.touches[0].clientY - touchStartY) * 0.005;
        this.coreGroup.rotation.y += deltaX;
        this.coreGroup.rotation.x += deltaY;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      }
    }, { passive: true });

    // Interactive Shockwave Click
    this.canvas.addEventListener('click', () => {
      this.triggerPulse();
    });
  }

  triggerPulse() {
    this.shockwaveActive = true;
    this.shockwaveProgress = 0;
  }

  setupIntersectionObserver() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        this.isVisible = entry.isIntersecting;
        if (this.isVisible && !this.animId) {
          this.animate();
        }
      });
    }, { threshold: 0.05 });

    observer.observe(this.canvas);
  }

  handleResize() {
    if (!this.container || !this.renderer || !this.camera) return;
    const width = this.container.clientWidth || 480;
    const height = this.container.clientHeight || 480;

    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  animate() {
    if (!this.isVisible) {
      this.animId = null;
      return;
    }

    const elapsed = this.clock.getElapsedTime();

    // 1. Damped Lerp Rotation toward Mouse Target
    this.mouse.x += (this.mouse.targetX - this.mouse.x) * 0.05;
    this.mouse.y += (this.mouse.targetY - this.mouse.y) * 0.05;

    // 2. Base Idle Rotations
    if (this.coreGroup) {
      this.coreGroup.rotation.y = elapsed * 0.22 + this.mouse.x;
      this.coreGroup.rotation.x = Math.sin(elapsed * 0.3) * 0.15 + this.mouse.y;
    }

    if (this.outerMesh) {
      this.outerMesh.rotation.y = -elapsed * 0.15;
      this.outerMesh.rotation.z = Math.cos(elapsed * 0.25) * 0.1;
    }

    if (this.innerMesh) {
      this.innerMesh.rotation.y = elapsed * 0.3;
      this.innerMesh.rotation.x = elapsed * 0.18;
      const pulseScale = 1 + Math.sin(elapsed * 2.2) * 0.04;
      this.innerMesh.scale.set(pulseScale, pulseScale, pulseScale);
    }

    if (this.ringMesh1) {
      this.ringMesh1.rotation.z = elapsed * 0.4;
      this.ringMesh1.rotation.x = Math.PI / 3 + Math.sin(elapsed * 0.5) * 0.1;
    }

    if (this.ringMesh2) {
      this.ringMesh2.rotation.z = -elapsed * 0.35;
      this.ringMesh2.rotation.y = Math.PI / 4 + Math.cos(elapsed * 0.6) * 0.1;
    }

    // 3. Shockwave & Particle Oscillation
    if (this.particleCloud) {
      const posAttr = this.particleCloud.geometry.attributes.position;
      const positions = posAttr.array;

      if (this.shockwaveActive) {
        this.shockwaveProgress += 0.04;
        if (this.shockwaveProgress > 1) {
          this.shockwaveActive = false;
          this.shockwaveProgress = 0;
        }
      }

      for (let i = 0; i < this.particleCount; i++) {
        const i3 = i * 3;
        const bx = this.basePositions[i3];
        const by = this.basePositions[i3 + 1];
        const bz = this.basePositions[i3 + 2];

        // Harmonic breath
        const wave = Math.sin(elapsed * 1.5 + i) * 0.25;

        // Shockwave displacement
        let shock = 0;
        if (this.shockwaveActive) {
          shock = Math.sin(this.shockwaveProgress * Math.PI) * 1.8;
        }

        const factor = 1 + wave * 0.05 + shock * 0.12;
        positions[i3] = bx * factor;
        positions[i3 + 1] = by * factor;
        positions[i3 + 2] = bz * factor;
      }
      posAttr.needsUpdate = true;
    }

    // Render Scene
    this.renderer.render(this.scene, this.camera);

    this.animId = requestAnimationFrame(() => this.animate());
  }
}

// Auto-instantiate
document.addEventListener('DOMContentLoaded', () => {
  new HeroThreeScene('hero-3d-canvas');
});
