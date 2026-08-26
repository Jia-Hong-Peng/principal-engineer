const { audit } = require('./audit');

function getClientIp(req) {
  return (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || req.socket.remoteAddress || 'unknown';
}

module.exports = function logoutHandler(req, res) {
  const ip = getClientIp(req);
  audit('logout', { ip, at: Date.now() });
  res.status(204).end();
};
