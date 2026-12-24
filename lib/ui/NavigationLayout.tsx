import type { PropsWithChildren, ReactNode } from "react";
import { cssComponent } from "@csscomponents/core";
import { Backdrop } from "./Backdrop/Backdrop";
import { BottomNav } from "./BottomNav/BottomMenu";
import type { NavigationApi } from "./useNavigationApi";
import type { NavItems } from "./NavTypes";
import style from "./navigation.module.css";

const NavigationPanel = cssComponent('div', style.navigationPanel, {
    $open: style.navigationPanelOpen,
});
const MobileHeaderWrap = cssComponent('div', style.mobileHeaderWrap);
const MobileHeader = cssComponent('div', style.mobileHeader);
const MobileToggleButton = cssComponent('div', style.mobileToggleButton);
const MobileLogo = cssComponent('div', style.mobileLogo);
const DesktopLogo = cssComponent('div', style.desktopLogo);
const Scrollable = cssComponent('div', style.scrollable);
const BodyContent = cssComponent('div', style.bodyContent);

export function NavigationHeader({
    toggleMenu,
    children,
}: PropsWithChildren<NavigationApi>) {
    return (
        <MobileHeaderWrap>
            <MobileHeader>
                <MobileToggleButton onClick={toggleMenu}>
                    ≡
                </MobileToggleButton>
                <MobileLogo>
                </MobileLogo>
            </MobileHeader>
            {children}
        </MobileHeaderWrap>
    );
};

export type NavigationProps<
    ItemType extends object,
    BottomItemType extends object,
> = NavigationApi & NavItems<ItemType> & (
    | {
        bottomNavButtonContent?: never,
        bottomNavItems?: never;
        renderBottomNavItem?: never,
        selectBottomItemId?: never,
    }
    | {
        bottomNavButtonContent: ReactNode;
        bottomNavItems: BottomItemType[];
        renderBottomNavItem: (navItem: BottomItemType) => ReactNode,
        selectBottomItemId: (item: BottomItemType) => string,
    }
);

export function NavigationList<
    ItemType extends object,
    BottomItemType extends object,
>({
    open,
    navItems,
    toggleMenu,
    closeMenu,
    renderNavItem,
    selectItemId,
    bottomMenuOpen,
    toggleBottomMenu,
    closeBottomMenu,
    bottomNavButtonContent,
    bottomNavItems,
    renderBottomNavItem,
    selectBottomItemId,
}: NavigationProps<ItemType, BottomItemType>) {
    const isBottomNavPresent = (
        bottomNavButtonContent &&
        bottomNavItems &&
        !!renderBottomNavItem &&
        selectBottomItemId
    );

    return <>
        <Backdrop
            open={open}
            zIndex={990}
            onClick={closeMenu}
        />
        <NavigationPanel $open={open}>
            <button
                type="button"
                className={style.mobileToggleButton}
                onClick={toggleMenu}
            >
                ✕
            </button>
            <DesktopLogo>
            </DesktopLogo>
            <Scrollable>
                {navItems.map(item => (
                    <div key={selectItemId(item)}>
                        {renderNavItem(item)}
                    </div>
                ))}
            </Scrollable>
            {isBottomNavPresent && (
                <BottomNav
                    isOpen={bottomMenuOpen}
                    toggle={toggleBottomMenu}
                    close={closeBottomMenu}
                    buttonContent={bottomNavButtonContent}
                    navItems={bottomNavItems}
                    renderNavItem={renderBottomNavItem}
                    selectItemId={selectBottomItemId}
                />
            )}
        </NavigationPanel>
    </>;
};

export function NavigationLayout<
    ItemType extends object,
    BottomItemType extends object,
>({
    children,
    ...props
}: PropsWithChildren<NavigationProps<ItemType, BottomItemType>>) {
    return (
        <NavigationHeader {...props}>
            <NavigationList {...props} />
            <BodyContent>
                {children}
            </BodyContent>
        </NavigationHeader>
    )
};

