/**
 * SK TAMIM — Animated Engineering Circuit Canvas
 * Real-time hardware PCB circuit traces & traveling electron pulses
 */

class CircuitBackground {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    
    this.width = 0;
    this.height = 0;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    
    this.traces = [];
    this.nodes = [];
    this.pulses = [];
    this.maxPulses = 36;
    
    this.mouse = { x: -1000, y: -1000, active: false };
    this.animId = null;
    this.isRunning = true;

    this.init();
  }

  init() {
    this.resize();
    this.generateCircuitTopology();
    this.setupListeners();
    this.animate();
  }

  setupListeners() {
    window.addEventListener('resize', () => {
      this.resize();
      this.generateCircuitTopology();
    });

    window.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
      this.mouse.active = true;
    });

    window.addEventListener('mouseleave', () => {
      this.mouse.active = false;
    });

    // Pause when page is hidden
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.isRunning = false;
        cancelAnimationFrame(this.animId);
      } else {
        this.isRunning = true;
        this.animate();
      }
    });
  }

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = this.width * this.dpr;
    this.canvas.height = this.height * this.dpr;
    this.ctx.scale(this.dpr, this.dpr);
  }

  generateCircuitTopology() {
    this.traces = [];
    this.nodes = [];
    this.pulses = [];

    const cols = Math.ceil(this.width / 160) + 1;
    const rows = Math.ceil(this.height / 140) + 1;
    const gridSpacingX = this.width / cols;
    const gridSpacingY = this.height / rows;

    // Create PCB solder pads and IC nodes
    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        if (Math.random() > 0.45) {
          const x = i * gridSpacingX + (Math.random() - 0.5) * 40;
          const y = j * gridSpacingY + (Math.random() - 0.5) * 40;
          const isIC = Math.random() > 0.75;
          this.nodes.push({
            x,
            y,
            radius: isIC ? 4.5 : 2.5,
            isIC,
            color: isIC ? '#00f0ff' : '#10b981',
            glow: isIC ? 8 : 4
          });
        }
      }
    }

    // Connect nodes with 45-degree angled PCB bus lines
    for (let i = 0; i < this.nodes.length; i++) {
      const nodeA = this.nodes[i];
      // Find nearest neighbor
      let nearest = null;
      let minDist = 220;

      for (let j = 0; j < this.nodes.length; j++) {
        if (i === j) continue;
        const nodeB = this.nodes[j];
        const dx = nodeB.x - nodeA.x;
        const dy = nodeB.y - nodeA.y;
        const dist = Math.hypot(dx, dy);

        if (dist < minDist && dist > 40) {
          minDist = dist;
          nearest = nodeB;
        }
      }

      if (nearest) {
        // Construct 45-degree elbow path (typical hardware PCB layout)
        const midX = nodeA.x + (nearest.x - nodeA.x) * 0.5;
        const pathPoints = [
          { x: nodeA.x, y: nodeA.y },
          { x: midX, y: nodeA.y },
          { x: midX, y: nearest.y },
          { x: nearest.x, y: nearest.y }
        ];

        this.traces.push({
          from: nodeA,
          to: nearest,
          points: pathPoints,
          color: Math.random() > 0.4 ? 'rgba(0, 240, 255, 0.12)' : 'rgba(16, 185, 129, 0.12)',
          length: Math.abs(midX - nodeA.x) + Math.abs(nearest.y - nodeA.y) + Math.abs(nearest.x - midX)
        });
      }
    }

    // Spawn initial electron pulses
    for (let p = 0; p < this.maxPulses; p++) {
      this.spawnPulse();
    }
  }

  spawnPulse() {
    if (this.traces.length === 0) return;
    const trace = this.traces[Math.floor(Math.random() * this.traces.length)];
    this.pulses.push({
      trace,
      progress: Math.random(),
      speed: 0.003 + Math.random() * 0.004,
      size: 2.2 + Math.random() * 2,
      color: Math.random() > 0.35 ? '#00f0ff' : '#10b981',
      trail: []
    });
  }

  getPointAlongTrace(points, progress) {
    if (points.length < 2) return points[0];
    
    // Calculate segmented lengths
    let totalLen = 0;
    const segLens = [];
    for (let i = 0; i < points.length - 1; i++) {
      const d = Math.hypot(points[i+1].x - points[i].x, points[i+1].y - points[i].y);
      segLens.push(d);
      totalLen += d;
    }

    let targetLen = progress * totalLen;
    let accumulated = 0;

    for (let i = 0; i < segLens.length; i++) {
      if (accumulated + segLens[i] >= targetLen || i === segLens.length - 1) {
        const segProgress = (targetLen - accumulated) / (segLens[i] || 1);
        return {
          x: points[i].x + (points[i+1].x - points[i].x) * segProgress,
          y: points[i].y + (points[i+1].y - points[i].y) * segProgress
        };
      }
      accumulated += segLens[i];
    }

    return points[points.length - 1];
  }

  animate() {
    if (!this.isRunning) return;

    this.ctx.clearRect(0, 0, this.width, this.height);

    // Draw static circuit traces
    this.ctx.lineWidth = 1;
    for (let i = 0; i < this.traces.length; i++) {
      const tr = this.traces[i];
      this.ctx.strokeStyle = tr.color;
      this.ctx.beginPath();
      this.ctx.moveTo(tr.points[0].x, tr.points[0].y);
      for (let p = 1; p < tr.points.length; p++) {
        this.ctx.lineTo(tr.points[p].x, tr.points[p].y);
      }
      this.ctx.stroke();
    }

    // Draw nodes / IC solder pads
    for (let i = 0; i < this.nodes.length; i++) {
      const node = this.nodes[i];
      this.ctx.fillStyle = node.color;
      this.ctx.shadowBlur = node.glow;
      this.ctx.shadowColor = node.color;
      this.ctx.beginPath();
      this.ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
      this.ctx.fill();

      // Outer ring for IC nodes
      if (node.isIC) {
        this.ctx.strokeStyle = 'rgba(0, 240, 255, 0.3)';
        this.ctx.beginPath();
        this.ctx.arc(node.x, node.y, node.radius + 3, 0, Math.PI * 2);
        this.ctx.stroke();
      }
    }
    this.ctx.shadowBlur = 0;

    // Update & draw electron pulses
    for (let i = this.pulses.length - 1; i >= 0; i--) {
      const pulse = this.pulses[i];
      let currentSpeed = pulse.speed;

      // Mouse interaction: speed up near mouse
      if (this.mouse.active) {
        const curPt = this.getPointAlongTrace(pulse.trace.points, pulse.progress);
        const dist = Math.hypot(curPt.x - this.mouse.x, curPt.y - this.mouse.y);
        if (dist < 180) {
          currentSpeed *= 2.2;
        }
      }

      pulse.progress += currentSpeed;
      if (pulse.progress >= 1) {
        // Recycle pulse
        this.pulses.splice(i, 1);
        this.spawnPulse();
        continue;
      }

      const pt = this.getPointAlongTrace(pulse.trace.points, pulse.progress);

      // Draw electron spark head
      this.ctx.fillStyle = pulse.color;
      this.ctx.shadowBlur = 8;
      this.ctx.shadowColor = pulse.color;
      this.ctx.beginPath();
      this.ctx.arc(pt.x, pt.y, pulse.size, 0, Math.PI * 2);
      this.ctx.fill();

      // Core white center for intense glow
      this.ctx.fillStyle = '#ffffff';
      this.ctx.beginPath();
      this.ctx.arc(pt.x, pt.y, pulse.size * 0.5, 0, Math.PI * 2);
      this.ctx.fill();
    }
    this.ctx.shadowBlur = 0;

    this.animId = requestAnimationFrame(() => this.animate());
  }
}

// Auto-instantiate when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  new CircuitBackground('circuit-canvas');
});
