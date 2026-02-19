import path from 'path';
import fs from 'fs';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// Vite plugin to handle RSVP data saving
const rsvpPlugin = () => ({
  name: 'rsvp-api',
  configureServer(server: any) {
    server.middlewares.use('/api/rsvp', async (req: any, res: any) => {
      // Enable CORS
      res.setHeader('Access-Control-Allow-Origin', '*');
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

      if (req.method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
      }

      const dataFile = path.resolve(__dirname, 'rsvp-data.json');

      if (req.method === 'GET') {
        // Return all RSVP data
        const data = fs.existsSync(dataFile)
          ? JSON.parse(fs.readFileSync(dataFile, 'utf-8'))
          : [];
        res.setHeader('Content-Type', 'application/json');
        res.writeHead(200);
        res.end(JSON.stringify(data));
        return;
      }

      if (req.method === 'POST') {
        let body = '';
        req.on('data', (chunk: any) => { body += chunk.toString(); });
        req.on('end', () => {
          try {
            const newEntry = JSON.parse(body);
            newEntry.id = Math.random().toString(36).substr(2, 9);
            newEntry.timestamp = Date.now();

            const existing = fs.existsSync(dataFile)
              ? JSON.parse(fs.readFileSync(dataFile, 'utf-8'))
              : [];
            existing.unshift(newEntry);
            fs.writeFileSync(dataFile, JSON.stringify(existing, null, 2), 'utf-8');

            res.setHeader('Content-Type', 'application/json');
            res.writeHead(200);
            res.end(JSON.stringify({ success: true }));
          } catch (err) {
            res.writeHead(500);
            res.end(JSON.stringify({ success: false, error: 'Parse error' }));
          }
        });
        return;
      }

      if (req.method === 'DELETE') {
        fs.writeFileSync(dataFile, '[]', 'utf-8');
        res.writeHead(200);
        res.end(JSON.stringify({ success: true }));
        return;
      }

      res.writeHead(405);
      res.end('Method not allowed');
    });
  },
});

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  return {
    server: {
      port: 3000,
      host: '0.0.0.0',
    },
    plugins: [react(), rsvpPlugin()],
    define: {
      'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      }
    }
  };
});
