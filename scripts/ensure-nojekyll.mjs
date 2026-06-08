/**
 * 静态导出后处理 — 写入 out/.nojekyll
 *
 * GitHub Pages 默认走 Jekyll，会忽略以 _ 开头的目录（如 Next 的 _next/），
 * 导致 JS/CSS 资源 404。放一个空的 .nojekyll 文件即可关闭 Jekyll 处理。
 */

import { writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const outDir = join(process.cwd(), 'out');

if (!existsSync(outDir)) {
  console.warn('[nojekyll] 未找到 out/ 目录，跳过（请先执行 next build）');
  process.exit(0);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, '.nojekyll'), '');
console.log('[nojekyll] 已写入 out/.nojekyll');
