import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { useSelectContext } from './context'
import { useSelectContentKeyboard } from './useSelectKeyboard'

export type SelectTriggerProps = {
    children: ReactNode
} & ButtonHTMLAttributes<HTMLButtonElement>

export function SelectTrigger({
    children,
    onClick,
    className,
    ...props
}: SelectTriggerProps) {
    const { open, onOpenChange, value, disabled, onHighlightMove, onHighlightedSelect, highlightedValue,
        items, triggerRef } = useSelectContext()
    const handleKeyDown = useSelectContentKeyboard();

    const highlightedItem = highlightedValue ? items.find((item) => item.value === highlightedValue) : undefined

    const activeDescendantId = open ? highlightedItem?.id : undefined


    return (
        <button
            disabled={disabled}
            ref={triggerRef}
            data-disabled={disabled ? '' : undefined}
            type="button"
            className={className ?? 'learn-select__trigger'}
            data-state={open ? 'open' : 'closed'}
            data-placeholder={value ? undefined : ''}
            aria-haspopup="listbox"
            aria-expanded={open}
            aria-activedescendant={activeDescendantId}
            onClick={(event) => {
                if (disabled) {
                    return;
                }
                onOpenChange(!open)
                onClick?.(event)
            }}
            onKeyDown={handleKeyDown}
            {...props}
        >
            {children}
        </button>
    )
}
