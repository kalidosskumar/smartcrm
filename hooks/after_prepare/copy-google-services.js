#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const rootDir = process.cwd();
const srcFile = path.join(rootDir, 'google-services.json');
const destDir = path.join(rootDir, 'platforms', 'android', 'app');
const destFile = path.join(destDir, 'google-services.json');

if (fs.existsSync(srcFile)) {
  try {
    fs.copyFileSync(srcFile, destFile);
    console.log('✅ google-services.json copied successfully to Android app folder.');
  } catch (err) {
    console.error('❌ Error copying google-services.json:', err);
  }
} else {
  console.warn('⚠️ google-services.json not found in project root.');
}
