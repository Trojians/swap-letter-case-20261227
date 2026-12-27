import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
const file = readdirSync('/input')[0];
writeFileSync('/output/' + file.slice(0, -2) + 'out', readFileSync('/input/' + file).map(c=>c^32*((c|32)-97>>>0<26)));