import http from 'node:http';

function sendJSON(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data));
}

async function readBody(req) {
  let body = '';
  for await (const chunk of req) {
    body += chunk;
  }
  return body ? JSON.parse(body) : null;
}

export function createServer() {
  return http.createServer(async (req, res) => {
    const url = new URL(req.url, 'http://localhost');
    const route = `${req.method} ${url.pathname}`;

    if (route === 'GET /') {
      res.writeHead(200, { 'Content-Type': 'text/plain' });
      res.end('Welcome to my server!');
    } else if (route === 'GET /api/time') {
      sendJSON(res, 200, { time: new Date().toISOString() });
    } else if (route === 'GET /api/greet') {
      const name = url.searchParams.get('name') || 'stranger';
      sendJSON(res, 200, { message: `Hello, ${name}!` });
    } else if (route === 'POST /api/echo') {
      try {
        const body = await readBody(req);
        sendJSON(res, 201, body);
      } catch {
        sendJSON(res, 400, { error: 'Invalid JSON' });
      }
    } else {
      sendJSON(res, 404, { error: 'Not found' });
    }
  });
}
