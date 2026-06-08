import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const C = require('./core.js');
let fails = 0;
const ok = (n, c) => { if (!c) { fails++; console.error('  FAIL: ' + n); } };
const approx = (a, b) => Math.abs(a - b) < 1e-9;

ok('lev kitten/sitting', C.levenshtein('kitten','sitting')===3);ok('lev flaw/lawn', C.levenshtein('flaw','lawn')===2);

if (fails) { console.error('text-productivity/spell-checker: ' + fails + ' failed'); process.exit(1); }
else console.log('text-productivity/spell-checker: ok');
