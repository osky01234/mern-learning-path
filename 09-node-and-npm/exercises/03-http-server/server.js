import http from 'node:http';

// ---------- Helpers (done for you) ----------

// Sends a JSON response with the given status code.
function sendJSON(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data));
}

// Reads the request body (it arrives in chunks) and parses it as JSON.
async function readBody(req) {
  let body = '';
  for await (const chunk of req) {
    body += chunk;
  }
  return body ? JSON.parse(body) : null;
}

// ---------- Your server ----------

/**
 * Creates (but does NOT start) the server. The tests start it themselves.
 * See the README for the routes to build.
 */
export function createServer() {
  return http.createServer(async (req, res) => {
    const url = new URL(req.url, 'http://localhost');

    // TODO: GET /           → 200 text/plain 'Welcome to my server!'
    // TODO: GET /api/time   → 200 JSON { time }
    // TODO: GET /api/greet  → 200 JSON { message }
    // TODO: POST /api/echo  → 201 JSON (the parsed body)
    // TODO: anything else   → 404 JSON { error: 'Not found' }
  });
}
