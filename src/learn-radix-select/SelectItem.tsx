import { useEffect, useState,useRef,useId, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { SelectItemContext, useSelectContext } from './context'

export type SelectItemProps = {
  value: string
  children: ReactNode
} & ButtonHTMLAttributes<HTMLButtonElement>

export function SelectItem({
  value,
  children,
  onClick,
  className,
  disabled=false,
  ...props
}: SelectItemProps) {
  const {
    value: selectedValue,
    highlightedValue,
    onValueChange,
    onOpenChange,
    onOptionRegister,
    onHighlightValueChange,
    onItemRegister
  } = useSelectContext()

  const [textValue, setTextValue] = useState(value)
  const itemRef = useRef<HTMLButtonElement | null>(null)
  const isSelected = selectedValue === value
  const isHighlighted = highlightedValue === value;

  const reactId = useId()
  const itemId = `learn-select-item-${reactId}`

  useEffect(() => {
    onOptionRegister(value, textValue)
  }, [onOptionRegister, textValue, value])


  useEffect(()=>{
    onItemRegister({
        value,
        disabled,
        id: itemId
    })
  },[disabled,onItemRegister,value])

  useEffect(()=>{
    if(!isHighlighted){
      return;
    }

    itemRef.current?.scrollIntoView({
      block: "nearest"
    })
  },[isHighlighted])

  return (
    <SelectItemContext.Provider
      value={{
        value,
        isSelected,
        onTextRegister: setTextValue,
      }}
    >
      <button
        type="button"
        id={itemId}
        ref={itemRef}
        className={className ?? 'learn-select__item'}
        role="option"
        disabled={disabled}
        data-highlighted={isHighlighted ? '' : undefined}
        data-disabled={disabled ? '' : undefined}
        aria-selected={isSelected}
        data-state={isSelected ? 'checked' : 'unchecked'}
        onClick={(event) => {
          if (disabled) {
            return;
          }
          onValueChange(value)
          onOpenChange(false)
          onClick?.(event)
        }}
        onMouseEnter={()=>{
            if(disabled){
                return;
            }
            onHighlightValueChange?.(value)
        }}
        {...props}
      >
        {children}
      </button>
    </SelectItemContext.Provider>
  )
}
