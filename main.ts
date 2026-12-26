import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inDir)[0];
const b = readFileSync(inDir + "/" + name);
const n = b.length;
let o = 0;
let i = 0;
let s = 0;
while (i < n) {
  let c = b[i];
  if (c > 32) {
    do {
      b[o++] = c;
      c = b[++i];
      if (c > 32) {
        b[o++] = c;
        c = b[++i];
        if (c > 32) {
          b[o++] = c;
          c = b[++i];
          if (c > 32) {
            b[o++] = c;
            c = b[++i];
          }
        }
      }
    } while (c > 32);
    s = 1;
    continue;
  }
  if (c === 32 || c === 9) {
    if (s === 1) {
      b[o++] = 32;
      s = 2;
    }
    i++;
    continue;
  }
  if (c === 10) {
    if (s === 2) o--;
    b[o++] = 10;
    s = 0;
    i++;
  } else {
    b[o++] = c;
    s = 1;
    i++;
  }
}
if (s === 2) o--;
writeFileSync(outDir + "/" + name.slice(0, -3) + ".out", b.subarray(0, o));
