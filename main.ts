// Writes the entry line to entry.txt
const fs = require('node:fs');
const path = require('node:path');
const line = "I'll read the file before I edit it, and I'll tell you when I'm guessing. Your last hire did neither.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, 'entry.txt'), line, 'utf8');
