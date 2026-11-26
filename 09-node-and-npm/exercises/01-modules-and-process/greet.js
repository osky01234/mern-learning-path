// A tiny command-line program that uses your functions. Run it with:
//   node 09-node-and-npm/exercises/01-modules-and-process/greet.js --name=Sam --shout

import { parseArgs, buildGreeting } from './args.js';

const args = parseArgs(process.argv.slice(2));
console.log(buildGreeting(args));
