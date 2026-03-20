export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    // Only run cron jobs in the node.js runtime, to avoid running in edge runtime
    await import('./lib/cron');
  }
}
