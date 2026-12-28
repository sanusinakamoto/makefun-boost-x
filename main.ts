import { copyFileSync, mkdirSync } from 'fs';
const output = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(output, { recursive: true });
copyFileSync((process.env.MAKEFUN_BOT_DIR || '/bot') + '/POSTS.json', output + '/POSTS.json');
