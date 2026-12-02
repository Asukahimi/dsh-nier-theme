/**
 * 比对宿主 token 与主题覆盖的 token，列出没覆盖的。
 *
 * 宿主 token 从 app.asar 原始字节里提取（asar 不压缩，直接正则扫）。
 * 用法：node scripts/audit-tokens.mjs [app.asar 路径]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { TOKEN_NAMES } from '../src/palette.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const asar = process.argv[2] || 'E:/DSH/desktop-0.2.2/resources/app.asar';

if (!fs.existsSync(asar)) {
  console.error('找不到 app.asar：' + asar);
  process.exit(1);
}

const used = new Set(TOKEN_NAMES);
const buf = fs.readFileSync(asar);
// latin1 解码只要字节一一对应，够正则匹配，也比 utf8 快
const text = buf.toString('latin1');
const host = new Set();
for (const match of text.matchAll(/--dsw-alias-([a-z0-9-]+)/g)) {
  const name = match[1];
  // 模板拼接（--dsw-alias-chart-${x}）会留下带尾横线的前缀，跳过
  if (name.endsWith('-')) continue;
  host.add('--dsw-alias-' + name);
}

const missing = [...host].filter((name) => !used.has(name)).sort();

console.log('宿主 token: ' + host.size + '  主题覆盖: ' + used.size + '  未覆盖: ' + missing.length);
for (const name of missing) console.log('  ' + name);
