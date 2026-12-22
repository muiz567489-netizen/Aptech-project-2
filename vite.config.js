import { defineConfig } from 'vite';
import fs from 'node:fs';
import path from 'node:path';

// Copies the single authoritative root static folders into dist/ on build
// so the project keeps zero duplicate files while remaining compatible with Vite preview.
function copyStaticFolders() {
  const folders = ['css', 'js', 'data', 'assets'];
  return {
    name: 'copy-static-folders',
    closeBundle() {
      const outDir = path.resolve('dist');
      for (const folder of folders) {
        const srcDir = path.resolve(folder);
        const destDir = path.join(outDir, folder);
        if (fs.existsSync(srcDir)) {
          fs.cpSync(srcDir, destDir, { recursive: true, force: true });
        }
      }
    },
  };
}

export default defineConfig({
  publicDir: false,
  plugins: [copyStaticFolders()],
  server: {
    port: 3000,
    host: '0.0.0.0',
  },
});
