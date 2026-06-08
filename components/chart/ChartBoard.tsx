'use client';
/**
 * chart/ChartBoard — 受控命盘适配层
 *
 * app/chart/page.tsx 把时间视图状态上提到页面（由 TopBar 驱动），命盘本身只负责渲染。
 * 这里复用既有的完整命盘组件 components/ChartBoard.tsx，
 * 通过受控 props 把 view / liunianYear 透传，并隐藏其内置 TimeNav（改由 TopBar 提供）。
 */
import BaseChartBoard from '@/components/ChartBoard';
import type { TimeView } from './TopBar';
import type { ZiweiChart, Star, Palace } from '@/lib/ziwei/types';

interface ChartBoardProps {
  chart: ZiweiChart;
  view: TimeView;
  liunianYear: number;
  onStarClick?: (star: Star, palace: Palace) => void;
  onPalaceClick?: (palace: Palace) => void;
  onSiHuaBadgeClick?: (starName: string, siHua: string) => void;
  onTimeViewChange?: (view: TimeView) => void;
}

export default function ChartBoard({
  chart,
  view,
  liunianYear,
  onStarClick,
  onPalaceClick,
  onSiHuaBadgeClick,
  onTimeViewChange,
}: ChartBoardProps) {
  return (
    <BaseChartBoard
      chart={chart}
      view={view}
      liunianYear={liunianYear}
      onViewChange={onTimeViewChange}
      hideTimeNav
      onStarSelect={onStarClick}
      onPalaceSelect={onPalaceClick}
      onSiHuaClick={(starName, siHua) => onSiHuaBadgeClick?.(starName, siHua)}
    />
  );
}
