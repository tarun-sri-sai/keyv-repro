const Keyv = require("keyv").default;
const KeyvRedis = require("@keyv/redis").default;
const { Duration } = require("luxon");
const stringify = require("fast-json-stable-stringify");
const crypto = require("crypto");

let cache;

const getCache = () => {
  if (cache) {
    return cache;
  }

  cache = new Keyv({
    store: new KeyvRedis(process.env.REDIS_URL),
    ttl: Duration.fromObject({ hours: 1 }).as("milliseconds"),
    serialize: JSON.stringify,
    deserialize: JSON.parse,
  });

  cache.on("error", (err) =>
    console.error(`keyv initialization error: ${err}`),
  );

  return cache;
};

const cached = (fn, { ttl } = {}) => {
  return async (...args) => {
    const cache = getCache();

    const key = crypto
      .createHash("sha256")
      .update(`${fn.name}:${stringify(args)}`)
      .digest("hex");
    console.log(`cache key: ${key}`);

    const cachedValue = await cache.get(key);
    if (cachedValue !== undefined) {
      console.log("HIT: returning cached value");
      return cachedValue;
    }

    const result = await fn(...args);

    console.log("MISS: executed function, caching result");
    await cache.set(key, result, ttl);

    return result;
  };
};

const disconnectCache = async () => {
  await getCache().disconnect();
};

module.exports = {
  cached,
  disconnectCache,
};
