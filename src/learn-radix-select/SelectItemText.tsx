import type { HTMLAttributes, ReactNode } from 'react'
import { useEffect } from 'react'
import { useSelectItemContext } from './context'

export type SelectItemTextProps = {
  children: ReactNode
} & HTMLAttributes<HTMLSpanElement>

export function SelectItemText({
  children,
  className,
  ...props
}: SelectItemTextProps) {
  const { onTextRegister } = useSelectItemContext()

  useEffect(() => {
    if (typeof children === 'string') {
      onTextRegister?.(children)
    }
  }, [children, onTextRegister])

  return (
    <span className={className ?? 'learn-select__item-text'} {...props}>
      {children}
    </span>
  )
}
