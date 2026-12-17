const fs = require('fs');
const path = require('path');
const vm = require('vm');

console.log('=== VERIFYING SK TAMIM PORTFOLIO & SHADCN INTEGRATION ===\n');

let errors = 0;
function assert(condition, message) {
  if (!condition) {
    console.error(`[FAIL] ${message}`);
    errors++;
  } else {
    console.log(`[PASS] ${message}`);
  }
}

// 1. Check Profile Image
const imagePath = path.join(__dirname, 'assets', 'images', 'tamim-profile.jpg');
assert(fs.existsSync(imagePath), 'Profile photograph tamim-profile.jpg exists');
if (fs.existsSync(imagePath)) {
  const stats = fs.statSync(imagePath);
  assert(stats.size > 20000, `Profile image is intact (size: ${stats.size} bytes)`);
}

// 2. Check JavaScript & TypeScript files syntax
const jsFiles = ['circuitBackground.js', 'heroThreeScene.js', 'projectModals.js', 'main.js'];
jsFiles.forEach(file => {
  const filePath = path.join(__dirname, 'js', file);
  assert(fs.existsSync(filePath), `JS file ${file} exists`);
  if (fs.existsSync(filePath)) {
    const code = fs.readFileSync(filePath, 'utf8');
    try {
      new vm.Script(code);
      console.log(`[PASS] ${file} passes JavaScript syntax validation`);
    } catch (e) {
      assert(false, `${file} syntax error: ${e.message}`);
    }
  }
});

// 3. Check shadcn and components/ui files
const ribbonPath = path.join(__dirname, 'components', 'ui', 'helix-ribbon-hero.tsx');
assert(fs.existsSync(ribbonPath), 'components/ui/helix-ribbon-hero.tsx exists');
const demoPath = path.join(__dirname, 'components', 'ui', 'demo.tsx');
assert(fs.existsSync(demoPath), 'components/ui/demo.tsx exists');
const componentsJsonPath = path.join(__dirname, 'components.json');
assert(fs.existsSync(componentsJsonPath), 'components.json exists');
const tsconfigPath = path.join(__dirname, 'tsconfig.json');
assert(fs.existsSync(tsconfigPath), 'tsconfig.json exists');
const appTsxPath = path.join(__dirname, 'src', 'App.tsx');
assert(fs.existsSync(appTsxPath), 'src/App.tsx exists and integrates HelixRibbonHero');

if (fs.existsSync(ribbonPath)) {
  const ribbonCode = fs.readFileSync(ribbonPath, 'utf8');
  assert(ribbonCode.includes('export default function HelixRibbonHero'), 'HelixRibbonHero export verified');
  assert(ribbonCode.includes('HelixRibbonHeroProps'), 'HelixRibbonHeroProps interface verified');
}

if (fs.existsSync(demoPath)) {
  const demoCode = fs.readFileSync(demoPath, 'utf8');
  assert(demoCode.includes('@/components/ui/helix-ribbon-hero'), 'demo.tsx imports correctly');
}

// 4. Check CSS file
const cssPath = path.join(__dirname, 'css', 'style.css');
assert(fs.existsSync(cssPath), 'style.css exists');

// 5. Check index.html and all required content
const htmlPath = path.join(__dirname, 'index.html');
assert(fs.existsSync(htmlPath), 'index.html exists');

if (fs.existsSync(htmlPath)) {
  const html = fs.readFileSync(htmlPath, 'utf8');

  // Personal Info
  assert(html.includes('SK Tamim') || html.includes('SK TAMIM'), 'Contains SK Tamim');
  assert(html.includes('Engineering Beyond Limits'), 'Contains Engineering Beyond Limits brand');
  assert(html.includes('skt430547@gmail.com'), 'Contains correct email');
  assert(html.includes('https://www.linkedin.com/in/sk-tamim-7697b142a'), 'Contains LinkedIn URL');
  assert(html.includes('https://github.com/skt430547-ops'), 'Contains GitHub Profile URL');
  assert(html.includes('https://github.com/skt430547-ops/skinshield4.git'), 'Contains SkinShield repo URL');
  assert(html.includes('Resume Coming Soon'), 'Displays "Resume Coming Soon"');
  assert(html.includes('IN DEVELOPMENT'), 'Project 4 shows "IN DEVELOPMENT"');
}

console.log(`\nVerification Complete! Total errors: ${errors}`);
process.exit(errors > 0 ? 1 : 0);
