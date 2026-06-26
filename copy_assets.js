const fs = require('fs');
const path = require('path');

const srcSat = "C:\\Users\\USER\\.gemini\\antigravity\\brain\\9c391ea3-48c5-43b9-8753-0b223b10f287\\fayama_hero_satellite_1781320030655.png";
const srcExp = "C:\\Users\\USER\\.gemini\\antigravity\\brain\\9c391ea3-48c5-43b9-8753-0b223b10f287\\fayama_hero_experts_1781319932816.png";

const destSat = path.join(__dirname, 'public', 'fayama_hero_satellite.png');
const destExp = path.join(__dirname, 'public', 'fayama_hero_experts.png');

fs.copyFileSync(srcSat, destSat);
fs.copyFileSync(srcExp, destExp);

console.log("Successfully copied hero assets!");
