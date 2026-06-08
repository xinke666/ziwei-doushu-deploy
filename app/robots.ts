import type { MetadataRoute } from 'next';

// 静态导出（output: 'export'）要求 metadata 路由强制静态生成
export const dynamic = 'force-static';

const BASE_URL = 'https://wdyziweidoushu666.com';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/preview-versions/'],
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
    host: BASE_URL,
  };
}
