const fs = require('fs');
const path = require('path');

function replaceInFile(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    // regex to match "/filename.ext" or "/folder/filename.ext"
    const regex = /(["'`])\/([^"'`]+\.(png|jpg|jpeg|svg|webp))\1/g;
    let newContent = content.replace(regex, (match, quote, p2) => {
        if (p2.startsWith('images/')) return match;
        let newP2 = p2;
        if (newP2.startsWith('acronym/')) newP2 = newP2.replace('acronym/', '');
        if (newP2.startsWith('team/')) newP2 = newP2.replace('team/', '');
        return `${quote}/images/${newP2}${quote}`;
    });
    
    const regexUrl = /url\(['"]?\/([^'"\)]+\.(png|jpg|jpeg|svg|webp))['"]?\)/g;
    newContent = newContent.replace(regexUrl, (match, p1) => {
        if (p1.startsWith('images/')) return match;
        let newP1 = p1;
        if (newP1.startsWith('acronym/')) newP1 = newP1.replace('acronym/', '');
        if (newP1.startsWith('team/')) newP1 = newP1.replace('team/', '');
        return `url('/images/${newP1}')`;
    });

    if (content !== newContent) {
        fs.writeFileSync(filePath, newContent);
        console.log('Updated ' + filePath);
    }
}

function walk(dir) {
    if (!fs.existsSync(dir)) return;
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            walk(fullPath);
        } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts') || fullPath.endsWith('.js') || fullPath.endsWith('.css')) {
            replaceInFile(fullPath);
        }
    }
}

walk('./src');
walk('./app');
