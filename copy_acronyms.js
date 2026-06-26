const fs = require('fs');
const path = require('path');

const destDir = path.join(__dirname, 'public', 'acronym');
if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

const images = [
  { src: "C:\\Users\\USER\\.gemini\\antigravity\\brain\\9c391ea3-48c5-43b9-8753-0b223b10f287\\food_1781320732466.png", dest: "food.jpg" },
  { src: "C:\\Users\\USER\\.gemini\\antigravity\\brain\\9c391ea3-48c5-43b9-8753-0b223b10f287\\agriculture_1781320744156.png", dest: "agriculture.jpg" },
  { src: "C:\\Users\\USER\\.gemini\\antigravity\\brain\\9c391ea3-48c5-43b9-8753-0b223b10f287\\yield_1781321163282.png", dest: "yield.jpg" },
  { src: "C:\\Users\\USER\\.gemini\\antigravity\\brain\\9c391ea3-48c5-43b9-8753-0b223b10f287\\access_1781321174948.png", dest: "access.jpg" },
  { src: "C:\\Users\\USER\\.gemini\\antigravity\\brain\\9c391ea3-48c5-43b9-8753-0b223b10f287\\mapping_1781320784884.png", dest: "mapping.jpg" },
  { src: "C:\\Users\\USER\\.gemini\\antigravity\\brain\\9c391ea3-48c5-43b9-8753-0b223b10f287\\action_1781321187754.png", dest: "action.jpg" }
];

images.forEach(img => {
  const destPath = path.join(destDir, img.dest);
  fs.copyFileSync(img.src, destPath);
  console.log(`Copied ${img.dest} successfully!`);
});

console.log("All acronym images have been placed in public/acronym/");
