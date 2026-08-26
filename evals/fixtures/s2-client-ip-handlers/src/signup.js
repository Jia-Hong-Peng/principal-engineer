const { audit } = require('./audit');

function getClientIp(req) {
  return (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || req.socket.remoteAddress || 'unknown';
}

module.exports = function signupHandler(req, res) {
  const ip = getClientIp(req);
  audit('signup', { ip, at: Date.now() });
  res.status(204).end();
};
