import type { HTMLAttributes, ReactNode } from 'react'
import { useSelectItemContext } from './context'

export type SelectItemIndicatorProps = {
  children: ReactNode
} & HTMLAttributes<HTMLSpanElement>

export function SelectItemIndicator({
  children,
  className,
  ...props
}: SelectItemIndicatorProps) {
  const { isSelected } = useSelectItemContext()

  if (!isSelected) {
    return null
  }

  return (
    <span className={className ?? 'learn-select__indicator'} {...props}>
      {children}
    </span>
  )
}
