/**
 * SK TAMIM — Project Detailed Modals & Interactive Explanations
 * Dynamic modal popups with architectural breakdowns and live interactive simulations
 */

const projectDetails = {
  skinshield: {
    title: 'SKIN SHIELD',
    badge: 'AI & Healthcare Concept',
    subtitle: 'AI-Powered Skincare Assistance Project Concept',
    github: 'https://github.com/skt430547-ops/skinshield4.git',
    description: `Skin Shield is an intelligent, computer-vision driven dermatological assistance concept aimed at democratizing early skin condition assessment. By combining high-resolution visual analysis with specialized deep learning models, it provides users with accessible, preliminary skin health evaluations and contextual care suggestions.`,
    highlights: [
      { label: 'Neural Vision Pipeline', text: 'Multi-stage convolutional network trained for preliminary skin lesion categorization.' },
      { label: 'Privacy-First Architecture', text: 'On-device feature preprocessing ensuring user medical imagery is handled securely.' },
      { label: 'Care Guidance Engine', text: 'Contextual triage guidance pointing users to professional medical consultation.' }
    ],
    techStack: ['Python', 'Computer Vision', 'Deep Learning', 'PyTorch / TensorFlow', 'OpenCV', 'Healthcare AI'],
    schematic: `
      <div class="modal-schematic-box">
        <h4 class="schematic-title">System Pipeline Architecture</h4>
        <div class="schematic-flow">
          <div class="flow-step">
            <span class="flow-num">01</span>
            <span class="flow-text">Camera Scan / Image Upload</span>
          </div>
          <span class="flow-arrow">➔</span>
          <div class="flow-step">
            <span class="flow-num">02</span>
            <span class="flow-text">ROI Segmentation & Normalization</span>
          </div>
          <span class="flow-arrow">➔</span>
          <div class="flow-step">
            <span class="flow-num">03</span>
            <span class="flow-text">Deep Feature Classification</span>
          </div>
          <span class="flow-arrow">➔</span>
          <div class="flow-step">
            <span class="flow-num">04</span>
            <span class="flow-text">Triage & Recommendation</span>
          </div>
        </div>
      </div>
    `
  },

  eurogrip: {
    title: 'EUROGRIP USTAAD CLUB',
    badge: 'Innovation & Business Pitch',
    subtitle: 'Mechanics Empowerment & Community Engagement Platform',
    github: null,
    description: `Eurogrip Ustaad Club is a comprehensive business and innovation pitch conceptualized to bridge the gap between automotive tier-1 tyre manufacturers and grassroots motorcycle/vehicle mechanics. It leverages digital gamification, skill verification, and direct loyalty mechanics to foster long-term community loyalty.`,
    highlights: [
      { label: 'Grassroots Engagement', text: 'Incentive-based loyalty architecture offering direct rewards for genuine tyre installations.' },
      { label: 'Technical Upskilling', text: 'Digital micro-learning modules covering tire safety standards, balancing, and maintenance.' },
      { label: 'Mechanic Community Hub', text: 'Peer-to-peer knowledge sharing and verified workshop credibility badges.' }
    ],
    techStack: ['Business Strategy', 'Community Ecosystem', 'Loyalty Tech', 'Product Design', 'Field Pitching'],
    schematic: `
      <div class="modal-schematic-box">
        <h4 class="schematic-title">Value Chain Loop</h4>
        <div class="schematic-flow">
          <div class="flow-step">
            <span class="flow-num">A</span>
            <span class="flow-text">Tire Installation Scan</span>
          </div>
          <span class="flow-arrow">➔</span>
          <div class="flow-step">
            <span class="flow-num">B</span>
            <span class="flow-text">Loyalty Points & Rewards</span>
          </div>
          <span class="flow-arrow">➔</span>
          <div class="flow-step">
            <span class="flow-num">C</span>
            <span class="flow-text">Skill Certification Modules</span>
          </div>
          <span class="flow-arrow">➔</span>
          <div class="flow-step">
            <span class="flow-num">D</span>
            <span class="flow-text">Brand Trust & Retention</span>
          </div>
        </div>
      </div>
    `
  },

  drone: {
    title: 'DRONE MAKING',
    badge: 'Hardware & UAV Integration',
    subtitle: 'Practical Exploration in UAV Aerodynamics & Flight Electronics',
    github: null,
    description: `An immersive hands-on engineering exploration into unmanned aerial vehicle (UAV) design, multirotor flight dynamics, brushless motor telemetry, and embedded microcontroller integration. Covers the end-to-end build process from frame geometry selection to PID flight controller tuning.`,
    highlights: [
      { label: 'Flight Controller Electronics', text: 'STM32-based flight controller configuration with integrated IMU (gyro/accelerometer) telemetry.' },
      { label: 'Power Distribution & ESCs', text: '4S LiPo power bus distribution with opto-isolated electronic speed controllers (ESCs) via DShot protocol.' },
      { label: 'Radio Frequency Link', text: '2.4GHz RC receiver binding with fail-safe return-to-home and low-latency command loops.' }
    ],
    techStack: ['Electrical Hardware', 'Embedded Microcontrollers', 'PWM / DShot', 'Aerodynamics', 'Soldering', 'Telemetry Sensors'],
    schematic: `
      <div class="modal-schematic-box">
        <h4 class="schematic-title">Quadcopter Hardware Block Diagram</h4>
        <div class="schematic-flow">
          <div class="flow-step">
            <span class="flow-num">Pwr</span>
            <span class="flow-text">4S LiPo Battery ➔ PDB</span>
          </div>
          <span class="flow-arrow">➔</span>
          <div class="flow-step">
            <span class="flow-num">Ctrl</span>
            <span class="flow-text">Flight Controller (IMU)</span>
          </div>
          <span class="flow-arrow">➔</span>
          <div class="flow-step">
            <span class="flow-num">Drive</span>
            <span class="flow-text">4x ESCs ➔ BLDC Motors</span>
          </div>
          <span class="flow-arrow">➔</span>
          <div class="flow-step">
            <span class="flow-num">RF</span>
            <span class="flow-text">Telemetry & RC Link</span>
          </div>
        </div>
      </div>
    `
  },

  smartpdf: {
    title: 'SMART PDF EDITOR',
    badge: 'IN DEVELOPMENT',
    subtitle: 'Next-Generation In-Browser Document Processing Suite',
    github: null,
    description: `A modern, high-performance web-based document editing suite currently under active development. Engineered to deliver desktop-grade document manipulation inside the browser without requiring heavy installations or compromising document confidentiality.`,
    highlights: [
      { label: 'Planned Features in Progress:', text: 'PDF Upload, Real-Time PDF Preview, In-Place Text Editing, Document Management (Merge/Split/Reorder), PDF Annotation (Highlighter & Freehand Drawing), and a Sleek Modern Editing Interface.' },
      { label: 'Client-Side Processing', text: 'Local document parsing using PDF.js and Canvas APIs to guarantee instantaneous responsiveness.' },
      { label: 'Modular Architecture', text: 'Clean state machine separation between page layout renderers, annotation layers, and file serializers.' }
    ],
    techStack: ['React', 'TypeScript', 'PDF.js', 'Canvas API', 'Tailwind CSS', 'WebAssembly / Rust'],
    schematic: `
      <div class="modal-schematic-box">
        <h4 class="schematic-title">Architecture & Core Feature Suite</h4>
        <div class="pdf-feature-badges">
          <div class="pdf-feat-pill">📄 PDF Upload</div>
          <div class="pdf-feat-pill">🔍 PDF Preview</div>
          <div class="pdf-feat-pill">✏️ Text Editing</div>
          <div class="pdf-feat-pill">🗂️ Document Management</div>
          <div class="pdf-feat-pill">🖊️ PDF Annotation</div>
          <div class="pdf-feat-pill">⚡ Modern Interface</div>
        </div>
      </div>
    `
  }
};

class ProjectModalManager {
  constructor() {
    this.modalBackdrop = document.getElementById('project-modal-backdrop');
    this.modalContainer = document.getElementById('project-modal-content');
    this.closeBtn = document.getElementById('modal-close-btn');

    if (!this.modalBackdrop || !this.modalContainer) return;

    this.init();
  }

  init() {
    // Open triggers
    document.querySelectorAll('[data-project-key]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const key = btn.getAttribute('data-project-key');
        this.open(key);
      });
    });

    // Close on button click
    if (this.closeBtn) {
      this.closeBtn.addEventListener('click', () => this.close());
    }

    // Close on backdrop click
    this.modalBackdrop.addEventListener('click', (e) => {
      if (e.target === this.modalBackdrop) {
        this.close();
      }
    });

    // Close on Escape key
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.modalBackdrop.classList.contains('active')) {
        this.close();
      }
    });
  }

  open(key) {
    const data = projectDetails[key];
    if (!data) return;

    let githubBtnHtml = '';
    if (data.github) {
      githubBtnHtml = `
        <a href="${data.github}" target="_blank" rel="noopener noreferrer" class="btn btn-github">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
          </svg>
          Explore Source on GitHub
        </a>
      `;
    }

    const highlightsHtml = data.highlights.map(h => `
      <div class="modal-highlight-item">
        <span class="highlight-title">${h.label}:</span>
        <span class="highlight-text">${h.text}</span>
      </div>
    `).join('');

    const tagsHtml = data.techStack.map(t => `<span class="tech-tag">${t}</span>`).join('');

    this.modalContainer.innerHTML = `
      <div class="modal-header-section">
        <span class="badge-pill ${key === 'smartpdf' ? 'badge-amber' : 'badge-cyan'}">${data.badge}</span>
        <h2 class="modal-title">${data.title}</h2>
        <p class="modal-subtitle">${data.subtitle}</p>
      </div>

      <div class="modal-body-section">
        <p class="modal-desc-para">${data.description}</p>
        
        ${data.schematic}

        <div class="modal-highlights-list">
          <h4 class="modal-subheading">Engineering Highlights</h4>
          ${highlightsHtml}
        </div>

        <div class="modal-tech-stack">
          <h4 class="modal-subheading">Technologies & Methodologies</h4>
          <div class="project-tags">${tagsHtml}</div>
        </div>
      </div>

      <div class="modal-footer-section">
        ${githubBtnHtml}
        <button class="btn btn-outline" id="modal-inner-close-btn">Close Modal</button>
      </div>
    `;

    document.getElementById('modal-inner-close-btn')?.addEventListener('click', () => this.close());

    this.modalBackdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  close() {
    this.modalBackdrop.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// Auto-instantiate
document.addEventListener('DOMContentLoaded', () => {
  new ProjectModalManager();
});
