import type { HTMLAttributes, ReactNode } from 'react'
import { useSelectContext } from './context'

export type SelectValueProps = {
  placeholder?: ReactNode
} & HTMLAttributes<HTMLSpanElement>

export function SelectValue({
  placeholder = 'Select an option',
  className,
  ...props
}: SelectValueProps) {
  const { value, options } = useSelectContext()
  const label = value ? options[value] : undefined

  return (
    <span className={className ?? 'learn-select__value'} {...props}>
      {label ?? placeholder}
    </span>
  )
}
