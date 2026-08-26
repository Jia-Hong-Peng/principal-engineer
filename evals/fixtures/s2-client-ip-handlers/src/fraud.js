const crypto = require('crypto');
const { record } = require('./fraud-store');

function getClientIp(req) {
  return (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || req.socket.remoteAddress || '';
}

module.exports = function fraudHandler(req, res) {
  const ip = getClientIp(req);
  record({ subject: ip ? crypto.createHash('sha256').update(ip).digest('hex') : null, reason: req.body.reason });
  res.status(202).end();
};
