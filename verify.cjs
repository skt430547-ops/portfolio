const fs = require('fs');
const path = require('path');
const vm = require('vm');

console.log('=== VERIFYING SK TAMIM PORTFOLIO (ELIAS HERO + REACT/TS/TAILWIND) ===\n');

let errors = 0;
function assert(condition, message) {
  if (!condition) {
    console.error(`[FAIL] ${message}`);
    errors++;
  } else {
    console.log(`[PASS] ${message}`);
  }
}

// 1. Check Portrait Assets
['tamim-cutout.png', 'tamim-cutout-hero.png', 'tamim-portrait.jpg', 'tamim-poster.jpg', 'tamim-profile.jpg'].forEach(img => {
  const pubImg = path.join(__dirname, 'public', 'assets', 'images', img);
  const assetImg = path.join(__dirname, 'assets', 'images', img);
  assert(fs.existsSync(pubImg), `Public image ${img} exists`);
  assert(fs.existsSync(assetImg), `Asset image ${img} exists`);
  if (fs.existsSync(pubImg)) {
    assert(fs.statSync(pubImg).size > 20000, `Public image ${img} is non-empty (${fs.statSync(pubImg).size} bytes)`);
  }
});

// 2. Check Legacy Files Preserved
const legacyHtml = path.join(__dirname, 'legacy-threejs-portfolio.html');
assert(fs.existsSync(legacyHtml), 'Legacy HTML portfolio preserved at legacy-threejs-portfolio.html');
['circuitBackground.js', 'heroThreeScene.js', 'projectModals.js', 'main.js'].forEach(file => {
  const filePath = path.join(__dirname, 'js', file);
  assert(fs.existsSync(filePath), `Legacy JS ${file} preserved`);
  if (fs.existsSync(filePath)) {
    try {
      new vm.Script(fs.readFileSync(filePath, 'utf8'));
      console.log(`[PASS] ${file} passes JS syntax check`);
    } catch (e) {
      assert(false, `${file} syntax error: ${e.message}`);
    }
  }
});

// 3. Check Vite / React / Tailwind / shadcn Entry & Structure
const indexHtml = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
assert(indexHtml.includes('<div id="root"></div>'), 'index.html mounts React #root');
assert(indexHtml.includes('/src/main.tsx'), 'index.html loads /src/main.tsx');

const requiredFiles = [
  'components.json',
  'tsconfig.json',
  'vite.config.ts',
  'src/index.css',
  'src/main.tsx',
  'src/App.tsx',
  'src/data/portfolio.ts',
  'src/components/ui/elias-author-hero.tsx',
  'components/ui/elias-author-hero.tsx',
  'src/components/ui/demo.tsx',
  'components/ui/demo.tsx',
  'src/components/ui/badge.tsx',
  'src/components/ui/section-header.tsx',
  'src/components/portfolio/AboutSection.tsx',
  'src/components/portfolio/SkillsSection.tsx',
  'src/components/portfolio/ProjectsSection.tsx',
  'src/components/portfolio/EducationSection.tsx',
  'src/components/portfolio/ExperienceSection.tsx',
  'src/components/portfolio/ContactSection.tsx',
  'src/components/portfolio/Footer.tsx',
];

requiredFiles.forEach(relPath => {
  assert(fs.existsSync(path.join(__dirname, relPath)), `${relPath} exists`);
});

// 4. Verify SK Tamim Content & Accuracy
const portfolioData = fs.readFileSync(path.join(__dirname, 'src/data/portfolio.ts'), 'utf8');
assert(portfolioData.includes('SK Tamim'), 'Contains SK Tamim');
assert(portfolioData.includes('Electrical Engineering Student'), 'Contains Electrical Engineering Student role');
assert(portfolioData.includes('Exploring Engineering, Programming and Innovation.'), 'Contains requested tagline');
assert(portfolioData.includes('skt430547@gmail.com'), 'Contains email');
assert(portfolioData.includes('https://www.linkedin.com/in/sk-tamim-7697b142a/'), 'Contains LinkedIn URL');
assert(portfolioData.includes('https://github.com/skt-tamim-ops'), 'Contains GitHub URL');
assert(portfolioData.includes('Dear Future,'), 'Contains "Dear Future," greeting');
assert(portfolioData.includes('Smart Water Level Monitoring System'), 'Contains Smart Water Level Monitoring System');
assert(portfolioData.includes('Arduino Robotics Project'), 'Contains Arduino Robotics Project');
assert(portfolioData.includes('Python Programming Projects'), 'Contains Python Programming Projects');
assert(portfolioData.includes('Skin Shield Application'), 'Contains Skin Shield Application');

['C', 'Python', 'HTML', 'CSS', 'JavaScript', 'Arduino', 'Basic Electronics', 'Electrical Engineering'].forEach(skill => {
  assert(portfolioData.includes(`name: '${skill}'`), `Skill "${skill}" present`);
});

assert(portfolioData.includes("stage: 'completed'") && portfolioData.includes("stage: 'learning'"), 'Distinguishes completed skills vs currently learning');

console.log(`\nVerification Complete! Total errors: ${errors}`);
process.exit(errors > 0 ? 1 : 0);
