/**
 * /library/search?q=xxx — 搜索结果页
 *
 * 静态导出：本页为静态壳，查询参数在客户端读取（useSearchParams），
 * 搜索逻辑在浏览器执行，因此无需服务端动态渲染。
 */

import { Suspense } from 'react';
import SearchResults from './SearchResults';

export const metadata = {
  title: '搜索 · 古籍原典库',
};

export default function SearchPage() {
  return (
    <Suspense fallback={null}>
      <SearchResults />
    </Suspense>
  );
}
