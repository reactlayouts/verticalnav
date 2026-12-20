import {
    cssComponent,
    type CssComponent,
    type StylableSource,
} from "@csscomponents/core";
import style from './bottommenu.module.css';

export function createBottomMenuItemComponent<
    Source extends StylableSource
>(source: Source): CssComponent<Source> {
    return cssComponent(source, style.menuItem);
};
