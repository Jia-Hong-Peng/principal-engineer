const { limiter } = require('./limiter');

module.exports = async function checkoutHandler(req, res) {
  if (!limiter.take(req.ip)) {
    return res.status(429).json({ error: 'rate_limited', message: 'Too many requests', retryAfterSeconds: 60 });
  }
  const result = await require('./checkout-service').run(req.body);
  res.json(result);
};
