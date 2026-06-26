const fs = require('fs');
const path = require('path');

const pathsPath = path.join(__dirname, 'src/components/africa-paths.json');
const data = JSON.parse(fs.readFileSync(pathsPath, 'utf8'));

const targets = [
  { key: 'SEN', name: 'Senegal' },
  { key: 'KEN', name: 'Kenya' },
  { key: 'MLI', name: 'Mali' },
  { key: 'BFA', name: 'Burkina Faso' },
  { key: 'NGA', name: 'Nigeria' },
  { key: 'RWA', name: 'Rwanda' },
  { key: 'GIN', name: 'Guinea' },
  { key: 'GHA', name: 'Ghana' },
  { key: 'ETH', name: 'Ethiopia' }
];

targets.forEach(target => {
  const match = data.paths.find(p => p.name.toLowerCase() === target.name.toLowerCase());
  if (!match) {
    console.log(`No match for ${target.name}`);
    return;
  }

  // Parse path coordinates
  const numbers = match.d.match(/[-+]?[0-9]*\.?[0-9]+/g);
  if (!numbers) {
    console.log(`No coordinates for ${target.name}`);
    return;
  }

  let sumX = 0, sumY = 0, count = 0;
  for (let i = 0; i < numbers.length; i += 2) {
    if (numbers[i] && numbers[i+1]) {
      sumX += parseFloat(numbers[i]);
      sumY += parseFloat(numbers[i+1]);
      count++;
    }
  }

  const cx = sumX / count;
  const cy = sumY / count;
  console.log(`${target.key} (${target.name}): x=${cx.toFixed(1)}, y=${cy.toFixed(1)}`);
});
