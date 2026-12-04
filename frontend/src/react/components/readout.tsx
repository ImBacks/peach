/* 卡内的紧凑读数格：一个小字名配一个中号数，放在卡片或浮层里面，不是独立的读数卡。
 *
 * 独立成卡的读数用 `SnapshotStat`（StatCards footer 档）；它自带灰底 132px 卡面，套进灰卡会
 * 成卡中卡。卡里只要「名字＋数」时用这一格：AI 用量面板、会话用量浮层共用，圆角是卡内小格那档
 * 12px，底色比所在表面亮（暗色下深）一档。 */
import type { ReactNode } from 'react';

import { cx } from '@/utils/cx';

/** 读数格落在什么表面上：`card` 是灰卡（格子取 primary 底），`popover` 是白色浮层（格子取 secondary 底）。 */
const SURFACE = {
  card: 'bg-background-primary-default',
  popover: 'bg-background-secondary-default',
} as const;

/** 一排读数格。`className` 给列数（如 `grid-cols-2`）。 */
export function Readouts({ children, className }: { children: ReactNode; className?: string }) {
  return <dl className={cx('inline-grid w-full gap-2', className)}>{children}</dl>;
}

/** 一格读数。`term` 与 `value` 收 ReactNode，原位编辑的 `data-copy-key` 由调用方包在里面。 */
export function Readout({ term, value, surface = 'card' }: {
  term: ReactNode; value: ReactNode; surface?: keyof typeof SURFACE;
}) {
  return (
    <div className={cx('flex min-w-0 flex-col gap-1 rounded-xl p-3', SURFACE[surface])}>
      <dt className="text-caption-1-regular text-text-secondary">{term}</dt>
      <dd className="text-title-3-medium text-text-primary tabular-nums wrap-anywhere">{value}</dd>
    </div>
  );
}
