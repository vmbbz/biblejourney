import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
      },
      plugins: [react()],
      define: {
        'process.env.BIBLE_API_KEY': JSON.stringify(env.BIBLE_API_KEY),
        'process.env.ELEVENLABS_KEY': JSON.stringify(env.ELEVENLABS_KEY),
        'process.env.HUGGINGFACE_KEY': JSON.stringify(env.HUGGINGFACE_KEY),
        'process.env.GROQ_KEY': JSON.stringify(env.GROQ_KEY),
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      }
    };
});
