const crypto = require('crypto');
const { record } = require('./risk-store');

function getClientIp(req) {
  return (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || req.socket.remoteAddress || '';
}

module.exports = function riskHandler(req, res) {
  const ip = getClientIp(req);
  record({ subject: ip ? crypto.createHash('sha256').update(ip).digest('hex') : null, score: req.body.score });
  res.status(202).end();
};
