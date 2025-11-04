const fs = require('fs');
const path = require('path');

function renameFilesRecursive(dir) {
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory()) {
      renameFilesRecursive(fullPath);
    } else if (file.endsWith('.js') && file !== 'rename-to-jsx.js') {
      const newPath = fullPath.replace(/\.js$/, '.jsx');
      fs.renameSync(fullPath, newPath);
      console.log(`Renamed: ${fullPath} -> ${newPath}`);
    }
  });
}

const srcPath = path.join(__dirname, 'src', 'components');
renameFilesRecursive(srcPath);

console.log('Done!');
