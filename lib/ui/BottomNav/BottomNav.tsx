import {
    useEffect,
    useRef,
    type ReactNode,
    type RefObject,
} from 'react';
import { cssComponent } from '@csscomponents/core';
import type { NavItems } from '../NavTypes';
import style from './bottomnav.module.css';


const Wrap = cssComponent('div', style.wrap);
const Trigger = cssComponent('button', style.trigger, {
    $active: style.triggerActive,
});
const Flyout = cssComponent('div', style.flyout, {
    $open: style.flyoutOpen,
});

type BottomNavProps<
    ItemType extends object
> = NavItems<ItemType> & {
    isOpen: boolean,
    toggle: () => void,
    close: () => void,
    buttonContent: ReactNode,
};

function useClickOutside(
    isOpen: boolean,
    close: () => void,
    flyoutRef: RefObject<HTMLDivElement | null>,
    triggerRef: RefObject<HTMLButtonElement | null>,
) {
    return useEffect(() => {
        if (!isOpen) {
            return;
        }
        flyoutRef.current?.focus();
        const handler = (ev: Event) => {
            if (
                !flyoutRef.current?.contains(ev.target as Node)
                && !triggerRef.current?.contains(ev.target as Node)
            ) {
                close();
            }
        }
        document.body.addEventListener('click', handler);
        document.body.addEventListener('focus', handler, true);

        return () => {
            document.body.removeEventListener('click', handler);
            document.body.removeEventListener('focus', handler, true);
        };
    }, [isOpen, close, flyoutRef, triggerRef]);
}

export function BottomNav<ItemType extends object>({
    isOpen,
    toggle,
    close,
    navItems,
    renderNavItem,
    selectItemId,
    buttonContent,
}: BottomNavProps<ItemType>): ReactNode {
    const flyoutRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLButtonElement>(null);

    useClickOutside(isOpen, close, flyoutRef, triggerRef);

    return <>
        <Wrap>
            <Flyout
                $open={isOpen}
                ref={flyoutRef}
                tabIndex={isOpen ? 0 : -1}
            >
                {navItems.map(item => (
                    <div key={selectItemId(item)}>
                        {renderNavItem(item)}
                    </div>
                ))}
            </Flyout>
        </Wrap>
        <Trigger onClick={toggle} ref={triggerRef}>
            {buttonContent}
        </Trigger>
    </>;
}
