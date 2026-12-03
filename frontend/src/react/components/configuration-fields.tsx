/* 首次设置与配置页共用的选择字段、固定前后缀输入和整数框。 */
import type { ReactNode } from 'react';
import { Radio } from 'react-aria-components';
import { Input, type InputProps } from '@/components/base/input/input';
import { NumberField, type NumberFieldProps } from '@/components/base/number-field/number-field';
import { Label } from '@/components/base/input/label';
import { SEGMENT, SEGMENTED_TRACK, SegmentedRadioGroup } from './segmented';
import { cx } from '@/utils/cx';

export function ConfigurationChoice({ id, label, value, onChange, options, isDisabled, isInvalid, children }: {
  id: string; label: string; value: string; onChange(value: string): void;
  options: readonly { value: string; label: string }[];
  isDisabled?: boolean; isInvalid?: boolean; children?: ReactNode;
}) {
  const labelId = `${id}-label`;
  return <div className="flex flex-col gap-1.5">
    <Label id={labelId} elementType="span">{label}</Label>
    <SegmentedRadioGroup id={id} aria-labelledby={labelId} orientation="horizontal" className={SEGMENTED_TRACK}
      value={value} onChange={onChange} isDisabled={isDisabled} isInvalid={isInvalid}>
      {options.map(option => <Radio key={option.value} value={option.value} className={SEGMENT}>{option.label}</Radio>)}
    </SegmentedRadioGroup>
    {children}
  </div>;
}

export function ConfigurationInput({ prefix, suffix, unit, fieldClassName, ...props }: Omit<InputProps, 'leadingAddon' | 'trailingIcon'> & {
  prefix?: string; suffix?: string; unit?: string;
}) {
  const Suffix = () => <span aria-hidden={unit ? true : undefined} className={cx('shrink-0 text-body-regular text-text-secondary',
    unit ? 'w-10' : 'pr-1')}>{unit ? <span className="absolute inset-y-0 right-0 flex items-center border-l border-border-button-default px-2">{unit}</span> : suffix}</span>;
  return <Input {...props}
    fieldClassName={fieldClassName}
    leadingAddon={prefix ? <span className="shrink-0 pl-1 text-body-regular text-text-secondary">{prefix}</span> : undefined}
    trailingIcon={unit || suffix ? Suffix : undefined} />;
}

const WHOLE_NUMBER = { useGrouping: false, numberingSystem: 'latn', maximumFractionDigits: 0 } as const;

/** 配置表单里的整数框：Board 的 NumberField，空着表示「自动」或「不限」，单位写在框后面。
 *  调用方照旧拿文字草稿校验与提交：逐键同步草稿，回车提交表单时读到的就是框里正在写的数；
 *  越界的数留在框里由调用方标错（`commitBehavior="validate"`），不悄悄夹到上下限。 */
export function ConfigurationNumber({ value, onChange, unit, className, ...props }:
  Omit<NumberFieldProps, 'value' | 'defaultValue' | 'onChange' | 'formatOptions'> & {
    value: string; onChange(value: string): void; unit?: string;
  }) {
  return <div className={cx('flex items-center gap-2', className)} onInput={event => {
    if (event.target instanceof HTMLInputElement) onChange(event.target.value);
  }}>
    <NumberField {...props} className="min-w-0 flex-1" value={value.trim() === '' ? NaN : Number(value)} formatOptions={WHOLE_NUMBER}
      commitBehavior="validate" isWheelDisabled onChange={next => onChange(Number.isNaN(next) ? '' : String(next))} />
    {unit ? <span aria-hidden className="shrink-0 text-body-regular text-text-secondary">{unit}</span> : null}
  </div>;
}
