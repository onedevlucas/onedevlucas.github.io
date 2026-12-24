import board from './private-board.html';
import '../assets/js/time.js';
import '../assets/js/admin-game-season.js';

const site = 'https://rideborailmc.net';

export default {
  async fetch(request, env) {
    const headers = {
      'Cache-Control': 'private, no-store',
      'Content-Type': 'text/plain; charset=utf-8',
      'X-Content-Type-Options': 'nosniff',
      'Vary': 'Origin'
    };
    const reply = (status, text) => new Response(text, { status, headers });
    if (new URL(request.url).pathname !== '/game') return reply(404, 'Not found.');
    const origin = request.headers.get('Origin');
    if (origin && origin !== site) return reply(403, 'Origin is not allowed.');
    if (origin === site) {
      headers['Access-Control-Allow-Origin'] = site;
      headers['Access-Control-Allow-Methods'] = 'GET';
      headers['Access-Control-Allow-Headers'] = 'Authorization';
    }
    if (request.method === 'OPTIONS') return reply(204, null);
    if (request.method !== 'GET') return reply(405, 'Use GET.');
    const authorization = request.headers.get('Authorization');
    if (!authorization) return reply(401, 'Sign in through BORail Settings.');

    // Use the existing operations service to check expiry and revocation.
    // Never send the game to the client unless that service confirms the session.
    try {
      const session = await env.OPERATIONS.fetch('https://borail-notifications.borailmc-notifications.workers.dev/admin/operations/overview', {
        headers: { Authorization: authorization }, redirect: 'manual'
      });
      if (session.status === 401 || session.status === 403) return reply(401, 'Please sign in again.');
      if (!session.ok) return reply(503, 'Admin service unavailable.');
      const overview = await session.json();
      if (!Array.isArray(overview.history)) return reply(503, 'Admin service unavailable.');
      if (!globalThis.BORailAdminGameSeason.isAvailable()) {
        return reply(403, 'Available through Dec. 1st to Jan. 5th');
      }
      return reply(200, board);
    } catch {
      return reply(503, 'Admin service unavailable.');
    }
  }
};
