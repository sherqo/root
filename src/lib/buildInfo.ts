import { execFileSync } from 'node:child_process';

function git(...args: string[]): string | undefined {
  try {
    return execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim() || undefined;
  } catch {
    return undefined;
  }
}

/** Date and short hash of the commit the site is built from. */
export function buildInfo(): { date: string; sha?: string } {
  const sha = git('rev-parse', '--short=7', 'HEAD') ?? import.meta.env['VERCEL_GIT_COMMIT_SHA']?.slice(0, 7);
  const date = git('log', '-1', '--format=%cd', '--date=format:%Y-%m-%d') ?? new Date().toISOString().slice(0, 10);
  return sha ? { date, sha } : { date };
}
