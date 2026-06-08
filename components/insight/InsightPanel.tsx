'use client';
/**
 * insight/InsightPanel — 洞察面板适配层
 *
 * app/chart/page.tsx 用统一的 focus 状态（宫位 / 星曜 / 四化）驱动洞察面板。
 * 这里把 focus 映射成既有 components/InsightPanel.tsx 所需的
 * selectedPalace / selectedSiHua，复用其完整的 AI 解读逻辑。
 */
import BaseInsightPanel from '@/components/InsightPanel';
import type { TimeView } from '@/components/TimeNav';
import type { ZiweiChart, Star, Palace } from '@/lib/ziwei/types';

export type FocusState =
  | { type: 'star'; label: string; star: Star; palace: Palace }
  | { type: 'palace'; label: string; palace: Palace }
  | { type: 'sihua'; label: string; siHua: string };

interface InsightPanelProps {
  chart: ZiweiChart;
  view: TimeView;
  liunianYear: number;
  liuyueMonth: number;
  focus: FocusState | null;
  onClearFocus: () => void;
}

export default function InsightPanel({ chart, view, focus }: InsightPanelProps) {
  const selectedPalace =
    focus && (focus.type === 'star' || focus.type === 'palace') ? focus.palace : null;

  const selectedSiHua =
    focus && focus.type === 'sihua'
      ? { starName: focus.label.split(' 化')[0], siHua: focus.siHua, view }
      : null;

  return (
    <BaseInsightPanel
      chart={chart}
      selectedPalace={selectedPalace}
      selectedSiHua={selectedSiHua}
    />
  );
}
