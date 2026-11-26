export function parseArgs(argv) {
  const result = { _: [] };

  for (const arg of argv) {
    if (!arg.startsWith('--')) {
      result._.push(arg);
      continue;
    }

    const withoutDashes = arg.slice(2);
    const equalsIndex = withoutDashes.indexOf('=');

    if (equalsIndex === -1) {
      result[withoutDashes] = true;
    } else {
      const key = withoutDashes.slice(0, equalsIndex);
      const value = withoutDashes.slice(equalsIndex + 1);
      result[key] = value;
    }
  }

  return result;
}

export function getEnv(name, fallback) {
  return process.env[name] ?? fallback;
}

export function requireEnv(name) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }
  return value;
}

export function buildGreeting(args) {
  const word = getEnv('GREETING', 'Hello');
  const name = args.name ?? 'world';
  const greeting = `${word}, ${name}!`;
  return args.shout ? greeting.toUpperCase() : greeting;
}
