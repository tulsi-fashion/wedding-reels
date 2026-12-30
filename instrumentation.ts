// Next.js runs register() once when the server starts.
export async function register() {
  const { startHealthCheck } = await import("./lib/healthCheck");
  startHealthCheck();
}
