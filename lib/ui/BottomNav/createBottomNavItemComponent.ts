import {
    cssComponent,
    type CssComponent,
    type StylableSource,
} from "@csscomponents/core";
import style from './bottomnav.module.css';

export function createBottomNavItemComponent<
    Source extends StylableSource
>(source: Source): CssComponent<Source> {
    return cssComponent(source, style.navItem);
};
