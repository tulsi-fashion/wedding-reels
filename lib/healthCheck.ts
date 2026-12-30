const INTERVAL_MS = 60_000;
const TIMEOUT_MS = 10_000;

let started = false;
let wasHealthy: boolean | undefined;

/** Set HEALTH_CHECK_URL to call another address, e.g. the public site URL. */
function healthUrl() {
  return (
    process.env.HEALTH_CHECK_URL ||
    `http://localhost:${process.env.PORT || 3000}/api/health`
  );
}

async function checkHealth() {
  const url = healthUrl();
  let error: unknown;
  try {
    const res = await fetch(url, {
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    await res.body?.cancel();
    if (!res.ok) error = `HTTP ${res.status}`;
  } catch (e) {
    error = e;
  }

  // Log every failure, but a success only when the state changes.
  if (error) console.error(`[health] ${url} failed:`, error);
  else if (!wasHealthy) console.log(`[health] ${url} is healthy`);
  wasHealthy = !error;
}

/** Calls the health URL once a minute for as long as the server runs. */
export function startHealthCheck() {
  if (started) return;
  started = true;
  setInterval(checkHealth, INTERVAL_MS);
}
