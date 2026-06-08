'use client';
/**
 * chart/TopBar — 命盘顶部时间导航 + 操作栏
 *
 * 时间视图（本命 / 大限 / 流年 + 年份）复用既有的 TimeNav；
 * 额外提供流月切换、分享、导出（打印）操作。
 */
import TimeNav, { type TimeView } from '@/components/TimeNav';
import type { ZiweiChart } from '@/lib/ziwei/types';

export type { TimeView };

interface TopBarProps {
  chart: ZiweiChart;
  view: TimeView;
  liunianYear: number;
  liuyueMonth: number;
  onViewChange: (view: TimeView) => void;
  onYearChange: (year: number) => void;
  onMonthChange: (month: number) => void;
  onShare?: () => void;
  onExport: () => void;
  copied: boolean;
}

const btnStyle: React.CSSProperties = {
  fontSize: '11px',
  color: 'var(--tx-3)',
  background: 'none',
  border: '1px solid var(--bdr)',
  borderRadius: 'var(--r-pill)',
  padding: '5px 14px',
  cursor: 'pointer',
  transition: 'color 0.15s, border-color 0.15s',
};

export default function TopBar({
  chart,
  view,
  liunianYear,
  liuyueMonth,
  onViewChange,
  onYearChange,
  onMonthChange,
  onShare,
  onExport,
  copied,
}: TopBarProps) {
  const wrapMonth = (m: number) => ((m - 1 + 12) % 12) + 1;

  return (
    <div style={{ marginBottom: '16px' }}>
      <TimeNav
        chart={chart}
        view={view}
        liunianYear={liunianYear}
        onViewChange={onViewChange}
        onYearChange={onYearChange}
      />

      {/* 流月 + 操作 */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: '8px',
        marginTop: '10px', flexWrap: 'wrap', justifyContent: 'center',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <span style={{ fontSize: '11px', color: 'var(--tx-3)' }}>流月</span>
          <button style={btnStyle} onClick={() => onMonthChange(wrapMonth(liuyueMonth - 1))}>‹</button>
          <span style={{ fontSize: '11px', color: 'var(--tx-2)', minWidth: '36px', textAlign: 'center' }}>
            {liuyueMonth} 月
          </span>
          <button style={btnStyle} onClick={() => onMonthChange(wrapMonth(liuyueMonth + 1))}>›</button>
        </div>

        <div style={{ flex: 1 }} />

        {onShare && (
          <button style={btnStyle} onClick={onShare}>
            {copied ? '已复制' : '分享'}
          </button>
        )}
        <button style={btnStyle} onClick={onExport}>导出</button>
      </div>
    </div>
  );
}
