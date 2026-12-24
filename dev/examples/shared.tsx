import { PropsWithChildren } from "react";
import { NavigationProps } from "../../lib";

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
    NavigationProps<ExampleItemType, BottomItemType> & {
        setExampleName: (example: ExampleName) => void;
    }
>;
