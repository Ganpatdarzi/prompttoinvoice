// Small in-process rate limiter for expensive/public endpoints. It is not
// shared across multiple server processes, but prevents casual abuse locally.
const windows = new Map();

export function rateLimit({ windowMs = 15 * 60 * 1000, max = 30, prefix = "api" } = {}) {
  return function rateLimiter(req, res, next) {
    const ip = req.ip || req.socket?.remoteAddress || "unknown";
    const key = `${prefix}:${ip}`;
    const now = Date.now();

    let entry = windows.get(key);
    if (!entry || now >= entry.resetAt) {
      entry = { count: 0, resetAt: now + windowMs };
      windows.set(key, entry);
    }

    entry.count += 1;
    if (entry.count > max) {
      res.set(
        "Retry-After",
        String(Math.max(1, Math.ceil((entry.resetAt - now) / 1000)))
      );
      return res.status(429).json({
        success: false,
        message: "Too many requests. Please try again later.",
      });
    }

    return next();
  };
}
