export function createLoginThrottle({ maximumAttempts, windowMilliseconds, maximumBuckets = 10000 }) {
  const buckets = new Map()

  function prune(now) {
    for (const [key, bucket] of buckets) {
      if (bucket.resetAt <= now) buckets.delete(key)
    }

    while (buckets.size > maximumBuckets) {
      const oldestKey = buckets.keys().next().value
      if (oldestKey === undefined) return
      buckets.delete(oldestKey)
    }
  }

  return {
    isBlocked(key, now = Date.now()) {
      prune(now)
      const bucket = buckets.get(key)
      return Boolean(bucket && bucket.resetAt > now && bucket.attempts >= maximumAttempts)
    },
    recordFailure(key, now = Date.now()) {
      prune(now)
      const current = buckets.get(key)
      const bucket =
        current && current.resetAt > now
          ? current
          : { attempts: 0, resetAt: now + windowMilliseconds }

      bucket.attempts += 1
      buckets.delete(key)
      buckets.set(key, bucket)
    },
    reset(key) {
      buckets.delete(key)
    },
  }
}
