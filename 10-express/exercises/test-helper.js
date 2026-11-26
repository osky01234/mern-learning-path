// Shared helper for the Express exercise tests. You don't need to edit this.
// It starts your app on a random free port and gives you a request() function.

import { once } from 'node:events';

export async function startServer(app) {
  const server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const baseUrl = `http://127.0.0.1:${server.address().port}`;

  async function request(path, { method = 'GET', body, headers = {}, rawBody } = {}) {
    const options = { method, headers: { ...headers }, signal: AbortSignal.timeout(1000) };
    if (body !== undefined) {
      options.headers['Content-Type'] = 'application/json';
      options.body = JSON.stringify(body);
    }
    if (rawBody !== undefined) {
      options.headers['Content-Type'] = 'application/json';
      options.body = rawBody;
    }

    let res;
    try {
      res = await fetch(baseUrl + path, options);
    } catch (error) {
      if (error.name === 'TimeoutError') {
        throw new Error(
          `${method} ${path} never got a response. Did a route or middleware forget to send a response or call next()?`,
        );
      }
      throw error;
    }

    const text = await res.text();
    let json;
    try {
      json = text ? JSON.parse(text) : undefined;
    } catch {
      json = undefined;
    }
    return { status: res.status, headers: res.headers, text, body: json };
  }

  function close() {
    server.closeAllConnections();
    return new Promise((resolve) => server.close(resolve));
  }

  return { request, close };
}
