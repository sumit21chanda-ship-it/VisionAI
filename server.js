import express from 'express';
import cors from 'cors';
import 'dotenv/config';

const app = express();
app.use(cors());
app.use(express.json({ limit: '1mb' }));

app.get('/health', (_req, res) => res.json({ ok: true, service: 'visionai-backend' }));

app.post('/api/generate', async (req, res) => {
  const { mode, prompt } = req.body ?? {};
  if (!['text', 'image'].includes(mode) || typeof prompt !== 'string' || !prompt.trim()) {
    return res.status(400).json({ error: 'A valid mode and prompt are required.' });
  }
  return res.status(501).json({
    error: 'Video provider is not configured yet.',
    next: 'Configure a supported provider on the server; never send provider secrets from the app.'
  });
});

const port = Number(process.env.PORT || 8080);
app.listen(port, () => console.log(`VisionAI backend listening on ${port}`));
