import { useRef, useState } from 'react';
import { Popover } from 'react-aria-components';
import { RiBarChartLine, RiRestartLine } from '@remixicon/react';
import { MEDIA_SOURCE_ICONS } from '@peach/legacy/ui';
import { Button } from '@/components/base/buttons/button';
import { Meter } from '@/components/base/meter/meter';
import { MENU_POPOVER_SURFACE } from '@/components/base/dropdown/menu-styles';
import { Select, SelectItem } from '@/components/base/select/select';
import { cx } from '@/utils/cx';
import { t } from '../../i18n';
import type { LibraryRow } from '../../library-catalog';
import { AIProviderLogo } from '../components/ai-provider-logo';
import { LibraryLabel } from '../components/library-label';
import { MenuDialog } from '../components/menu-dialog';
import { QueryErrorNote } from '../components/query-error-note';
import { Readout, Readouts } from '../components/readout';
import { ACCOUNT_DASHBOARDS, useAccountUsage } from '../settings/ai-account-usage';
import { Disclosure, ExternalLink, Help, SourceMark } from '../settings/section';
import { assistantCopy as copy } from './assistant-workspace';

export type TokenUsage = { input_tokens: number; output_tokens: number };
export type ConversationUsage = TokenUsage & { requests: number; measured: number };
export const EMPTY_USAGE: ConversationUsage = { requests: 0, measured: 0, input_tokens: 0, output_tokens: 0 };

export function DemoStatus() {
  return <span className="text-caption-1-regular text-text-secondary"
    data-copy-key="catalog.libraryAssistant.demoMode">{copy('demoMode')}</span>;
}

export function DemoReplayButton({ onReplay }: { onReplay(): void }) {
  return <Button type="button" size="xs" variant="ghost" leadingIcon={RiRestartLine}
    data-ai-button="footer" data-copy-interact="" onClick={event => { if (!event.altKey) onReplay(); }}>
    <span data-copy-key="catalog.libraryAssistant.replayDemo">{copy('replayDemo')}</span>
  </Button>;
}

export function SearchLibraryPicker({ libraries, library, disabled, change }: {
  libraries: readonly LibraryRow[] | null; library: string; disabled: boolean; change(id: string): void;
}) {
  const all = t('shell:libraryPicker.allLibraries');
  const selected = libraries?.find(row => row.id === library);
  const label = (row?: LibraryRow) => row
    ? <LibraryLabel library={{ id: row.id, name: row.name, icon: MEDIA_SOURCE_ICONS[row.icon || ''] || row.icon || 'database' }} />
    : <span className="flex min-w-0 items-center gap-2">
      <SourceMark mark="database" />
      <span className="truncate" data-copy-key="shell.libraryPicker.allLibraries">{all}</span>
    </span>;
  return <div data-ai-library-picker="" className="min-w-0 assistant-library-width">
    <Select aria-label={t('shell:shared.library')} size="sm"
    selectedKey={selected?.id || '*'} isDisabled={disabled}
    onSelectionChange={key => { if (key !== null) change(key === '*' ? '' : String(key)); }}
    renderValue={label(selected)}>
    <SelectItem id="*" textValue={all}>{label()}</SelectItem>
    {libraries?.map(row => <SelectItem key={row.id} id={row.id} textValue={row.name}>{label(row)}</SelectItem>)}
    </Select>
  </div>;
}

export function ConversationUsagePopover({ usage, demo = false, pending = false, provider }: {
  usage: ConversationUsage; demo?: boolean; pending?: boolean; provider?: string;
}) {
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const changeOpen = (next: boolean) => {
    setOpen(next);
    if (!next) setAccountOpen(false);
  };
  const label = copy('usage');
  const numbers = new Intl.NumberFormat();
  const percentages = new Intl.NumberFormat(undefined, { style: 'percent', maximumFractionDigits: 1 });
  const total = usage.input_tokens + usage.output_tokens;
  const segments = [
    { key: 'usageInput', tokens: usage.input_tokens },
    { key: 'usageOutput', tokens: usage.output_tokens },
  ];
  const status = !usage.requests ? 'noUsage'
    : pending ? 'usagePending'
    : usage.measured < usage.requests ? 'usageIncomplete' : null;
  return <>
    <Button ref={trigger} type="button" size="xs" variant="ghost" leadingIcon={RiBarChartLine}
      data-ai-button="footer" aria-haspopup="dialog" aria-expanded={open} onClick={() => changeOpen(!open)}>
      <span data-copy-key="catalog.libraryAssistant.usage">{label}</span>
    </Button>
    <Popover triggerRef={trigger} isOpen={open} onOpenChange={changeOpen} placement="top end" offset={8}
      className={cx(MENU_POPOVER_SURFACE, 'w-72 p-3.5')}>
      <MenuDialog aria-label={label} data-copy-choice-host="" className="flex min-w-0 flex-col gap-3 outline-none">
        <p className="text-body-2-medium text-text-primary" data-copy-key="catalog.libraryAssistant.conversationUsage">{copy('conversationUsage')}</p>
        {usage.requests ? <Readouts className="grid-cols-2">
          {usage.measured ? <Readout surface="popover" value={numbers.format(total)}
            term={<span data-copy-key="catalog.libraryAssistant.usageTotal">{copy('usageTotal')}</span>} /> : null}
          <Readout surface="popover" value={numbers.format(usage.requests)}
            term={<span data-copy-key="catalog.libraryAssistant.usageRequests">{copy('usageRequests')}</span>} />
        </Readouts> : null}
        {/* 输入与输出各一条读数条，满格是这次对话的总 Token（同 BoardUI Agent Limits 的一行一条）。 */}
        {usage.measured ? <div className="flex flex-col gap-2.5">
          {segments.map(segment => <Meter key={segment.key} size="sm" value={segment.tokens} maxValue={Math.max(1, total)}
            label={<span data-copy-key={'catalog.libraryAssistant.' + segment.key}>{copy(segment.key)}</span>}
            valueLabel={numbers.format(segment.tokens) + (total > 0 ? ' · ' + percentages.format(segment.tokens / total) : '')} />)}
        </div> : null}
        {status ? <p className="text-caption-1-regular text-text-secondary" data-copy-key={'catalog.libraryAssistant.' + status}>{copy(status)}</p> : null}
        {usage.requests > 0 ? <Disclosure summary={
          <span data-copy-key="catalog.libraryAssistant.usageDetail">{copy('usageDetail')}</span>
        }>
          <p className="text-caption-1-regular text-text-secondary" data-copy-key="catalog.libraryAssistant.usageMeasured">
            {t('catalog:libraryAssistant.usageMeasured', { measured: numbers.format(usage.measured), requests: numbers.format(usage.requests) })}
          </p>
        </Disclosure> : null}
        {!demo && provider && ACCOUNT_DASHBOARDS[provider] ? <div className="border-t border-separator-border pt-2">
          <Disclosure onOpenChange={setAccountOpen} summary={<>
            <AIProviderLogo provider={provider} />
            <span data-copy-key="catalog.libraryAssistant.usageAccount">{copy('usageAccount')}</span>
          </>}>
            <ConversationAccountUsage provider={provider} enabled={open && accountOpen} format={numbers.format} />
          </Disclosure>
        </div> : null}
        {demo ? <p className="border-t border-separator-border pt-2 text-caption-1-regular text-text-secondary"
          data-copy-key="catalog.libraryAssistant.demoUsage">{copy('demoUsage')}</p> : null}
      </MenuDialog>
    </Popover>
  </>;
}

function ConversationAccountUsage({ provider, enabled, format }: { provider: string; enabled: boolean; format(value: number): string }) {
  const days = 30;
  const { organization, balance, note, query, problem, canRetry } = useAccountUsage(provider, days, enabled);
  const namespace = 'settings:aiLibrary.usage.';
  return <>
    {organization !== null || balance ? <div className="flex flex-col gap-1 text-caption-1-regular text-text-secondary">
      <span>{t(namespace + (balance ? 'balance' : 'organizationUsed'))}
        {balance ? null : ' · ' + t(namespace + 'rangeDays', { days })}</span>
      <strong className="text-body-2-medium text-text-primary">
        {organization !== null ? t(namespace + 'tokens', { count: format(organization) }) : balance}
      </strong>
    </div> : null}
    {canRetry ? <QueryErrorNote titleKey="settings:aiLibrary.usage.accountFailed" query={query} reason={problem} />
      : note !== 'organizationHelp' && note !== 'balanceHelp' ? <Help>
        {problem ?? t(namespace + note, { key: provider === 'openai' ? 'OPENAI_ADMIN_KEY' : 'ANTHROPIC_ADMIN_KEY' })}
      </Help> : null}
    <ExternalLink href={ACCOUNT_DASHBOARDS[provider]}>{t(namespace + (provider === 'openai-oauth' ? 'planLink' : 'accountDashboard'))}</ExternalLink>
  </>;
}
