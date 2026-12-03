/* 坏消息计数（几个失败、几个待配置）：和来源行里「检查失败」、凭据行里「缺 cookie」同一枚
 * BoardUI 玫红 caption Chip，读得出是同一类状态。能点时整枚是按钮：悬停描一圈同色细线，
 * 键盘聚焦描焦点环；不画下划线，下划线是链接的写法。 */
import type { ReactNode } from 'react';
import { Button as AriaButton } from 'react-aria-components';

import { Chip } from '@/components/base/badges/chip';

export function StatusCount({ children, label, controls, onPress, className = '' }: {
  children: ReactNode;
  /** 读屏名称：说清点了去哪，例如「1 个失败，展开 Solazola 的来源」。 */
  label: string;
  controls?: string;
  onPress(): void;
  className?: string;
}) {
  return (
    <AriaButton aria-label={label} aria-controls={controls} onPress={onPress}
      className={`inline-flex shrink-0 cursor-pointer rounded-md outline-none hover:ring-1 hover:ring-status-rose-text/40 focus-visible:ring-2 focus-visible:ring-border-focus-ring ${className}`}>
      <Chip variant="caption" color="rose">{children}</Chip>
    </AriaButton>
  );
}
