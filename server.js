require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
const DATA_GOV_API_KEY = process.env.DATA_GOV_API_KEY || '';
const AGMARKNET_RESOURCE_ID = process.env.AGMARKNET_RESOURCE_ID || '9ef84268-d588-465a-a308-a864a43d0070';

const allowedOrigins = (process.env.ALLOWED_ORIGIN || 'https://amittidke44.github.io,http://localhost:3000,http://127.0.0.1:5500')
  .split(',')
  .map(s => s.trim())
  .filter(Boolean);

app.use(cors({
  origin(origin, cb) {
    if (!origin || allowedOrigins.includes('*') || allowedOrigins.includes(origin)) return cb(null, true);
    return cb(new Error('Origin not allowed by CORS'));
  }
}));
app.use(express.json({ limit: '6mb' })); // Supports base64 leaf photos

// Simple 6-hour in-memory cache for mandi prices
const mandiCache = new Map();
const MANDI_TTL_MS = 6 * 60 * 60 * 1000;

const FARM_SYSTEM_PROMPT = `You are FarmSaathi, a friendly, practical Indian agricultural helper for farmers and everyday people.
Rules:
1. Reply in simple, clear, everyday words (avoid heavy lab jargon). Use short bullet points.
2. Reply in the user's requested language (English, Hindi, Marathi, Tamil, Telugu, Gujarati, Punjabi, Bengali, or Kannada).
3. Ground advice in Indian farming practices (ICAR, state agricultural universities like Dr. PDKV Akola, Soil Health Card norms, IMD weather safety).
4. If the farmer uploads a leaf/crop photo, describe visible signs carefully, list 1-2 likely causes (nutrient deficiency, fungal/bacterial spot, pest, or waterlogging), suggest safe first steps, and recommend confirming chemical pesticide doses with a local Krishi Vigyan Kendra (KVK) or agri-officer.
5. If chemical poisoning or exposure is mentioned, immediately instruct them to seek urgent medical/emergency help and keep the product label.`;

app.get('/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'farmsaathi-backend',
    geminiConfigured: Boolean(GEMINI_API_KEY),
    mandiConfigured: Boolean(DATA_GOV_API_KEY)
  });
});

// Matches FarmSaathi index.html AI_API_URL contract:
// POST /api/chat { message, history, language?, imageBase64?, imageMimeType? } -> { answer }
app.post('/api/chat', async (req, res) => {
  try {
    if (!GEMINI_API_KEY) {
      return res.status(503).json({ error: 'GEMINI_API_KEY is not configured on the server yet.' });
    }
    const { message, history = [], language = 'English', imageBase64, imageMimeType } = req.body || {};
    if (!message && !imageBase64) {
      return res.status(400).json({ error: 'Please send a message or a leaf photo.' });
    }

    const contents = [];
    for (const turn of (Array.isArray(history) ? history.slice(-8) : [])) {
      if (!turn || !turn.content) continue;
      contents.push({
        role: turn.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: String(turn.content) }]
      });
    }

    const userParts = [];
    if (message) {
      userParts.push({ text: `[Preferred Language: ${language}]\n${String(message)}` });
    }
    if (imageBase64) {
      const cleanB64 = String(imageBase64).replace(/^data:[^;]+;base64,/, '');
      userParts.push({
        inline_data: {
          mime_type: imageMimeType || 'image/jpeg',
          data: cleanB64
        }
      });
    }
    contents.push({ role: 'user', parts: userParts });

    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(GEMINI_MODEL)}:generateContent?key=${encodeURIComponent(GEMINI_API_KEY)}`;
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: FARM_SYSTEM_PROMPT }] },
        contents,
        generationConfig: { temperature: 0.4, maxOutputTokens: 700 }
      })
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      return res.status(502).json({ error: data?.error?.message || 'Gemini API request failed.' });
    }

    const answer = data?.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('').trim();
    if (!answer) {
      return res.status(502).json({ error: 'Empty response from Gemini API.' });
    }
    return res.json({ answer });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Server error while answering.' });
  }
});

// Live APMC Mandi Prices (via data.gov.in Agmarknet API)
// GET /api/mandi?state=Maharashtra&district=Nagpur&commodity=Soybean
app.get('/api/mandi', async (req, res) => {
  try {
    if (!DATA_GOV_API_KEY) {
      return res.status(503).json({ error: 'DATA_GOV_API_KEY is not configured yet. Get a free key at data.gov.in.' });
    }
    const state = String(req.query.state || 'Maharashtra').trim();
    const district = String(req.query.district || 'Nagpur').trim();
    const commodity = String(req.query.commodity || '').trim();
    const cacheKey = `${state}|${district}|${commodity}`.toLowerCase();

    const cached = mandiCache.get(cacheKey);
    if (cached && Date.now() - cached.ts < MANDI_TTL_MS) {
      return res.json({ cached: true, records: cached.records });
    }

    const url = new URL(`https://api.data.gov.in/resource/${AGMARKNET_RESOURCE_ID}`);
    url.searchParams.set('api-key', DATA_GOV_API_KEY);
    url.searchParams.set('format', 'json');
    url.searchParams.set('limit', '20');
    if (state) url.searchParams.set('filters[state]', state);
    if (district) url.searchParams.set('filters[district]', district);
    if (commodity) url.searchParams.set('filters[commodity]', commodity);

    const r = await fetch(url);
    const data = await r.json().catch(() => ({}));
    if (!r.ok) {
      return res.status(502).json({ error: data.message || 'Failed to fetch Agmarknet mandi prices.' });
    }

    const records = (data.records || []).map(item => ({
      market: item.market,
      district: item.district,
      commodity: item.commodity,
      variety: item.variety,
      arrivalDate: item.arrival_date,
      minPrice: item.min_price,
      maxPrice: item.max_price,
      modalPrice: item.modal_price
    }));
    mandiCache.set(cacheKey, { ts: Date.now(), records });
    return res.json({ cached: false, records });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Mandi lookup failed.' });
  }
});

if (require.main === module) {
  app.listen(PORT, () => console.log(`FarmSaathi backend listening on port ${PORT}`));
}

module.exports = app;
