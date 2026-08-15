const express = require('express');
const path = require('path');
const morgan = require('morgan');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();
const PORT = process.env.PORT || 3000;
const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:8080';

app.use(morgan('combined'));

// Proxy API requests to backend Go service
app.use(
  ['/api', '/health'],
  createProxyMiddleware({
    target: BACKEND_URL,
    changeOrigin: true,
    logLevel: 'info',
    onError: (err, req, res) => {
      console.error('Proxy Error:', err.message);
      res.status(502).json({
        error: 'Backend gateway unreachable',
        backendUrl: BACKEND_URL,
        message: err.message,
      });
    },
  })
);

// Serve static frontend assets
app.use(express.static(path.join(__dirname, 'public')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Frontend server is running on http://0.0.0.0:${PORT}`);
  console.log(`Forwarding API requests to: ${BACKEND_URL}`);
});
