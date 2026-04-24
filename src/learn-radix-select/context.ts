import { createContext, useContext, type RefObject } from 'react'

export type SelectOptionRecord = Record<string, string>

export type SelectItemRecord = {
    value: string;
    disabled?: boolean;
    id: string;
}

export type SelectContextValue = {
    open: boolean
    value?: string
    options: SelectOptionRecord
    rootRef: RefObject<HTMLDivElement | null>
    triggerRef: RefObject<HTMLButtonElement | null>
    disabled?: boolean
    highlightedValue?: string;
    items: SelectItemRecord[];
    contentRef: RefObject<HTMLDivElement | null>;
    contentPosition?: SelectContentPosition;
    contentAlign?: SelectContentAlign;
    contentSideOffset?: number;
    onContentLayoutChange:(layout:{align: SelectContentAlign, sideOffset: number}) => void;
    onItemRegister: (item: SelectItemRecord) => void;
    onOpenChange: (open: boolean) => void
    onValueChange: (value: string) => void
    onOptionRegister: (value: string, label: string) => void
    onHighlightValueChange?: (value?: string) => void;
    onHighlightMove: (direction: 1 | -1) => void;
    onHighlightedSelect: () => void;
    onContentPositionChange?: (position: SelectContentPosition) => void;
}

export type SelectContentPosition = {
    top: number;
    left: number;
    width: number;
}

export type SelectContentAlign = 'start' | 'center' | 'end'

export const SelectContext = createContext<SelectContextValue | null>(null)

export function useSelectContext() {
    const context = useContext(SelectContext)

    if (!context) {
        throw new Error('useSelectContext must be used within SelectRoot')
    }

    return context
}

export type SelectItemContextValue = {
    value: string
    isSelected: boolean
    onTextRegister?: (text: string) => void
}

export const SelectItemContext = createContext<SelectItemContextValue | null>(null)

export function useSelectItemContext() {
    const context = useContext(SelectItemContext)

    if (!context) {
        throw new Error('useSelectItemContext must be used within SelectItem')
    }

    return context
}
