import { CloseButton } from '@/components/base/buttons/close-button';
import './settings-dialog-close.css';

/** BoardUI Settings Modal 的紧凑关闭键：CloseButton 的 sm 档，命中区上下各放宽 6px。 */
export function SettingsDialogClose({ label, id, onPress }: { label: string; id?: string; onPress(): void }) {
  return <CloseButton id={id} data-settings-dialog-close="" size="sm" aria-label={label} onClick={onPress} className="relative" />;
}
