const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const SCREENSHOTS = {
  '1': path.join(__dirname, '.aistudio/artifacts/computer_use/screenshot_1_tank_battle_final.png'),
  '2': path.join(__dirname, '.aistudio/artifacts/computer_use/screenshot_2_bull_rush_final.png'),
  '3': path.join(__dirname, '.aistudio/artifacts/computer_use/screenshot_3_sky_stack.png')
};

app.get('/poki-screenshot-:id.png', (req, res) => {
  const filePath = SCREENSHOTS[req.params.id];
  if (!filePath || !fs.existsSync(filePath)) {
    return res.status(404).end();
  }
  if (req.query.dl === '1') {
    return res.download(filePath, `voxel-party-screenshot-${req.params.id}.png`);
  }
  return res.sendFile(filePath);
});

app.get('/poki-screenshots', (_req, res) => {
  res.type('html').send(`<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Voxel Party Screenshots</title>
  <style>
    body { margin: 0; padding: 20px; font-family: system-ui, -apple-system, sans-serif; background: #0f172a; color: #f8fafc; }
    .wrap { max-width: 720px; margin: 0 auto; display: grid; gap: 20px; }
    h1 { font-size: 20px; margin: 0; }
    .card { background: #1e293b; border-radius: 14px; padding: 14px; display: grid; gap: 12px; }
    img { width: 100%; height: auto; border-radius: 10px; display: block; }
    a { display: inline-block; text-align: center; background: #fbbf24; color: #0f172a; font-weight: 700; text-decoration: none; padding: 12px 16px; border-radius: 10px; }
  </style>
</head>
<body>
  <div class="wrap">
    <h1>Voxel Party — Poki Screenshots (1280x720)</h1>
    <div class="card">
      <img src="/poki-screenshot-1.png" alt="Tank Battle" />
      <a href="/poki-screenshot-1.png?dl=1" download="voxel-party-screenshot-1.png">Download Tank Battle (.png)</a>
    </div>
    <div class="card">
      <img src="/poki-screenshot-2.png" alt="Bull Rush" />
      <a href="/poki-screenshot-2.png?dl=1" download="voxel-party-screenshot-2.png">Download Bull Rush (.png)</a>
    </div>
    <div class="card">
      <img src="/poki-screenshot-3.png" alt="Sky Stack" />
      <a href="/poki-screenshot-3.png?dl=1" download="voxel-party-screenshot-3.png">Download Sky Stack (.png)</a>
    </div>
  </div>
</body>
</html>`);
});

app.use((req, res, next) => {
  if (
    req.path === '/server.js' ||
    req.path === '/package.json' ||
    req.path === '/package-lock.json' ||
    req.path === '/metadata.json'
  ) {
    return res.status(404).end();
  }
  next();
});

app.use(express.static(__dirname, { index: 'index.html' }));

app.listen(PORT, HOST, () => {
  console.log(`Voxel Party server listening on http://${HOST}:${PORT}`);
});
