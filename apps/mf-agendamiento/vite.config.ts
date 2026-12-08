import { federation } from '@module-federation/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const shared = Object.fromEntries(
  ['react', 'react/', 'react-dom', 'react-dom/', 'react-router-dom', 'react-redux', 'sonner']
    .map((name) => [name, { singleton: true }]),
);

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'agendamiento',
      dts: false,
      filename: 'remoteEntry.js',
      exposes: { './App': './src/RemoteApp.tsx' },
      shared,
    }),
  ],
  preview: { cors: true },
  build: { target: 'esnext' },
});
