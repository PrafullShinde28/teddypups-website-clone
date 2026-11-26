import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';

const real = fs.realpathSync(process.cwd());
if (process.cwd() !== real) {
  process.chdir(real);
}

export default defineConfig({
  root: real,
  plugins: [react()],
  server: {
    port: 3000,
    host: '0.0.0.0',
    allowedHosts: ['terminal.local']
  }
});
