/** @type {import('next').NextConfig} */

// GitHub Pages 项目站点部署在 /<repo> 子路径下，
// 通过环境变量注入 basePath / assetPrefix（根域名部署时留空即可）。
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const nextConfig = {
  // 静态导出：next build 直接生成 out/，可部署到 GitHub Pages 等纯静态托管
  output: 'export',
  // 静态导出不支持 Next 图片优化，必须关闭
  images: { unoptimized: true },
  // GitHub Pages 子路径支持（为空时不设置）
  ...(basePath ? { basePath, assetPrefix: basePath } : {}),
  // 生成 /path/index.html，便于 GitHub Pages 直接命中路由
  trailingSlash: true,
  transpilePackages: ['lunar-javascript'],
};

module.exports = nextConfig;
