import { useEffect, useLayoutEffect, useRef, type HTMLAttributes, type KeyboardEvent, type ReactNode } from 'react'
import { useSelectContext, type SelectContentAlign } from './context'
import { useSelectContentKeyboard } from './useSelectKeyboard'

export type SelectContentProps = {
  children: ReactNode,
  sideOffset?: number;
  align?: SelectContentAlign;
} & HTMLAttributes<HTMLDivElement>

export function SelectContent({
  children,
  className,
  sideOffset = 8,
  align = 'start',
  ...props
}: SelectContentProps) {
  const { open, value, highlightedValue, onHighlightValueChange,onContentLayoutChange,contentRef, options,onOpenChange,triggerRef,onHighlightMove,onHighlightedSelect,contentPosition } = useSelectContext()
  const handleKeyDown = useSelectContentKeyboard();


  useLayoutEffect(()=>{

    onContentLayoutChange({
      align,
      sideOffset,
    })

  },[align,onContentLayoutChange,sideOffset])

  useEffect(()=>{
    if(open){
      contentRef.current?.focus();
    }
  },[open])


  useEffect(() => {

    if (highlightedValue) {
      return;
    }

    if (value) {
      onHighlightValueChange?.(value)
      return;
    }

    const firstOptionValue = Object.keys(options)[0];
    if (firstOptionValue) {
      onHighlightValueChange?.(firstOptionValue)
    }
  }, [open, value, highlightedValue, options, onHighlightValueChange])



  return (
    <div
      hidden={!open}
      ref={contentRef}
      tabIndex={-1}
      className={className ?? 'learn-select__content'}
      role="listbox"
      onKeyDown={handleKeyDown}
      style={{
        top: contentPosition?.top,
        left: contentPosition?.left,
        width: contentPosition?.width,
        ...props.style
      }}
      {...props}
    >
      {children}
    </div>
  )
}
