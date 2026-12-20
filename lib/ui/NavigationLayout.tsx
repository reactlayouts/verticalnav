import type { PropsWithChildren, ReactNode } from "react";
import { cssComponent } from "@csscomponents/core";
import { Backdrop } from "./Backdrop/Backdrop";
import { BottomMenu } from "./BottomMenu/BottomMenu";
import type { NavigationApi } from "./useNavigationApi";
import type { MenuItems } from "./MenuTypes";
import style from "./navigation.module.css";

const Container = cssComponent('div', style.container, {
    $open: style.containerOpen,
});
const MenuHeaderWrap = cssComponent('div', style.menuHeaderWrap);
const MenuHeader = cssComponent('div', style.menuHeader);
const MenuButton = cssComponent('div', style.menuButton);
const MobileLogo = cssComponent('div', style.mobileLogo);
const StyledLogo = cssComponent('div', style.styledLogo);
const DesktopLogo = cssComponent('div', style.desktopLogo);
const DesktopStyledLogo = cssComponent('div', style.desktopStyledLogo);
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
                    <StyledLogo />
                </MobileLogo>
            </MenuHeader>
            {children}
        </MenuHeaderWrap>
    );
};

type NavigationProps<
    ItemType extends object,
    BottomItemType extends object,
> = NavigationApi & MenuItems<ItemType> & (
    | {
        triggerContent?: never,
        bottomMenuItems?: never;
        renderBottomMenuItem?: never,
        selectBottomItemId?: never,
    }
    | {
        triggerContent: ReactNode;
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
    triggerContent,
    bottomMenuItems,
    renderBottomMenuItem,
    selectBottomItemId,
}: NavigationProps<ItemType, BottomItemType>) {
    const isBottomMenuPresent = (
        triggerContent &&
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
        <Container $open={open}>
            <button
                type="button"
                className={style.menuButton}
                onClick={toggleMenu}
            >
                ✕
            </button>
            <DesktopLogo>
                <DesktopStyledLogo />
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
                    triggerContent={triggerContent}
                    menuItems={bottomMenuItems}
                    renderMenuItem={renderBottomMenuItem}
                    selectItemId={selectBottomItemId}
                />
            )}
        </Container>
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
}
