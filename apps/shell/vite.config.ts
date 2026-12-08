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
      name: 'shell',
      dts: false,
      remotes: {
        agendamiento: { type: 'module', name: 'agendamiento', entry: 'http://127.0.0.1:4174/remoteEntry.js' },
        citas: { type: 'module', name: 'citas', entry: 'http://127.0.0.1:4175/remoteEntry.js' },
      },
      shared,
    }),
  ],
  build: { target: 'esnext' },
});
