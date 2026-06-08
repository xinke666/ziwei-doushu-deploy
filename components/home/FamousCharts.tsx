'use client';
/**
 * home/FamousCharts — 首页名人命盘库
 *
 * 展示 FAMOUS_PERSONS 数据库，点击任意名人即跳转 /chart 并带出生参数自动起盘。
 * 时辰用地支索引近似换算成钟点（branch * 2），与 /chart 的 URL 参数协议对齐。
 */
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FAMOUS_PERSONS, type FamousPerson } from '@/lib/ziwei/famous';

const CATEGORY_COLORS: Record<string, string> = {
  '商业': '#4ade80',
  '文艺': '#c084fc',
  '科技': '#60a5fa',
  '体育': '#fb923c',
  '历史': '#facc15',
};

type Colors = Record<string, string>;

function chartHref(p: FamousPerson): string {
  const clockHour = (p.hour * 2) % 24;
  const params = new URLSearchParams({
    n: p.name,
    y: String(p.year),
    m: String(p.month),
    d: String(p.day),
    h: String(clockHour),
    mi: '0',
    g: p.gender === 'male' ? 'm' : 'f',
  });
  return `/chart?${params.toString()}`;
}

export default function FamousCharts({ colors: c, theme }: { colors: Colors; theme: string }) {
  return (
    <section className="relative z-10 px-6 md:px-10 lg:px-14 py-20">
      <div className="mx-auto" style={{ maxWidth: '1280px' }}>
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-8" style={{ background: c.goldLine }} />
            <span className="text-[10px] tracking-[0.5em] uppercase" style={{ color: c.tagText }}>
              Famous Charts · Gallery
            </span>
            <div className="h-px w-8" style={{ background: c.goldLine }} />
          </div>
          <h2 className="font-bold mb-4 tracking-tight" style={{ fontSize: 'clamp(26px, 3.5vw, 40px)', color: c.textPrimary }}>
            名人命盘库
          </h2>
          <p className="text-sm" style={{ color: c.textMuted, maxWidth: '560px', margin: '0 auto', lineHeight: 1.7 }}>
            基于公开记录的出生信息排盘，时辰为文献估算值，仅作研究与学习参考。点击即可起盘查看。
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FAMOUS_PERSONS.map((person, i) => {
            const catColor = CATEGORY_COLORS[person.category] ?? c.goldSolid;
            return (
              <motion.div
                key={person.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (i % 6) * 0.05 }}
              >
                <Link
                  href={chartHref(person)}
                  style={{
                    display: 'block',
                    padding: '18px 20px',
                    borderRadius: '14px',
                    textDecoration: 'none',
                    border: `1px solid ${theme === 'dark' ? catColor + '33' : c.cardBorder}`,
                    background: `linear-gradient(135deg, ${catColor}0c, ${c.cardBg} 60%)`,
                    boxShadow: c.cardShadow,
                    height: '100%',
                  }}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <span style={{ color: catColor, fontSize: '13px' }}>★</span>
                    <span className="text-base font-semibold" style={{ color: c.textPrimary }}>
                      {person.name}
                    </span>
                    <span
                      className="text-[10px] px-2 py-0.5 rounded-full ml-auto"
                      style={{ color: catColor, background: catColor + '18', border: `1px solid ${catColor}40` }}
                    >
                      {person.category}
                    </span>
                  </div>
                  <div className="text-[12px] mb-2" style={{ color: c.textSecond }}>
                    {person.description}
                  </div>
                  <div className="text-[11px]" style={{ color: c.textMuted, lineHeight: 1.6 }}>
                    {person.notable}
                  </div>
                  <div className="text-[10px] mt-3" style={{ color: c.goldSolid, opacity: 0.8 }}>
                    {person.year} 年 · {person.gender === 'male' ? '男命' : '女命'} · 点击起盘 →
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
