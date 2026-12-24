import { PropsWithChildren } from "react";
import type { NavigationProps, NavigationApi } from "../../lib";

export type ExampleName = (
    | 'defaultExample'
    | 'simpleExample'
);

export type ExampleItemType = {
    label: string;
    exampleName: ExampleName;
};

export type ExampleProps<
    BottomItemType extends object,
> = PropsWithChildren<
    NavigationApi & {
        navItems: NavigationProps<ExampleItemType, BottomItemType>['navItems'],
        setExampleName: (example: ExampleName) => void;
    }
>;
