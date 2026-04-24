import { useEffect,useState,type ReactNode } from "react";
import { createPortal } from "react-dom";

export type SelectPortalProps = {
    children: ReactNode;
    container?: Element | DocumentFragment | null;
}

export function SelectPortal({children,container}:SelectPortalProps){
    const [mounted,setMounted] = useState(false);
    
    useEffect(()=>{
        setMounted(true);
    },[]);

    if(!mounted){
        return null;
    }

    return createPortal(children,container ?? document.body);
}