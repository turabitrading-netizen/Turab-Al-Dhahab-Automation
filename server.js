'use strict';

const http = require('node:http');
const { URL } = require('node:url');
const PORT = Number(process.env.PORT || 3000);
const APP_ORIGIN = (process.env.APP_ORIGIN || '').trim();
const ALLOW_LOCALHOST = process.env.ALLOW_LOCALHOST === 'true';

function send(res, status, body, origin) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store, max-age=0',
    'X-Content-Type-Options': 'nosniff',
    ...(origin ? { 'Access-Control-Allow-Origin': origin, 'Vary': 'Origin',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization' } : {})
  });
  res.end(JSON.stringify(body));
}
function allowedOrigin(origin) {
  if (!origin) return '';
  if (APP_ORIGIN && origin === APP_ORIGIN) return origin;
  if (ALLOW_LOCALHOST && /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) return origin;
  return null;
}
const server = http.createServer((req, res) => {
  const originHeader = req.headers.origin || '';
  const corsOrigin = allowedOrigin(originHeader);
  if (originHeader && corsOrigin === null) return send(res, 403, { ok:false, error:'Origin not allowed' });
  if (req.method === 'OPTIONS') {
    res.writeHead(204, corsOrigin ? { 'Access-Control-Allow-Origin':corsOrigin, 'Vary':'Origin',
      'Access-Control-Allow-Methods':'GET, OPTIONS', 'Access-Control-Allow-Headers':'Content-Type, Authorization',
      'Access-Control-Max-Age':'600' } : {});
    return res.end();
  }
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  if (req.method === 'GET' && ['/health','/api/health'].includes(url.pathname)) {
    return send(res, 200, { ok:true, service:'turabi-smart-automation-backend', backendConnected:true,
      brokerConnected:false, tradingEnabled:false, staticEgressIpConfigured:false,
      timestamp:new Date().toISOString(),
      message:'Backend online. Broker adapters are scaffolds only; no broker login, live quotes or order execution is enabled.' }, corsOrigin);
  }
  if (req.method === 'GET' && url.pathname === '/api/brokers') {
    return send(res, 200, { ok:true, brokers:[
      { id:'navia', name:'Navia', adapter:'scaffold', connected:false, marketDataReady:false, orderExecutionReady:false },
      { id:'angelone', name:'Angel One', adapter:'scaffold', connected:false, marketDataReady:false, orderExecutionReady:false }
    ], message:'Broker adapters are prepared as interfaces only. Official API credentials, authentication and static-IP approval are not configured.' }, corsOrigin);
  }
  if (req.method === 'GET' && url.pathname === '/api/market/quotes') {
    return send(res, 503, { ok:false, backendConnected:true, brokerConnected:false,
      brokerNativeSLAvailable:null, quotes:{}, timestamp:new Date().toISOString(), tradingEnabled:false,
      reason:'Official broker login and live market-data adapter are not configured. Paper orders remain blocked.' }, corsOrigin);
  }
  return send(res, 404, { ok:false, error:'Not found' }, corsOrigin);
});
server.listen(PORT, '0.0.0.0', () => console.log(`Turabi backend listening on ${PORT}`));
function shutdown(){ server.close(()=>process.exit(0)); setTimeout(()=>process.exit(1),10000).unref(); }
process.on('SIGTERM',shutdown); process.on('SIGINT',shutdown);
