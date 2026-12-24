import { ReactElement } from "react";
import { ExampleProps } from "./shared";
import {
    createBottomMenuItemComponent,
    createMenuItemComponent,
    NavigationLayout,
} from "../../lib";

const MenuItem = createMenuItemComponent('button');
const BottomMenuItem = createBottomMenuItemComponent('button');

export function DefaultExample({
    setExampleName,
    ...props
}: ExampleProps<{
    label: string;
}>): ReactElement {
    return (
      <NavigationLayout
        {...props}
        renderMenuItem={(item) => (
          <MenuItem
            type="button"
            onClick={() => setExampleName(item.exampleName)}
          >
            {item.label}
          </MenuItem>
        )}
        selectItemId={(item) => item.label}

        bottomMenuButtonContent={"Open bottom menu"}
        bottomMenuItems={[
          { label: 'Bottom A' },
          { label: 'Bottom B' },
          { label: 'Bottom C' },
        ]}
        renderBottomMenuItem={(item) => (
          <BottomMenuItem>{item.label}</BottomMenuItem>
        )}
        selectBottomItemId={(item) => item.label}
      />
    );
}