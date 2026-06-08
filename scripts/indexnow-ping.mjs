/**
 * postbuild — IndexNow ping
 *
 * 构建完成后向 IndexNow（Bing / Yandex 等）提交站点 URL，加速搜索引擎收录。
 *
 * 配置（均通过环境变量，未配置时安全跳过，绝不让构建失败）：
 *   INDEXNOW_KEY   IndexNow 密钥（同时需在 /public/<key>.txt 暴露同名文件）
 *   SITE_URL       站点根地址，如 https://wdyziweidoushu666.com
 *
 * 未配置 key 或 host 时直接跳过；网络/接口异常也只告警，退出码恒为 0。
 */

const key = process.env.INDEXNOW_KEY;
const siteUrl = process.env.SITE_URL || process.env.NEXT_PUBLIC_SITE_URL;

async function main() {
  if (!key || !siteUrl) {
    console.log('[indexnow] 跳过：未配置 INDEXNOW_KEY / SITE_URL');
    return;
  }

  let host;
  try {
    host = new URL(siteUrl).host;
  } catch {
    console.warn(`[indexnow] 跳过：SITE_URL 无效 (${siteUrl})`);
    return;
  }

  const origin = `https://${host}`;
  const urlList = [
    `${origin}/`,
    `${origin}/chart`,
    `${origin}/knowledge`,
    `${origin}/library`,
    `${origin}/sitemap.xml`,
  ];

  try {
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        host,
        key,
        keyLocation: `${origin}/${key}.txt`,
        urlList,
      }),
    });
    console.log(`[indexnow] 已提交 ${urlList.length} 条 URL，状态 ${res.status}`);
  } catch (err) {
    console.warn('[indexnow] 提交失败（忽略，不影响构建）:', err?.message ?? err);
  }
}

main().catch(err => {
  console.warn('[indexnow] 异常（忽略，不影响构建）:', err?.message ?? err);
});
