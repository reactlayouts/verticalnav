import type { ReactNode } from "react";

export type MenuItems<ItemType extends object> = {
    menuItems: ItemType[],
    renderMenuItem: ((menuItem: ItemType) => ReactNode),
    selectItemId: (item: ItemType) => string,
};
