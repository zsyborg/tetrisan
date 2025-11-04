import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function renameFilesRecursive(dir) {
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory()) {
      renameFilesRecursive(fullPath);
    } else if (file.endsWith('.js')) {
      const newPath = fullPath.replace(/\.js$/, '.jsx');
      fs.renameSync(fullPath, newPath);
      console.log(`Renamed: ${file} -> ${path.basename(newPath)}`);
    }
  });
}

const srcPath = path.join(__dirname, 'src', 'components');
renameFilesRecursive(srcPath);

console.log('✓ Done!');
