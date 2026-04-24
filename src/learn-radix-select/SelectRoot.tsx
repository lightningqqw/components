import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { SelectContext, type SelectOptionRecord, type SelectItemRecord, type SelectContentPosition,type SelectContentAlign } from './context'

export type SelectRootProps = {
    children: ReactNode
    defaultOpen?: boolean
    defaultValue?: string
    disabled?: boolean
    open?: boolean
    value?: string
    onOpenChange?: (open:boolean) => void
    onValueChange?: (value:string) => void
}

export function SelectRoot({
    children,
    defaultOpen = false,
    defaultValue,
    disabled = false,
    open:openProp,
    value:valueProp,
    onOpenChange,
    onValueChange
}: SelectRootProps) {

    const [internalOpen, setInternalOpen] = useState(defaultOpen)
    const [internalValue, setInternalValue] = useState<string | undefined>(defaultValue)

    const [options, setOptions] = useState<SelectOptionRecord>({})
    const [highlightedValue, setHighlightedValue] = useState<string | undefined>(defaultValue)
    const [items, setItems] = useState<SelectItemRecord[]>([])
    const [contentPosition, setContentPosition] = useState<SelectContentPosition>()
    const [contentAlign, setContentAlign] = useState<SelectContentAlign>('start');
    const [contentSideOffset,setContentSideOffset] = useState<number>(8);
    const rootRef = useRef<HTMLDivElement | null>(null)
    const triggerRef = useRef<HTMLButtonElement | null>(null)
    const contentRef = useRef<HTMLDivElement | null>(null)

    const isOpenControlled = openProp !== undefined;
    const isValueControlled = valueProp !== undefined;

    const open = isOpenControlled ? openProp : internalOpen;
    const value = isValueControlled ? valueProp : internalValue;

    const handleOpenChange = useCallback((nextOpen:boolean)=>{
        if(!isOpenControlled){
            setInternalOpen(nextOpen)
        }
        onOpenChange?.(nextOpen);
    },[isOpenControlled,onOpenChange])

    const handleValueChange = useCallback((nextValue:string)=>{
        if(!isValueControlled){
            setInternalValue(nextValue);
        }
        onValueChange?.(nextValue);
    },[isValueControlled,onValueChange])

    const handleContentLayoutChange = useCallback((layout:{align:SelectContentAlign; sideOffset: number})=>{
        setContentAlign(layout.align);
        setContentSideOffset(layout.sideOffset);
    },[])

    const handleOptionRegister = (optionValue: string, label: string) => {
        setOptions((currentOptions) => {
            if (currentOptions[optionValue] === label) {
                return currentOptions
            }

            return {
                ...currentOptions,
                [optionValue]: label,
            }
        }

        )
    }

    const handleItemRegister = useCallback((item: SelectItemRecord) => {
        setItems((currentItems) => {
            const exists = currentItems.some((currentItem) => currentItem.value === item.value)
            if (exists) {
                return currentItems.map((currentItem) => {
                    if (currentItem.value === item.value) {
                        return item;
                    }
                    return currentItem;
                })
            }
            return [...currentItems, item]
        })
    }, [])

    const handleHighlightMove = useCallback((direction: 1 | -1) => {
        const enabledItems = items.filter((item) => !item.disabled)

        if (enabledItems.length === 0) {
            return;
        }

        const currentIndex = enabledItems.findIndex((item) => item.value === highlightedValue)

        const nextIndex = currentIndex === -1 ?
            (direction === 1 ? 0 : enabledItems.length - 1)
            :
            (currentIndex + direction + enabledItems.length) % enabledItems.length

        setHighlightedValue(enabledItems[nextIndex].value);
    },[])

    const handleHighlightedSelect = useCallback(() => {
        if (!highlightedValue) {
            return;
        }

        const highlightedItem = items.find((item) => item.value === highlightedValue);

        if (!highlightedItem || highlightedItem.disabled) {
            return;
        }

        handleValueChange(highlightedItem.value);
        handleOpenChange(false);
    }, [highlightedValue, items]);


    const updateContentPosition = useCallback(()=>{
        const trigger = triggerRef.current;
        if(!trigger){
            return;
        }

        const rect = trigger.getBoundingClientRect();
        let left = rect.left + window.scrollX;

        if(contentAlign === "center"){
            left = rect.left + window.scrollX
        }

        if(contentAlign === "end"){
            left = rect.left + window.scrollX
        }


        setContentPosition({
            top: rect.bottom + window.scrollY + contentSideOffset,
            left,
            width: rect.width
        })
    },[contentAlign, contentSideOffset])

    useLayoutEffect(()=>{
        if(!open){
            return;
        }
        updateContentPosition();
    },[open,updateContentPosition]);


    useEffect(()=>{
        if(!open){
            return;
        }

        const handleReposition = ()=>{
            updateContentPosition();
        }

        window.addEventListener("resize",handleReposition);
        window.addEventListener("scroll",handleReposition,true);

        return ()=>{
            window.removeEventListener("resize",handleReposition);
            window.removeEventListener("scroll",handleReposition,true);
        }

    },[open,updateContentPosition])

    useEffect(() => {
        if (!open) {
            return
        }

        const handlePointerDown = (event: MouseEvent) => {
            const target = event.target as Node | null

            if (!target || rootRef.current?.contains(target) || contentRef.current?.contains(target)) {
                return
            }

            handleOpenChange(false)
        }

        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                handleOpenChange(false)
            }
        }

        document.addEventListener('mousedown', handlePointerDown)
        document.addEventListener('keydown', handleEscape)

        return () => {
            document.removeEventListener('mousedown', handlePointerDown)
            document.removeEventListener('keydown', handleEscape)
        }
    }, [open])


    useEffect(() => {
        if (!open) {
            setHighlightedValue(undefined)
        }
    }, [open])



    return (
        <div className="learn-select" ref={rootRef}>
            <SelectContext.Provider
                value={{
                    open,
                    value,
                    options,
                    disabled,
                    rootRef,
                    highlightedValue,
                    items,
                    onOpenChange: handleOpenChange,
                    onValueChange: handleValueChange,
                    onOptionRegister: handleOptionRegister,
                    onHighlightValueChange: setHighlightedValue,
                    onItemRegister: handleItemRegister,
                    onHighlightMove: handleHighlightMove,
                    onHighlightedSelect: handleHighlightedSelect,
                    triggerRef,
                    contentRef,
                    contentPosition,
                    onContentPositionChange: setContentPosition,
                    onContentLayoutChange: handleContentLayoutChange,
                }}
            >
                {children}
            </SelectContext.Provider>
        </div>
    )
}
