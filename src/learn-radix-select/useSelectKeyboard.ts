import type { KeyboardEvent } from "react";
import { useSelectContext } from "./context";

export function useSelectTriggerKeyboard() {
    const {
        open,
        disabled,
        onOpenChange,
        onHighlightMove,
        onHighlightedSelect
    } = useSelectContext();

    return (event: KeyboardEvent) => {
        if(disabled){
            return;
        }
        
        if(event.key === "ArrowDown"){
            event.preventDefault();

            if(!open){
                onOpenChange(true);
            }

            onHighlightMove?.(1);
            return;
        }

        if(event.key === "ArrowUp"){
            event.preventDefault();
            if(!open){
                onOpenChange(true);
            }
            onHighlightMove?.(-1);
            return;
        }

        if(event.key === "Enter" || event.key === " "){
            event.preventDefault();
            if(!open){
                onOpenChange(true);
            }
            onHighlightedSelect?.();
        }

    }
}

export function useSelectContentKeyboard(){
    const {
        triggerRef,
        onOpenChange,
        onHighlightMove,
        onHighlightedSelect
    } = useSelectContext();

    return (event: KeyboardEvent) => {
        if(event.key === "ArrowDown"){
            event.preventDefault();
            onHighlightMove?.(1);
            return;
        }

        if(event.key === "ArrowUp"){
            event.preventDefault();
            onHighlightMove?.(-1);
            return;
        }

        if(event.key === "Enter" || event.key === " "){
            event.preventDefault();
            onHighlightedSelect?.();
            triggerRef.current?.focus();
            return;
        }

        if(event.key === "Escape"){
            event.preventDefault();
            onOpenChange(false);
            triggerRef.current?.focus();
        }
    }
}