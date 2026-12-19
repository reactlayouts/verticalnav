import {
    cssComponent,
    type CssComponent,
    type StylableSource,
} from "@csscomponents/csscomponents";
import style from "./navigation.module.css";

export function createMenuItemComponent<
    Source extends StylableSource
>(source: Source): CssComponent<Source> {
    return cssComponent(source, style.menuItem);
}