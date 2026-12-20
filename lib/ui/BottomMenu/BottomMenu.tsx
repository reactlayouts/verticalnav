import {
    useEffect,
    useRef,
    type ReactNode,
    type RefObject,
} from 'react';
import { cssComponent } from '@csscomponents/core';
import type { MenuItems } from '../MenuTypes';
import style from './bottommenu.module.css';


const Wrap = cssComponent('div', style.wrap);
const Trigger = cssComponent('button', style.trigger, {
    $active: style.triggerActive,
});
const Flyout = cssComponent('div', style.flyout, {
    $open: style.flyoutOpen,
});

type BottomMenuProps<
    ItemType extends object
> = MenuItems<ItemType> & {
    isOpen: boolean,
    toggle: () => void,
    close: () => void,
    triggerContent: ReactNode,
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

export function BottomMenu<ItemType extends object>({
    isOpen,
    toggle,
    close,
    menuItems,
    renderMenuItem,
    selectItemId,
    triggerContent,
}: BottomMenuProps<ItemType>): ReactNode {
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
                {menuItems.map(item => (
                    <div key={selectItemId(item)}>
                        {renderMenuItem(item)}
                    </div>
                ))}
            </Flyout>
        </Wrap>
        <Trigger onClick={toggle} ref={triggerRef}>
            {triggerContent}
        </Trigger>
    </>;
}
