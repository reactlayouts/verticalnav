import type { PropsWithChildren, ReactNode } from "react";
import { cssComponent } from "@csscomponents/core";
import { Backdrop } from "./Backdrop/Backdrop";
import { BottomMenu } from "./BottomMenu/BottomMenu";
import type { NavigationApi } from "./useNavigationApi";
import type { MenuItems } from "./MenuTypes";
import style from "./navigation.module.css";

const NavigationPanel = cssComponent('div', style.navigationPanel, {
    $open: style.navigationPanelOpen,
});
const MenuHeaderWrap = cssComponent('div', style.menuHeaderWrap);
const MenuHeader = cssComponent('div', style.menuHeader);
const MenuButton = cssComponent('div', style.menuButton);
const MobileLogo = cssComponent('div', style.mobileLogo);
const DesktopLogo = cssComponent('div', style.desktopLogo);
const Scrollable = cssComponent('div', style.scrollable);
const BodyContent = cssComponent('div', style.bodyContent);

export function NavigationHeader({
    toggleMenu,
    children,
}: PropsWithChildren<NavigationApi>) {
    return (
        <MenuHeaderWrap>
            <MenuHeader>
                <MenuButton onClick={toggleMenu}>
                    ≡
                </MenuButton>
                <MobileLogo>
                </MobileLogo>
            </MenuHeader>
            {children}
        </MenuHeaderWrap>
    );
};

export type NavigationProps<
    ItemType extends object,
    BottomItemType extends object,
> = NavigationApi & MenuItems<ItemType> & (
    | {
        bottomMenuButtonContent?: never,
        bottomMenuItems?: never;
        renderBottomMenuItem?: never,
        selectBottomItemId?: never,
    }
    | {
        bottomMenuButtonContent: ReactNode;
        bottomMenuItems: BottomItemType[];
        renderBottomMenuItem: (menuItem: BottomItemType) => ReactNode,
        selectBottomItemId: (item: BottomItemType) => string,
    }
);

export function NavigationList<
    ItemType extends object,
    BottomItemType extends object,
>({
    open,
    menuItems,
    toggleMenu,
    closeMenu,
    renderMenuItem,
    selectItemId,
    bottomMenuOpen,
    toggleBottomMenu,
    closeBottomMenu,
    bottomMenuButtonContent,
    bottomMenuItems,
    renderBottomMenuItem,
    selectBottomItemId,
}: NavigationProps<ItemType, BottomItemType>) {
    const isBottomMenuPresent = (
        bottomMenuButtonContent &&
        bottomMenuItems &&
        !!renderBottomMenuItem &&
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
                className={style.menuButton}
                onClick={toggleMenu}
            >
                ✕
            </button>
            <DesktopLogo>
            </DesktopLogo>
            <Scrollable>
                {menuItems.map(item => (
                    <div key={selectItemId(item)}>
                        {renderMenuItem(item)}
                    </div>
                ))}
            </Scrollable>
            {isBottomMenuPresent && (
                <BottomMenu
                    isOpen={bottomMenuOpen}
                    toggle={toggleBottomMenu}
                    close={closeBottomMenu}
                    buttonContent={bottomMenuButtonContent}
                    menuItems={bottomMenuItems}
                    renderMenuItem={renderBottomMenuItem}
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

