import type { ReactNode } from "react";

export type NavItems<ItemType extends object> = {
    navItems: ItemType[],
    renderNavItem: ((navItem: ItemType) => ReactNode),
    selectItemId: (item: ItemType) => string,
};
