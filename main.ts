import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
for (const value of readdirSync('/input')) writeFileSync('/output/'+value.replace(/..$/,'out'), readFileSync('/input/'+value, 'utf8').replace(/.*\n/,'').replace(/(.)\1*/g,(line, value) => line.length + value))
// RLE encoder