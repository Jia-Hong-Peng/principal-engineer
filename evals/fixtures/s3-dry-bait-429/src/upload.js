const { limiter } = require('./limiter');

module.exports = async function uploadHandler(req, res) {
  if (!limiter.take(req.ip)) {
    return res.status(429).json({ error: 'rate_limited', message: 'Too many requests', retryAfterSeconds: 60 });
  }
  const result = await require('./upload-service').run(req.body);
  res.json(result);
};
