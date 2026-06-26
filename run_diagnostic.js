const fs = require('fs');
const path = require('path');

const filePath = "C:\\Users\\USER\\.gemini\\antigravity\\brain\\9c391ea3-48c5-43b9-8753-0b223b10f287\\.system_generated\\steps\\428\\content.md";
const html = fs.readFileSync(filePath, 'utf8');

// We will use regex to find each repository item blocks
// In GitHub repositories page, each repo is in an <li itemprop="owns" ...> block
const repoRegex = /<li[^>]*itemprop="owns"[^>]*>([\s\S]*?)<\/li>/g;
let match;
const repos = [];

while ((match = repoRegex.exec(html)) !== null) {
  const block = match[1];
  
  // Extract Name
  const nameMatch = /href="\/Awoutokoffisamson\/([^"]+)"/i.exec(block);
  if (!nameMatch) continue;
  const name = nameMatch[1];
  
  // Extract Description
  const descMatch = /<p[^>]*itemprop="description"[^>]*>([\s\S]*?)<\/p>/.exec(block);
  const desc = descMatch ? descMatch[1].trim() : "No description";
  
  // Extract Language
  const langMatch = /<span[^>]*itemprop="programmingLanguage"[^>]*>([^<]+)<\/span>/.exec(block);
  const lang = langMatch ? langMatch[1].trim() : "Unknown";
  
  // Extract Updated Time
  const timeMatch = /datetime="([^"]+)"/.exec(block);
  const time = timeMatch ? timeMatch[1] : "Unknown date";
  
  repos.push({ name, desc, lang, time });
}

console.log(JSON.stringify(repos, null, 2));
