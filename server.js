const express = require('express');
const axios = require('axios');
const app = express();

app.use(express.json());

// Allow all origins
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-UserType, X-SourceID, X-ClientLocalIP, X-ClientPublicIP, X-MACAddress, X-PrivateKey, Accept');
  if (req.method === 'OPTIONS') return res.sendStatus(200);
  next();
});

// Proxy any Angel One API call
app.post('/proxy', async (req, res) => {
  const { url, headers, body } = req.body;
  if (!url || !url.includes('angelbroking.com')) {
    return res.status(400).json({ error: 'Invalid URL' });
  }
  try {
    const response = await axios.post(url, body, { headers });
    res.json(response.data);
  } catch (e) {
    res.status(500).json({ error: e.message, details: e.response?.data });
  }
});

app.get('/health', (req, res) => res.json({ status: 'ok' }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Proxy running on port', PORT));
