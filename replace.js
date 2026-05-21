const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(function(file) {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) { 
      results = results.concat(walk(file));
    } else if (file.endsWith('.tsx')) {
      results.push(file);
    }
  });
  return results;
}

const files = walk('./src');
files.forEach(file => {
  if (file.includes('Button.tsx')) return;
  
  let content = fs.readFileSync(file, 'utf8');
  let original = content;
  
  // Replace white occurrences appropriately
  content = content.replace(/text-white/g, 'text-brand-text');
  content = content.replace(/bg-white/g, 'bg-brand-text');
  content = content.replace(/border-white/g, 'border-brand-text');
  
  if (content !== original) {
    fs.writeFileSync(file, content);
    console.log('Updated', file);
  }
});
