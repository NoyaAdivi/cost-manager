// vite config
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// relative paths, so it works in any folder
export default defineConfig({
    base: './',
    plugins: [react()]
});
