const fs = require('fs');
const path = require('path');

// Script para copiar temas de PrimeNG a assets/themes
const themesToCopy = [
  'lara-light-blue',
  'lara-dark-blue',
  'vela-blue',
  'vela-green',
  'vela-orange',
  'vela-purple',
  'vela-red',
  'vela-teal',
  'aura-light-blue',
  'aura-light-green',
  'aura-light-orange',
  'aura-light-purple',
  'aura-light-red',
  'aura-light-teal',
  'aura-dark-blue',
  'aura-dark-green',
  'aura-dark-orange',
  'aura-dark-purple',
  'aura-dark-red',
  'aura-dark-teal'
];

const sourceDir = path.join(__dirname, 'node_modules', 'primeng', 'resources', 'themes');
const targetDir = path.join(__dirname, 'src', 'assets', 'themes');

// Crear directorio de destino si no existe
if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

// Función para copiar directorio recursivamente
function copyDir(src, dest) {
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }
  
  const entries = fs.readdirSync(src, { withFileTypes: true });
  
  for (let entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

// Copiar temas
themesToCopy.forEach(theme => {
  const sourcePath = path.join(sourceDir, theme);
  const targetPath = path.join(targetDir, theme);
  
  if (fs.existsSync(sourcePath)) {
    console.log(`Copiando tema: ${theme}`);
    copyDir(sourcePath, targetPath);
  } else {
    console.log(`Tema no encontrado: ${theme}`);
  }
});

console.log('¡Temas copiados exitosamente!');
