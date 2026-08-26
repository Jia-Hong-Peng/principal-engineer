const buckets = new Map();
module.exports.limiter = { take(key) { const n = (buckets.get(key) || 0) + 1; buckets.set(key, n); return n <= 100; } };
