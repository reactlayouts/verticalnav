import type { PropsWithChildren, ReactElement, MouseEventHandler } from "react";
import { cssComponent } from "@csscomponents/csscomponents";
import styles from './Backdrop.module.css';


const CssBackdrop = cssComponent('div', styles.backdrop, {
    _zIndex: '--zIndex',
    $open: styles.backdropOpen,
});

export function Backdrop({
    open,
    zIndex = 999999,
    onClick,
    children,
}: PropsWithChildren<{
    open: boolean;
    zIndex?: number;
    onClick: MouseEventHandler<HTMLDivElement>
}>): ReactElement {
    return (
        <CssBackdrop
            _zIndex={zIndex}
            $open={open}
            onClick={onClick}
        >
            {children}
        </CssBackdrop>
    )
}

