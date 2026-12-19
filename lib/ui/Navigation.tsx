import type { PropsWithChildren, ReactNode } from "react";
import { cssComponent } from "@csscomponents/csscomponents";
import { Backdrop } from "./Backdrop/Backdrop";
import type { NavigationApi } from "./useNavigationApi";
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

type NavigationProps<ItemType extends object> = NavigationApi & {
    menuItems: ItemType[]
    renderMenuItem: ((menuItem: ItemType) => ReactNode),
    selectItemId: (item: ItemType) => string,
};

export function NavigationList<
    ItemType extends object
>({
    open,
    menuItems,
    toggleMenu,
    closeMenu,
    // userMenuOpen,
    // toggleUserMenu,
    // closeUserMenu,
    renderMenuItem,
    selectItemId,
}: NavigationProps<ItemType>) {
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
            {/* <UserMenu
                isOpen={userMenuOpen}
                toggle={toggleUserMenu}
                close={closeUserMenu}
                onItemClick={closeMenu}
            /> */}
        </Container>
    </>;
};

export function NavigationLayout<
    ItemType extends object
>({
    children,
    ...props
}: PropsWithChildren<NavigationProps<ItemType>>) {
    return (
        <NavigationHeader {...props}>
            <NavigationList {...props} />
            <BodyContent>
                {children}
            </BodyContent>
        </NavigationHeader>
    )
}
